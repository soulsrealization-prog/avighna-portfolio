import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { ImageUploadField } from "@/components/ImageUploadField";
import AdminLayout from "./AdminLayout";
import { insertAboutSchema, type AboutContent, type HomepageAboutImage, type HomepageAboutHighlight } from "@shared/schema";
import { Plus, Trash2, ArrowUp, ArrowDown, Award, Users, Clock, Shield } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const iconOptions = [
  { value: "Award", label: "Award" },
  { value: "Users", label: "Team/Users" },
  { value: "Clock", label: "Clock/Time" },
  { value: "Shield", label: "Shield/Quality" },
];

export default function AdminAboutPage() {
  const { toast } = useToast();
  const [newImage, setNewImage] = useState({ image: "", alt: "" });
  const [newHighlight, setNewHighlight] = useState({ icon: "Award", label: "" });

  const { data: about, isLoading } = useQuery<AboutContent>({
    queryKey: ["/api/content/about"],
  });

  const { data: aboutImages = [], isLoading: imagesLoading } = useQuery<HomepageAboutImage[]>({
    queryKey: ["/api/content/homepage-about-images"],
  });

  const { data: aboutHighlights = [], isLoading: highlightsLoading } = useQuery<HomepageAboutHighlight[]>({
    queryKey: ["/api/content/homepage-about-highlights"],
  });

  const form = useForm({
    resolver: zodResolver(insertAboutSchema),
    defaultValues: {
      subtitle: "",
      headline: "",
      paragraph1: "",
      paragraph2: "",
      paragraph3: "",
      title: "",
      description: "",
      mission: "",
      vision: "",
      image: ""
    },
  });

  useEffect(() => {
    if (about) {
      form.reset({
        subtitle: about.subtitle || "",
        headline: about.headline || "",
        paragraph1: about.paragraph1 || "",
        paragraph2: about.paragraph2 || "",
        paragraph3: about.paragraph3 || "",
        title: about.title || "",
        description: about.description || "",
        mission: about.mission || "",
        vision: about.vision || "",
        image: about.image || "",
      });
    }
  }, [about, form]);

  const updateMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/about", data),
    onSuccess: () => {
      toast({ title: "Success", description: "About section updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/about"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update about section" });
    },
  });

  const createImageMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/content/homepage-about-images", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Image added" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-about-images"] });
      setNewImage({ image: "", alt: "" });
    },
    onError: () => toast({ title: "Error", description: "Failed to add image" }),
  });

  const updateImageMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => apiRequest("PUT", `/api/content/homepage-about-images/${id}`, data),
    onSuccess: () => {
      toast({ title: "Success", description: "Image updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-about-images"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update image" }),
  });

  const deleteImageMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/homepage-about-images/${id}`),
    onSuccess: () => {
      toast({ title: "Success", description: "Image removed" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-about-images"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to remove image" }),
  });

  const createHighlightMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/content/homepage-about-highlights", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Highlight added" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-about-highlights"] });
      setNewHighlight({ icon: "Award", label: "" });
    },
    onError: () => toast({ title: "Error", description: "Failed to add highlight" }),
  });

  const updateHighlightMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => apiRequest("PUT", `/api/content/homepage-about-highlights/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-about-highlights"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update highlight" }),
  });

  const deleteHighlightMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/homepage-about-highlights/${id}`),
    onSuccess: () => {
      toast({ title: "Success", description: "Highlight removed" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-about-highlights"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to remove highlight" }),
  });

  const handleAddImage = () => {
    if (newImage.image.trim()) {
      createImageMutation.mutate({ ...newImage, order: String(aboutImages.length) });
    }
  };

  const handleAddHighlight = () => {
    if (newHighlight.label.trim()) {
      createHighlightMutation.mutate({ ...newHighlight, order: String(aboutHighlights.length), isActive: true });
    }
  };

  const moveHighlightUp = (index: number) => {
    if (index === 0) return;
    const current = aboutHighlights[index];
    const prev = aboutHighlights[index - 1];
    updateHighlightMutation.mutate({ id: current.id, data: { order: prev.order } });
    updateHighlightMutation.mutate({ id: prev.id, data: { order: current.order } });
  };

  const moveHighlightDown = (index: number) => {
    if (index === aboutHighlights.length - 1) return;
    const current = aboutHighlights[index];
    const next = aboutHighlights[index + 1];
    updateHighlightMutation.mutate({ id: current.id, data: { order: next.order } });
    updateHighlightMutation.mutate({ id: next.id, data: { order: current.order } });
  };

  if (isLoading || imagesLoading || highlightsLoading) {
    return (
      <AdminLayout>
        <div className="max-w-3xl">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-8">
        <div>
          <h1 className="text-3xl font-serif font-light mb-2">Edit About Content</h1>
          <p className="text-muted-foreground">
            Homepage and About page have separate content (they are not shared)
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Homepage About Section</CardTitle>
                <CardDescription>Text shown on the homepage only (scroll to About section)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="subtitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subtitle (Small Text)</FormLabel>
                      <FormControl>
                        <Input placeholder="About Avighna" {...field} data-testid="input-about-subtitle" />
                      </FormControl>
                      <FormDescription>Appears above the headline (e.g., "About Avighna")</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="headline"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Headline</FormLabel>
                      <FormControl>
                        <Input placeholder="Crafting Exceptional Spaces Since 2018" {...field} data-testid="input-about-headline" />
                      </FormControl>
                      <FormDescription>The main headline (e.g., "Crafting Exceptional Spaces Since 2018")</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="paragraph1"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Paragraph 1</FormLabel>
                      <FormControl>
                        <Textarea placeholder="First paragraph about your company..." rows={4} {...field} data-testid="input-about-paragraph1" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="paragraph2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Paragraph 2</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Second paragraph about your company..." rows={4} {...field} data-testid="input-about-paragraph2" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="paragraph3"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Paragraph 3</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Third paragraph about your company..." rows={4} {...field} data-testid="input-about-paragraph3" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-about-text">
                  {updateMutation.isPending ? "Saving..." : "Save Text Changes"}
                </Button>
              </CardContent>
            </Card>
          </form>
        </Form>

        <Card>
          <CardHeader>
            <CardTitle>Homepage About Images</CardTitle>
            <CardDescription>4 images shown in the About section grid on homepage (left side)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {aboutImages.length === 0 && (
              <p className="text-sm text-muted-foreground italic">No custom images added. Default room images will be shown.</p>
            )}
            {aboutImages.map((img) => (
              <div key={img.id} className="flex items-start gap-4 p-4 border rounded-md">
                {img.image && (
                  <div className="w-24 h-24 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                    <img src={img.image} alt={img.alt || "About image"} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex-1 space-y-2">
                  <Input
                    value={img.image}
                    onChange={(e) => updateImageMutation.mutate({ id: img.id, data: { image: e.target.value } })}
                    placeholder="Image URL"
                    data-testid={`input-about-image-url-${img.id}`}
                  />
                  <Input
                    value={img.alt}
                    onChange={(e) => updateImageMutation.mutate({ id: img.id, data: { alt: e.target.value } })}
                    placeholder="Alt text (e.g., Kitchen design)"
                    data-testid={`input-about-image-alt-${img.id}`}
                  />
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => deleteImageMutation.mutate(img.id)}
                  data-testid={`button-delete-about-image-${img.id}`}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}

            {aboutImages.length < 4 && (
              <div className="flex items-center gap-3 p-4 border border-dashed rounded-md">
                <Input
                  value={newImage.image}
                  onChange={(e) => setNewImage({ ...newImage, image: e.target.value })}
                  placeholder="Image URL"
                  className="flex-1"
                  data-testid="input-new-about-image-url"
                />
                <Input
                  value={newImage.alt}
                  onChange={(e) => setNewImage({ ...newImage, alt: e.target.value })}
                  placeholder="Alt text"
                  className="flex-1"
                  data-testid="input-new-about-image-alt"
                />
                <Button onClick={handleAddImage} disabled={createImageMutation.isPending} data-testid="button-add-about-image">
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Homepage About Highlights</CardTitle>
            <CardDescription>Icons and labels shown next to the About text (e.g., Award Winning, Expert Team)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {aboutHighlights.map((highlight, index) => (
              <div key={highlight.id} className="flex items-center gap-3 p-3 border rounded-md">
                <div className="flex flex-col gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => moveHighlightUp(index)}
                    disabled={index === 0}
                    data-testid={`button-highlight-up-${highlight.id}`}
                  >
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => moveHighlightDown(index)}
                    disabled={index === aboutHighlights.length - 1}
                    data-testid={`button-highlight-down-${highlight.id}`}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                </div>
                <Select
                  value={highlight.icon}
                  onValueChange={(value) => updateHighlightMutation.mutate({ id: highlight.id, data: { icon: value } })}
                >
                  <SelectTrigger className="w-32" data-testid={`select-highlight-icon-${highlight.id}`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {iconOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  value={highlight.label}
                  onChange={(e) => updateHighlightMutation.mutate({ id: highlight.id, data: { label: e.target.value } })}
                  placeholder="Label"
                  className="flex-1"
                  data-testid={`input-highlight-label-${highlight.id}`}
                />
                <div className="flex items-center gap-2">
                  <Switch
                    checked={highlight.isActive}
                    onCheckedChange={(checked) => updateHighlightMutation.mutate({ id: highlight.id, data: { isActive: checked } })}
                    data-testid={`switch-highlight-active-${highlight.id}`}
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => deleteHighlightMutation.mutate(highlight.id)}
                    data-testid={`button-delete-highlight-${highlight.id}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}

            <div className="flex items-center gap-3 p-3 border border-dashed rounded-md">
              <Select
                value={newHighlight.icon}
                onValueChange={(value) => setNewHighlight({ ...newHighlight, icon: value })}
              >
                <SelectTrigger className="w-32" data-testid="select-new-highlight-icon">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {iconOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                value={newHighlight.label}
                onChange={(e) => setNewHighlight({ ...newHighlight, label: e.target.value })}
                placeholder="Label (e.g. Award Winning)"
                className="flex-1"
                data-testid="input-new-highlight-label"
              />
              <Button onClick={handleAddHighlight} disabled={createHighlightMutation.isPending} data-testid="button-add-highlight">
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>About Page Content</CardTitle>
            <CardDescription>Content shown on the /about page only (separate from homepage)</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Our Story Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Our Story" {...field} data-testid="input-about-title" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Our Story Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Company story..." rows={4} {...field} data-testid="input-about-desc" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="mission"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mission Statement</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Our mission..." rows={3} {...field} data-testid="input-about-mission" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="vision"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Vision Statement</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Our vision..." rows={3} {...field} data-testid="input-about-vision" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="image"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>About Page Image</FormLabel>
                      <FormControl>
                        <ImageUploadField 
                          value={field.value}
                          onChange={field.onChange}
                          label="About Image"
                          previewHeight="h-48"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" disabled={updateMutation.isPending} data-testid="button-save-about">
                  {updateMutation.isPending ? "Saving..." : "Save About Page Changes"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
