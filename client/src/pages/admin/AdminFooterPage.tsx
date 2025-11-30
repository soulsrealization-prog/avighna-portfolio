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
import { Plus, Trash2, GripVertical, Save, ExternalLink } from "lucide-react";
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
            <CardTitle>Company Branding</CardTitle>
            <CardDescription>The company name and tagline that appear in the footer.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="companyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Avighna" {...field} data-testid="input-footer-company-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="companyTagline"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company Tagline</FormLabel>
                        <FormControl>
                          <Input placeholder="Infra & Interiors" {...field} data-testid="input-footer-tagline" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="companyDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Brief company description for footer" 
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
                        <Input placeholder="All rights reserved." {...field} data-testid="input-footer-copyright" />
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
            <CardTitle>Navigation Links</CardTitle>
            <CardDescription>The links that appear in the footer navigation. These are separate from the main header navigation.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Note about default links when no custom links exist */}
            {sortedLinks.length === 0 && (
              <div className="p-4 bg-muted/50 rounded-lg border border-dashed">
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Note:</strong> No custom footer links have been added yet. The website is showing these default links:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4 list-disc">
                  <li>Services → /services</li>
                  <li>About Us → /about</li>
                  <li>Our Projects → /projects</li>
                  <li>Testimonials → /</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-2">
                  Add custom links below to replace these defaults.
                </p>
              </div>
            )}

            {/* Existing Links */}
            {sortedLinks.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium text-sm text-muted-foreground">Current Links</h4>
                {sortedLinks.map((link) => (
                  <div 
                    key={link.id} 
                    className={`flex items-center gap-3 p-3 rounded-lg border ${link.isActive ? 'bg-background' : 'bg-muted/50 opacity-60'}`}
                  >
                    <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                    
                    {editingLinkId === link.id ? (
                      <div className="flex-1 flex items-center gap-2">
                        <Input
                          value={editingLinkData.label}
                          onChange={(e) => setEditingLinkData({ ...editingLinkData, label: e.target.value })}
                          placeholder="Label"
                          className="flex-1"
                          data-testid={`input-edit-link-label-${link.id}`}
                        />
                        <Input
                          value={editingLinkData.href}
                          onChange={(e) => setEditingLinkData({ ...editingLinkData, href: e.target.value })}
                          placeholder="/page-url"
                          className="flex-1"
                          data-testid={`input-edit-link-href-${link.id}`}
                        />
                        <Input
                          value={editingLinkData.order}
                          onChange={(e) => setEditingLinkData({ ...editingLinkData, order: e.target.value })}
                          placeholder="0"
                          className="w-16"
                          data-testid={`input-edit-link-order-${link.id}`}
                        />
                        <Button 
                          size="sm" 
                          onClick={handleUpdateLink}
                          disabled={updateLinkMutation.isPending}
                          data-testid={`button-save-link-${link.id}`}
                        >
                          Save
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
                    ) : (
                      <>
                        <div className="flex-1">
                          <div className="font-medium">{link.label}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            {link.href}
                            {link.href.startsWith('http') && <ExternalLink className="h-3 w-3" />}
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground px-2 py-1 bg-muted rounded">
                          Order: {link.order}
                        </span>
                        <Switch
                          checked={link.isActive}
                          onCheckedChange={() => handleToggleActive(link)}
                          data-testid={`switch-link-active-${link.id}`}
                        />
                        <Button 
                          size="sm" 
                          variant="ghost" 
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
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Add New Link */}
            <div className="space-y-3 pt-4 border-t">
              <h4 className="font-medium text-sm text-muted-foreground">Add New Link</h4>
              <div className="flex items-end gap-3">
                <div className="flex-1">
                  <label className="text-sm text-muted-foreground mb-1 block">Label</label>
                  <Input
                    value={newLink.label}
                    onChange={(e) => setNewLink({ ...newLink, label: e.target.value })}
                    placeholder="e.g., Privacy Policy"
                    data-testid="input-new-link-label"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-sm text-muted-foreground mb-1 block">URL</label>
                  <Input
                    value={newLink.href}
                    onChange={(e) => setNewLink({ ...newLink, href: e.target.value })}
                    placeholder="/privacy or https://..."
                    data-testid="input-new-link-href"
                  />
                </div>
                <Button 
                  onClick={handleAddLink}
                  disabled={createLinkMutation.isPending}
                  data-testid="button-add-link"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Link
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Use relative URLs (e.g., /services) for internal pages or full URLs (e.g., https://instagram.com/...) for external links.
              </p>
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
