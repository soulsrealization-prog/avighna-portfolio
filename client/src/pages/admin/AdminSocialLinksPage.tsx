import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AdminLayout from "./AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Loader2, Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import type { SocialLink } from "@shared/schema";

const socialLinkFormSchema = z.object({
  platform: z.string().min(1, "Platform is required"),
  url: z.string().url("Must be a valid URL"),
  icon: z.string().min(1, "Icon name is required"),
  isActive: z.boolean().default(true),
  order: z.string().min(1, "Order is required"),
});

type SocialLinkFormData = z.infer<typeof socialLinkFormSchema>;

const PLATFORM_OPTIONS = [
  { value: "facebook", label: "Facebook", icon: "SiFacebook" },
  { value: "instagram", label: "Instagram", icon: "SiInstagram" },
  { value: "twitter", label: "Twitter/X", icon: "SiX" },
  { value: "linkedin", label: "LinkedIn", icon: "SiLinkedin" },
  { value: "youtube", label: "YouTube", icon: "SiYoutube" },
  { value: "pinterest", label: "Pinterest", icon: "SiPinterest" },
  { value: "whatsapp", label: "WhatsApp", icon: "SiWhatsapp" },
  { value: "other", label: "Other", icon: "Link" },
];

export default function AdminSocialLinksPage() {
  const { toast } = useToast();
  const [editingLink, setEditingLink] = useState<SocialLink | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { data: links, isLoading } = useQuery<SocialLink[]>({
    queryKey: ["/api/content/social-links"],
  });

  const form = useForm<SocialLinkFormData>({
    resolver: zodResolver(socialLinkFormSchema),
    defaultValues: {
      platform: "",
      url: "",
      icon: "",
      isActive: true,
      order: "0",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: SocialLinkFormData) => {
      return apiRequest("POST", "/api/content/social-links", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content/social-links"] });
      toast({ title: "Social link created successfully" });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Failed to create social link", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<SocialLinkFormData> }) => {
      return apiRequest("PUT", `/api/content/social-links/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content/social-links"] });
      toast({ title: "Social link updated successfully" });
      setEditingLink(null);
      setIsDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Failed to update social link", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/content/social-links/${id}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content/social-links"] });
      toast({ title: "Social link deleted successfully" });
    },
    onError: () => {
      toast({ title: "Failed to delete social link", variant: "destructive" });
    },
  });

  const handleSubmit = (data: SocialLinkFormData) => {
    if (editingLink) {
      updateMutation.mutate({ id: editingLink.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (link: SocialLink) => {
    setEditingLink(link);
    form.reset({
      platform: link.platform,
      url: link.url,
      icon: link.icon,
      isActive: link.isActive,
      order: link.order,
    });
    setIsDialogOpen(true);
  };

  const handleAddNew = () => {
    setEditingLink(null);
    const nextOrder = links?.length ? Math.max(...links.map(l => parseInt(l.order))) + 1 : 0;
    form.reset({
      platform: "",
      url: "",
      icon: "",
      isActive: true,
      order: String(nextOrder),
    });
    setIsDialogOpen(true);
  };

  const handlePlatformChange = (platform: string) => {
    form.setValue("platform", platform);
    const selectedPlatform = PLATFORM_OPTIONS.find(p => p.value === platform);
    if (selectedPlatform) {
      form.setValue("icon", selectedPlatform.icon);
    }
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-serif font-semibold">Social Media Links</h1>
            <p className="text-muted-foreground mt-1">
              Manage social media links displayed in footer and contact sections
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAddNew} data-testid="button-add-social-link">
                <Plus className="h-4 w-4 mr-2" />
                Add Social Link
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingLink ? "Edit Social Link" : "Add New Social Link"}
                </DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="platform"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Platform</FormLabel>
                        <Select
                          onValueChange={handlePlatformChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-platform">
                              <SelectValue placeholder="Select a platform" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {PLATFORM_OPTIONS.map((platform) => (
                              <SelectItem key={platform.value} value={platform.value}>
                                {platform.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="url"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>URL</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="https://..."
                            {...field}
                            data-testid="input-social-url"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="icon"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Icon Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g., SiFacebook, SiInstagram"
                            {...field}
                            data-testid="input-social-icon"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="order"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Display Order</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...field}
                              data-testid="input-social-order"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="isActive"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Active</FormLabel>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              data-testid="switch-social-active"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={createMutation.isPending || updateMutation.isPending}
                      data-testid="button-save-social-link"
                    >
                      {(createMutation.isPending || updateMutation.isPending) && (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      )}
                      {editingLink ? "Update" : "Create"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        {(!links || links.length === 0) ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">No social links added yet</p>
              <Button onClick={handleAddNew} variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Social Link
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {links.sort((a, b) => parseInt(a.order) - parseInt(b.order)).map((link) => (
              <Card key={link.id} data-testid={`card-social-link-${link.id}`}>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-lg capitalize">
                        {link.platform}
                      </CardTitle>
                      {!link.isActive && (
                        <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded">
                          Inactive
                        </span>
                      )}
                    </div>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 mt-1"
                    >
                      {link.url}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">
                      Icon: {link.icon}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleEdit(link)}
                      data-testid={`button-edit-social-${link.id}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => deleteMutation.mutate(link.id)}
                      disabled={deleteMutation.isPending}
                      data-testid={`button-delete-social-${link.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
