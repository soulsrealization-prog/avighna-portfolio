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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import AdminLayout from "./AdminLayout";
import { insertFooterSchema, type FooterContent, type FooterLink, type SocialLink } from "@shared/schema";
import { Plus, Trash2, Save, ExternalLink, ChevronUp, ChevronDown } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiYoutube, SiWhatsapp, SiX, SiPinterest } from "react-icons/si";
import { z } from "zod";

const footerFormSchema = insertFooterSchema.extend({
  companyName: z.string().min(1, "Company name is required"),
});

const PLATFORM_OPTIONS = [
  { value: "facebook", label: "Facebook", icon: "SiFacebook" },
  { value: "instagram", label: "Instagram", icon: "SiInstagram" },
  { value: "twitter", label: "Twitter/X", icon: "SiX" },
  { value: "linkedin", label: "LinkedIn", icon: "SiLinkedin" },
  { value: "youtube", label: "YouTube", icon: "SiYoutube" },
  { value: "pinterest", label: "Pinterest", icon: "SiPinterest" },
  { value: "whatsapp", label: "WhatsApp", icon: "SiWhatsapp" },
];

const iconComponents: Record<string, any> = {
  SiFacebook, SiInstagram, SiLinkedin, SiYoutube, SiWhatsapp, SiX, SiPinterest
};

export default function AdminFooterPage() {
  const { toast } = useToast();
  const [newLink, setNewLink] = useState({ label: "", href: "", order: "0", isActive: true });
  const [editingLinkId, setEditingLinkId] = useState<string | null>(null);
  const [editingLinkData, setEditingLinkData] = useState({ label: "", href: "", order: "0" });
  const [newSocial, setNewSocial] = useState({ platform: "", url: "", icon: "", order: "0", isActive: true });

  const { data: footer } = useQuery<FooterContent>({
    queryKey: ["/api/content/footer"],
  });

  const { data: footerLinks = [] } = useQuery<FooterLink[]>({
    queryKey: ["/api/content/footer-links"],
  });

  const { data: socialLinks = [] } = useQuery<SocialLink[]>({
    queryKey: ["/api/content/social-links"],
  });

  const defaultDescription = "Transforming spaces with function and elegance since 2018. We create exceptional interiors that reflect your unique style.";

  const form = useForm({
    resolver: zodResolver(footerFormSchema),
    defaultValues: { 
      companyName: "Avighna Infra & Interiors", 
      companyTagline: "",
      companyDescription: defaultDescription, 
      copyrightText: `© ${new Date().getFullYear()} Avighna Infra & Interiors. All rights reserved.`
    },
  });

  useEffect(() => {
    if (footer) {
      form.reset({
        companyName: footer.companyName || "Avighna Infra & Interiors",
        companyTagline: footer.companyTagline || "",
        companyDescription: footer.companyDescription || defaultDescription,
        copyrightText: footer.copyrightText || `© ${new Date().getFullYear()} Avighna Infra & Interiors. All rights reserved.`,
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

  // Social links mutations
  const createSocialMutation = useMutation({
    mutationFn: (data: typeof newSocial) => apiRequest("POST", "/api/content/social-links", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Social link added" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/social-links"] });
      setNewSocial({ platform: "", url: "", icon: "", order: "0", isActive: true });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add social link", variant: "destructive" });
    },
  });

  const updateSocialMutation = useMutation({
    mutationFn: (data: { id: string; updates: Partial<SocialLink> }) => 
      apiRequest("PUT", `/api/content/social-links/${data.id}`, data.updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content/social-links"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update social link", variant: "destructive" });
    },
  });

  const deleteSocialMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/social-links/${id}`),
    onSuccess: () => {
      toast({ title: "Success", description: "Social link deleted" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/social-links"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete social link", variant: "destructive" });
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

  // Move link up/down
  const handleMoveLink = (link: FooterLink, direction: 'up' | 'down') => {
    const sorted = [...footerLinks].sort((a, b) => parseInt(a.order) - parseInt(b.order));
    const currentIndex = sorted.findIndex(l => l.id === link.id);
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    if (targetIndex < 0 || targetIndex >= sorted.length) return;
    
    const targetLink = sorted[targetIndex];
    // Swap orders
    updateLinkMutation.mutate({ id: link.id, updates: { order: targetLink.order } });
    updateLinkMutation.mutate({ id: targetLink.id, updates: { order: link.order } });
  };

  // Social link handlers
  const handleAddSocial = () => {
    if (!newSocial.platform || !newSocial.url.trim()) {
      toast({ title: "Error", description: "Please select a platform and enter URL", variant: "destructive" });
      return;
    }
    const order = String(socialLinks.length);
    createSocialMutation.mutate({ ...newSocial, order });
  };

  const handlePlatformChange = (platform: string) => {
    const selected = PLATFORM_OPTIONS.find(p => p.value === platform);
    setNewSocial({ ...newSocial, platform, icon: selected?.icon || "" });
  };

  const handleToggleSocial = (link: SocialLink) => {
    updateSocialMutation.mutate({ id: link.id, updates: { isActive: !link.isActive } });
  };

  const handleMoveSocial = (link: SocialLink, direction: 'up' | 'down') => {
    const sorted = [...socialLinks].sort((a, b) => parseInt(a.order) - parseInt(b.order));
    const currentIndex = sorted.findIndex(l => l.id === link.id);
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    if (targetIndex < 0 || targetIndex >= sorted.length) return;
    
    const targetLink = sorted[targetIndex];
    updateSocialMutation.mutate({ id: link.id, updates: { order: targetLink.order } });
    updateSocialMutation.mutate({ id: targetLink.id, updates: { order: link.order } });
  };

  const sortedLinks = [...footerLinks].sort((a, b) => parseInt(a.order) - parseInt(b.order));
  const sortedSocialLinks = [...socialLinks].sort((a, b) => parseInt(a.order) - parseInt(b.order));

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
                        <Input placeholder="© 2025 Company Name. All rights reserved." {...field} data-testid="input-footer-copyright" />
                      </FormControl>
                      <p className="text-xs text-muted-foreground mt-1">Enter the full copyright line as you want it to appear</p>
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

        {/* Social Links */}
        <Card>
          <CardHeader>
            <CardTitle>Social Media Links</CardTitle>
            <CardDescription>Add your social media profiles. These appear as icons in the website footer.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Existing Social Links */}
            {sortedSocialLinks.length > 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">Use arrows to reorder. Toggle to show/hide.</p>
                {sortedSocialLinks.map((link, index) => {
                  const IconComponent = iconComponents[link.icon];
                  return (
                    <div 
                      key={link.id} 
                      className={`flex items-center gap-3 p-4 rounded-lg border ${link.isActive ? 'bg-background' : 'bg-muted/50 opacity-60'}`}
                    >
                      {/* Reorder arrows */}
                      <div className="flex flex-col gap-0.5">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-6 w-6"
                          onClick={() => handleMoveSocial(link, 'up')}
                          disabled={index === 0}
                          data-testid={`button-move-up-social-${link.id}`}
                        >
                          <ChevronUp className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-6 w-6"
                          onClick={() => handleMoveSocial(link, 'down')}
                          disabled={index === sortedSocialLinks.length - 1}
                          data-testid={`button-move-down-social-${link.id}`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {/* Icon and platform name */}
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="w-8 h-8 flex items-center justify-center bg-muted rounded">
                          {IconComponent && <IconComponent className="h-5 w-5" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium capitalize">{link.platform}</div>
                          <div className="text-sm text-muted-foreground truncate flex items-center gap-1">
                            {link.url}
                            <ExternalLink className="h-3 w-3 flex-shrink-0" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{link.isActive ? 'Visible' : 'Hidden'}</span>
                        <Switch
                          checked={link.isActive}
                          onCheckedChange={() => handleToggleSocial(link)}
                          data-testid={`switch-social-active-${link.id}`}
                        />
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          onClick={() => deleteSocialMutation.mutate(link.id)}
                          disabled={deleteSocialMutation.isPending}
                          data-testid={`button-delete-social-${link.id}`}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 bg-muted/50 rounded-lg border border-dashed text-center">
                <p className="text-sm text-muted-foreground">No social links yet. Add your first one below.</p>
              </div>
            )}

            {/* Add New Social Link */}
            <div className="space-y-4 pt-4 border-t">
              <h4 className="font-medium">Add a Social Profile</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Platform</label>
                  <Select value={newSocial.platform} onValueChange={handlePlatformChange}>
                    <SelectTrigger data-testid="select-social-platform">
                      <SelectValue placeholder="Select platform..." />
                    </SelectTrigger>
                    <SelectContent>
                      {PLATFORM_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1 block">Profile URL</label>
                  <Input
                    value={newSocial.url}
                    onChange={(e) => setNewSocial({ ...newSocial, url: e.target.value })}
                    placeholder="https://instagram.com/yourprofile"
                    data-testid="input-social-url"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <Button 
                  onClick={handleAddSocial}
                  disabled={createSocialMutation.isPending}
                  data-testid="button-add-social"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Social Link
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
