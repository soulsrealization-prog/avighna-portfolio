import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import AdminLayout from "./AdminLayout";
import { insertFooterSchema, insertFooterLinkSchema, type FooterContent, type FooterLink } from "@shared/schema";
import { Plus, Trash2, Save, ExternalLink } from "lucide-react";
import { z } from "zod";

const footerFormSchema = insertFooterSchema.extend({
  companyName: z.string().min(1, "Company name is required"),
  companyTagline: z.string().min(1, "Company tagline is required"),
});

export default function AdminFooterPage() {
  const { toast } = useToast();
  const [newLink, setNewLink] = useState({ label: "", href: "", order: "0", isActive: true });
  const [editingLinkId, setEditingLinkId] = useState<string | null>(null);
  const [editingLinkData, setEditingLinkData] = useState({ label: "", href: "", order: "0" });

  const { data: footer } = useQuery<FooterContent>({
    queryKey: ["/api/content/footer"],
  });

  const { data: footerLinks = [] } = useQuery<FooterLink[]>({
    queryKey: ["/api/content/footer-links"],
  });

  const defaultDescription = "Transforming spaces with function and elegance since 2018. We create exceptional interiors that reflect your unique style.";

  const form = useForm({
    resolver: zodResolver(footerFormSchema),
    defaultValues: { 
      companyName: "Avighna Infra & Interiors", 
      companyTagline: "",
      companyDescription: defaultDescription, 
      copyrightText: "All rights reserved." 
    },
  });

  useEffect(() => {
    if (footer) {
      form.reset({
        companyName: footer.companyName || "Avighna Infra & Interiors",
        companyTagline: footer.companyTagline || "",
        companyDescription: footer.companyDescription || defaultDescription,
        copyrightText: footer.copyrightText || "All rights reserved.",
      });
    }
  }, [footer, form]);

  const updateMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/footer", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Footer content updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/footer"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update footer content", variant: "destructive" });
    },
  });

  const createLinkMutation = useMutation({
    mutationFn: (data: typeof newLink) => apiRequest("POST", "/api/content/footer-links", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Footer link added" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/footer-links"] });
      setNewLink({ label: "", href: "", order: "0", isActive: true });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add footer link", variant: "destructive" });
    },
  });

  const updateLinkMutation = useMutation({
    mutationFn: (data: { id: string; updates: Partial<FooterLink> }) => 
      apiRequest("PUT", `/api/content/footer-links/${data.id}`, data.updates),
    onSuccess: () => {
      toast({ title: "Success", description: "Footer link updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/footer-links"] });
      setEditingLinkId(null);
      setEditingLinkData({ label: "", href: "", order: "0" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update footer link", variant: "destructive" });
    },
  });

  const deleteLinkMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/footer-links/${id}`),
    onSuccess: () => {
      toast({ title: "Success", description: "Footer link deleted" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/footer-links"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete footer link", variant: "destructive" });
    },
  });

  const handleAddLink = () => {
    if (!newLink.label.trim() || !newLink.href.trim()) {
      toast({ title: "Error", description: "Please enter both label and URL", variant: "destructive" });
      return;
    }
    const order = String(footerLinks.length);
    createLinkMutation.mutate({ ...newLink, order });
  };

  const startEditingLink = (link: FooterLink) => {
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

  const handleToggleActive = (link: FooterLink) => {
    updateLinkMutation.mutate({ id: link.id, updates: { isActive: !link.isActive } });
  };

  const sortedLinks = [...footerLinks].sort((a, b) => parseInt(a.order) - parseInt(b.order));

  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-8">
        <div>
          <h1 className="text-3xl font-serif font-light mb-2">Edit Footer</h1>
          <p className="text-muted-foreground">Manage the footer content that appears on every page of your website.</p>
        </div>

        {/* Company Branding */}
        <Card>
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
            <CardDescription>The company details that appear in the footer section of your website.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Avighna Infra & Interiors" {...field} data-testid="input-footer-company-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="companyDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="A brief description about your company that appears below the company name in the footer" 
                          {...field} 
                          data-testid="input-footer-desc"
                          rows={3}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="copyrightText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Copyright Text</FormLabel>
                      <FormControl>
                        <Input placeholder="© 2025 Avighna Infra & Interiors. All rights reserved." {...field} data-testid="input-footer-copyright" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-footer">
                  <Save className="h-4 w-4 mr-2" />
                  {updateMutation.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Footer Navigation Links */}
        <Card>
          <CardHeader>
            <CardTitle>Footer Menu Links</CardTitle>
            <CardDescription>These are the clickable links visitors see in your website footer. You can rename them, change where they go, or hide them.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Existing Links */}
            {sortedLinks.length > 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">Click "Edit" to rename a link or change its destination. Use the toggle to show/hide a link.</p>
                {sortedLinks.map((link, index) => (
                  <div 
                    key={link.id} 
                    className={`flex flex-wrap items-center gap-3 p-4 rounded-lg border ${link.isActive ? 'bg-background' : 'bg-muted/50 opacity-60'}`}
                  >
                    <span className="text-sm text-muted-foreground w-6">{index + 1}.</span>
                    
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
                <p className="text-sm text-muted-foreground">No footer links yet. Add your first link below.</p>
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
                    placeholder="e.g., Privacy Policy"
                    data-testid="input-new-link-label"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Goes to (page URL)</label>
                  <Input
                    value={newLink.href}
                    onChange={(e) => setNewLink({ ...newLink, href: e.target.value })}
                    placeholder="e.g., /privacy or https://..."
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

        {/* Preview note */}
        <p className="text-sm text-muted-foreground">
          Note: Social media links are managed separately in the "Social Links" section of the admin panel.
        </p>
      </div>
    </AdminLayout>
  );
}
