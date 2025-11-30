import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { ImageUploadField } from "@/components/ImageUploadField";
import AdminLayout from "./AdminLayout";
import { insertHeaderSchema, type HeaderContent, type HeaderLink } from "@shared/schema";
import { Plus, Trash2, Save, ExternalLink, ChevronUp, ChevronDown } from "lucide-react";
import { z } from "zod";

const headerFormSchema = insertHeaderSchema.pick({
  logoPath: true,
});

export default function AdminHeaderPage() {
  const { toast } = useToast();
  const [newLink, setNewLink] = useState({ label: "", href: "", order: "0", isActive: true });
  const [editingLinkId, setEditingLinkId] = useState<string | null>(null);
  const [editingLinkData, setEditingLinkData] = useState({ label: "", href: "", order: "0" });

  const { data: header } = useQuery<HeaderContent>({
    queryKey: ["/api/content/header"],
  });

  const { data: headerLinks = [] } = useQuery<HeaderLink[]>({
    queryKey: ["/api/content/header-links"],
  });

  const form = useForm({
    resolver: zodResolver(headerFormSchema),
    defaultValues: {
      logoPath: "/logo.png",
    },
  });

  useEffect(() => {
    if (header) {
      form.reset({
        logoPath: header.logoPath || "/logo.png",
      });
    }
  }, [header, form]);

  const updateMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/header", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Header updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/header"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update header", variant: "destructive" });
    },
  });

  const createLinkMutation = useMutation({
    mutationFn: (data: typeof newLink) => apiRequest("POST", "/api/content/header-links", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Navigation link added" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/header-links"] });
      setNewLink({ label: "", href: "", order: "0", isActive: true });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add navigation link", variant: "destructive" });
    },
  });

  const updateLinkMutation = useMutation({
    mutationFn: (data: { id: string; updates: Partial<HeaderLink> }) => 
      apiRequest("PUT", `/api/content/header-links/${data.id}`, data.updates),
    onSuccess: () => {
      toast({ title: "Success", description: "Navigation link updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/header-links"] });
      setEditingLinkId(null);
      setEditingLinkData({ label: "", href: "", order: "0" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update navigation link", variant: "destructive" });
    },
  });

  const deleteLinkMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/header-links/${id}`),
    onSuccess: () => {
      toast({ title: "Success", description: "Navigation link deleted" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/header-links"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete navigation link", variant: "destructive" });
    },
  });

  const handleAddLink = () => {
    if (!newLink.label.trim() || !newLink.href.trim()) {
      toast({ title: "Error", description: "Please enter both label and URL", variant: "destructive" });
      return;
    }
    const order = String(headerLinks.length);
    createLinkMutation.mutate({ ...newLink, order });
  };

  const startEditingLink = (link: HeaderLink) => {
    setEditingLinkId(link.id);
    setEditingLinkData({ label: link.label, href: link.href, order: link.order });
  };

  const cancelEditingLink = () => {
    setEditingLinkId(null);
    setEditingLinkData({ label: "", href: "", order: "0" });
  };

  const handleUpdateLink = () => {
    if (!editingLinkId) return;
    updateLinkMutation.mutate({ id: editingLinkId, updates: editingLinkData });
  };

  const handleToggleActive = (link: HeaderLink) => {
    updateLinkMutation.mutate({ id: link.id, updates: { isActive: !link.isActive } });
  };

  const handleMoveLink = (link: HeaderLink, direction: 'up' | 'down') => {
    const sorted = [...headerLinks].sort((a, b) => parseInt(a.order) - parseInt(b.order));
    const currentIndex = sorted.findIndex(l => l.id === link.id);
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    if (targetIndex < 0 || targetIndex >= sorted.length) return;
    
    const targetLink = sorted[targetIndex];
    updateLinkMutation.mutate({ id: link.id, updates: { order: targetLink.order } });
    updateLinkMutation.mutate({ id: targetLink.id, updates: { order: link.order } });
  };

  const sortedLinks = [...headerLinks].sort((a, b) => parseInt(a.order) - parseInt(b.order));

  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-8">
        <div>
          <h1 className="text-3xl font-serif font-light mb-2">Edit Header & Navigation</h1>
          <p className="text-muted-foreground">Manage the logo and navigation links that appear in your website header.</p>
        </div>

        {/* Logo Upload */}
        <Card>
          <CardHeader>
            <CardTitle>Logo</CardTitle>
            <CardDescription>Upload your company logo for the website header.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={form.control}
                  name="logoPath"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <ImageUploadField
                          value={field.value}
                          onChange={field.onChange}
                          label="Logo"
                          previewHeight="h-32"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-logo">
                  <Save className="h-4 w-4 mr-2" />
                  {updateMutation.isPending ? "Saving..." : "Save Logo"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Navigation Links */}
        <Card>
          <CardHeader>
            <CardTitle>Navigation Links</CardTitle>
            <CardDescription>These are the menu links visitors see in your website header. You can rename them, change where they go, reorder them, or hide them.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Existing Links */}
            {sortedLinks.length > 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">Use arrows to reorder, "Edit" to rename, and the toggle to show/hide links.</p>
                {sortedLinks.map((link, index) => (
                  <div 
                    key={link.id} 
                    className={`flex flex-wrap items-center gap-3 p-4 rounded-lg border ${link.isActive ? 'bg-background' : 'bg-muted/50 opacity-60'}`}
                  >
                    {/* Reorder arrows */}
                    <div className="flex flex-col gap-0.5">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-6 w-6"
                        onClick={() => handleMoveLink(link, 'up')}
                        disabled={index === 0}
                        data-testid={`button-move-up-${link.id}`}
                      >
                        <ChevronUp className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-6 w-6"
                        onClick={() => handleMoveLink(link, 'down')}
                        disabled={index === sortedLinks.length - 1}
                        data-testid={`button-move-down-${link.id}`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    {editingLinkId === link.id ? (
                      <div className="flex-1 space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs text-muted-foreground mb-1 block">Link Text (what visitors see)</label>
                            <Input
                              value={editingLinkData.label}
                              onChange={(e) => setEditingLinkData({ ...editingLinkData, label: e.target.value })}
                              placeholder="e.g., About Us"
                              data-testid={`input-edit-link-label-${link.id}`}
                            />
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground mb-1 block">Goes to (page URL)</label>
                            <Input
                              value={editingLinkData.href}
                              onChange={(e) => setEditingLinkData({ ...editingLinkData, href: e.target.value })}
                              placeholder="e.g., /about or https://..."
                              data-testid={`input-edit-link-href-${link.id}`}
                            />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            onClick={handleUpdateLink}
                            disabled={updateLinkMutation.isPending}
                            data-testid={`button-save-link-${link.id}`}
                          >
                            Save Changes
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={cancelEditingLink}
                            data-testid={`button-cancel-edit-${link.id}`}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium">{link.label}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1 truncate">
                            Goes to: {link.href}
                            {link.href.startsWith('http') && <ExternalLink className="h-3 w-3 flex-shrink-0" />}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">{link.isActive ? 'Visible' : 'Hidden'}</span>
                            <Switch
                              checked={link.isActive}
                              onCheckedChange={() => handleToggleActive(link)}
                              data-testid={`switch-link-active-${link.id}`}
                            />
                          </div>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => startEditingLink(link)}
                            data-testid={`button-edit-link-${link.id}`}
                          >
                            Edit
                          </Button>
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            onClick={() => deleteLinkMutation.mutate(link.id)}
                            disabled={deleteLinkMutation.isPending}
                            data-testid={`button-delete-link-${link.id}`}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 bg-muted/50 rounded-lg border border-dashed text-center">
                <p className="text-sm text-muted-foreground">No navigation links yet. Add your first link below.</p>
              </div>
            )}

            {/* Add New Link */}
            <div className="space-y-4 pt-4 border-t">
              <h4 className="font-medium">Add a New Link</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Link Text (what visitors see)</label>
                  <Input
                    value={newLink.label}
                    onChange={(e) => setNewLink({ ...newLink, label: e.target.value })}
                    placeholder="e.g., Blog"
                    data-testid="input-new-link-label"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Goes to (page URL)</label>
                  <Input
                    value={newLink.href}
                    onChange={(e) => setNewLink({ ...newLink, href: e.target.value })}
                    placeholder="e.g., /blog or https://..."
                    data-testid="input-new-link-href"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  Tip: Use /services for pages on your site, or https://... for external websites.
                </p>
                <Button 
                  onClick={handleAddLink}
                  disabled={createLinkMutation.isPending}
                  data-testid="button-add-link"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Link
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
