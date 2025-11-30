import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation } from "wouter";
import AdminLayout from "./AdminLayout";
import { insertHomepageSectionsSchema, insertRoomCategorySchema, insertHomepageAboutHighlightSchema } from "@shared/schema";
import type { HomepageSections, RoomCategory, HomepageAboutHighlight, HomepageAboutImage } from "@shared/schema";
import { ArrowRight, Loader2, Plus, Trash2, ArrowUp, ArrowDown, Award, Users, Clock, Shield } from "lucide-react";
import { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { z } from "zod";

const iconOptions = [
  { value: "Award", label: "Award" },
  { value: "Users", label: "Team/Users" },
  { value: "Clock", label: "Clock/Time" },
  { value: "Shield", label: "Shield/Quality" },
];

export default function AdminHomePage() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const { data: sections, isLoading: sectionsLoading } = useQuery<HomepageSections>({ queryKey: ["/api/content/homepage-sections"] });
  const { data: roomCategories = [], isLoading: categoriesLoading } = useQuery<RoomCategory[]>({ queryKey: ["/api/content/room-categories"] });
  const { data: aboutHighlights = [], isLoading: highlightsLoading } = useQuery<HomepageAboutHighlight[]>({ queryKey: ["/api/content/homepage-about-highlights"] });
  const { data: aboutImages = [], isLoading: imagesLoading } = useQuery<HomepageAboutImage[]>({ queryKey: ["/api/content/homepage-about-images"] });

  const [newCategory, setNewCategory] = useState({ name: "", slug: "", image: "" });
  const [newHighlight, setNewHighlight] = useState({ icon: "Award", label: "" });
  const [newImage, setNewImage] = useState({ image: "", alt: "" });

  const sectionsForm = useForm({
    resolver: zodResolver(insertHomepageSectionsSchema),
    values: sections ? {
      browseRoomTitle: sections.browseRoomTitle || "Browse By Room",
      browseRoomDesc: sections.browseRoomDesc || "Explore design ideas for every space in your home",
      browseRoomSubtitle: sections.browseRoomSubtitle || "Get Inspired",
      featuredProjectsTitle: sections.featuredProjectsTitle || "Featured Projects",
      featuredProjectsDesc: sections.featuredProjectsDesc || "Explore our collection of stunning interior and construction transformations",
      howItWorksTitle: sections.howItWorksTitle || "How It Works",
      howItWorksDesc: sections.howItWorksDesc || "A simple, transparent process to transform your space",
      servicesTitle: sections.servicesTitle || "Our Services",
      servicesSubtitle: sections.servicesSubtitle || "What We Offer",
      servicesDesc: sections.servicesDesc || "Comprehensive interior design and construction services",
      aboutTitle: sections.aboutTitle || "Crafting Exceptional Spaces Since 2018",
      aboutSubtitle: sections.aboutSubtitle || "About Us",
      aboutParagraph1: sections.aboutParagraph1 || "Avighna Infra & Interiors has been at the forefront of transforming living and working spaces for over 15 years. Our passion lies in creating environments that are not just visually stunning but also highly functional and tailored to our clients' unique lifestyles.",
      aboutParagraph2: sections.aboutParagraph2 || "We believe every space tells a story. Our team of skilled designers, architects, and craftsmen work collaboratively to bring your vision to life, ensuring every detail reflects your personality and meets the highest standards of quality.",
      aboutParagraph3: sections.aboutParagraph3 || "From initial concept to final execution, we maintain transparent communication and unwavering commitment to timelines. Our in-house manufacturing capabilities allow us to deliver bespoke solutions with uncompromising quality.",
    } : {
      browseRoomTitle: "Browse By Room",
      browseRoomDesc: "Explore design ideas for every space in your home",
      browseRoomSubtitle: "Get Inspired",
      featuredProjectsTitle: "Featured Projects",
      featuredProjectsDesc: "Explore our collection of stunning interior and construction transformations",
      howItWorksTitle: "How It Works",
      howItWorksDesc: "A simple, transparent process to transform your space",
      servicesTitle: "Our Services",
      servicesSubtitle: "What We Offer",
      servicesDesc: "Comprehensive interior design and construction services",
      aboutTitle: "Crafting Exceptional Spaces Since 2018",
      aboutSubtitle: "About Us",
      aboutParagraph1: "Avighna Infra & Interiors has been at the forefront of transforming living and working spaces for over 15 years. Our passion lies in creating environments that are not just visually stunning but also highly functional and tailored to our clients' unique lifestyles.",
      aboutParagraph2: "We believe every space tells a story. Our team of skilled designers, architects, and craftsmen work collaboratively to bring your vision to life, ensuring every detail reflects your personality and meets the highest standards of quality.",
      aboutParagraph3: "From initial concept to final execution, we maintain transparent communication and unwavering commitment to timelines. Our in-house manufacturing capabilities allow us to deliver bespoke solutions with uncompromising quality.",
    },
  });

  const sectionsMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/homepage-sections", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Homepage sections updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-sections"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update sections" }),
  });

  const createCategoryMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/content/room-categories", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Room category added" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/room-categories"] });
      setNewCategory({ name: "", slug: "", image: "" });
    },
    onError: () => toast({ title: "Error", description: "Failed to add room category" }),
  });

  const updateCategoryMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => apiRequest("PUT", `/api/content/room-categories/${id}`, data),
    onSuccess: () => {
      toast({ title: "Success", description: "Room category updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/room-categories"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update room category" }),
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/room-categories/${id}`),
    onSuccess: () => {
      toast({ title: "Success", description: "Room category removed" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/room-categories"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to remove room category" }),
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
      toast({ title: "Success", description: "Highlight updated" });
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

  const createImageMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/content/homepage-about-images", data),
    onSuccess: () => {
      toast({ title: "Success", description: "About image added" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-about-images"] });
      setNewImage({ image: "", alt: "" });
    },
    onError: () => toast({ title: "Error", description: "Failed to add image" }),
  });

  const updateImageMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => apiRequest("PUT", `/api/content/homepage-about-images/${id}`, data),
    onSuccess: () => {
      toast({ title: "Success", description: "About image updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-about-images"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update image" }),
  });

  const deleteImageMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/homepage-about-images/${id}`),
    onSuccess: () => {
      toast({ title: "Success", description: "About image removed" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-about-images"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to remove image" }),
  });

  const handleAddCategory = () => {
    if (!newCategory.name.trim() || !newCategory.slug.trim()) {
      toast({ title: "Error", description: "Name and slug are required" });
      return;
    }
    createCategoryMutation.mutate({
      name: newCategory.name,
      slug: newCategory.slug,
      image: newCategory.image || null,
      order: String(roomCategories.length),
      isActive: true,
    });
  };

  const handleAddHighlight = () => {
    if (!newHighlight.label.trim()) {
      toast({ title: "Error", description: "Label is required" });
      return;
    }
    createHighlightMutation.mutate({
      icon: newHighlight.icon,
      label: newHighlight.label,
      order: String(aboutHighlights.length),
      isActive: true,
    });
  };

  const handleAddImage = () => {
    if (!newImage.image.trim() || !newImage.alt.trim()) {
      toast({ title: "Error", description: "Image URL and alt text are required" });
      return;
    }
    createImageMutation.mutate({
      image: newImage.image,
      alt: newImage.alt,
      order: String(aboutImages.length),
    });
  };

  const moveCategoryUp = (index: number) => {
    if (index === 0) return;
    const items = [...roomCategories];
    updateCategoryMutation.mutate({ id: items[index].id, data: { order: items[index - 1].order } });
    updateCategoryMutation.mutate({ id: items[index - 1].id, data: { order: items[index].order } });
  };

  const moveCategoryDown = (index: number) => {
    if (index === roomCategories.length - 1) return;
    const items = [...roomCategories];
    updateCategoryMutation.mutate({ id: items[index].id, data: { order: items[index + 1].order } });
    updateCategoryMutation.mutate({ id: items[index + 1].id, data: { order: items[index].order } });
  };

  const moveHighlightUp = (index: number) => {
    if (index === 0) return;
    const items = [...aboutHighlights];
    updateHighlightMutation.mutate({ id: items[index].id, data: { order: items[index - 1].order } });
    updateHighlightMutation.mutate({ id: items[index - 1].id, data: { order: items[index].order } });
  };

  const moveHighlightDown = (index: number) => {
    if (index === aboutHighlights.length - 1) return;
    const items = [...aboutHighlights];
    updateHighlightMutation.mutate({ id: items[index].id, data: { order: items[index + 1].order } });
    updateHighlightMutation.mutate({ id: items[index + 1].id, data: { order: items[index].order } });
  };

  const isLoading = sectionsLoading || categoriesLoading || highlightsLoading || imagesLoading;

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-6xl">
        <h1 className="text-3xl font-serif font-light mb-2">Content Management</h1>
        <p className="text-muted-foreground mb-8">
          Manage all content across your website. Each section below links to its dedicated editing page.
        </p>

        {/* PAGE CONTENT */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif font-light mb-4">Page Content</h2>
          <p className="text-muted-foreground mb-6">Edit content for each page on your website</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/hero")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Hero Section</CardTitle>
                    <CardDescription>Hero banner and stats</CardDescription>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
            </Card>

            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/about")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>About</CardTitle>
                    <CardDescription>Company story and values</CardDescription>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
            </Card>

            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/services")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Services</CardTitle>
                    <CardDescription>Service offerings</CardDescription>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
            </Card>

            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/projects")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Projects</CardTitle>
                    <CardDescription>Portfolio gallery</CardDescription>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
            </Card>

            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/contact")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Contact</CardTitle>
                    <CardDescription>Contact information</CardDescription>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
            </Card>

            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/testimonials")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Testimonials</CardTitle>
                    <CardDescription>Client reviews</CardDescription>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* ABOUT PAGE SECTIONS */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif font-light mb-4">About Page Sections</h2>
          <p className="text-muted-foreground mb-6">Specific sections for the About page</p>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/values")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Company Values</CardTitle>
                    <CardDescription>Core principles and values</CardDescription>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
            </Card>

            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/milestones")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Journey Milestones</CardTitle>
                    <CardDescription>Company timeline</CardDescription>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* ROOM CATEGORIES */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif font-light mb-4">Room Categories</h2>
          <p className="text-muted-foreground mb-6">
            Manage the "Browse By Room" categories shown on the homepage
          </p>

          <Card>
            <CardHeader>
              <CardTitle>Room Categories</CardTitle>
              <CardDescription>Add, edit, or remove room types that visitors can browse</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {roomCategories.map((category, index) => (
                <div key={category.id} className="flex items-center gap-3 p-3 border rounded-md">
                  <div className="flex flex-col gap-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => moveCategoryUp(index)}
                      disabled={index === 0}
                      data-testid={`button-category-up-${category.id}`}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => moveCategoryDown(index)}
                      disabled={index === roomCategories.length - 1}
                      data-testid={`button-category-down-${category.id}`}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                    <Input
                      value={category.name}
                      onChange={(e) => updateCategoryMutation.mutate({ id: category.id, data: { name: e.target.value } })}
                      placeholder="Name"
                      data-testid={`input-category-name-${category.id}`}
                    />
                    <Input
                      value={category.slug}
                      onChange={(e) => updateCategoryMutation.mutate({ id: category.id, data: { slug: e.target.value } })}
                      placeholder="Slug (e.g. living)"
                      data-testid={`input-category-slug-${category.id}`}
                    />
                    <Input
                      value={category.image || ""}
                      onChange={(e) => updateCategoryMutation.mutate({ id: category.id, data: { image: e.target.value || null } })}
                      placeholder="Image URL (optional)"
                      data-testid={`input-category-image-${category.id}`}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={category.isActive}
                      onCheckedChange={(checked) => updateCategoryMutation.mutate({ id: category.id, data: { isActive: checked } })}
                      data-testid={`switch-category-active-${category.id}`}
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => deleteCategoryMutation.mutate(category.id)}
                      data-testid={`button-delete-category-${category.id}`}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-3 p-3 border border-dashed rounded-md">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Input
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                    placeholder="Name (e.g. Living Room)"
                    data-testid="input-new-category-name"
                  />
                  <Input
                    value={newCategory.slug}
                    onChange={(e) => setNewCategory({ ...newCategory, slug: e.target.value })}
                    placeholder="Slug (e.g. living)"
                    data-testid="input-new-category-slug"
                  />
                  <Input
                    value={newCategory.image}
                    onChange={(e) => setNewCategory({ ...newCategory, image: e.target.value })}
                    placeholder="Image URL (optional)"
                    data-testid="input-new-category-image"
                  />
                </div>
                <Button onClick={handleAddCategory} disabled={createCategoryMutation.isPending} data-testid="button-add-category">
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* HOMEPAGE ABOUT SECTION */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif font-light mb-4">Homepage About Section</h2>
          <p className="text-muted-foreground mb-6">
            Customize the highlights and images shown in the About section on the homepage
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>About Highlights</CardTitle>
                <CardDescription>Icons and labels shown next to the About text</CardDescription>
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
                <CardTitle>About Images</CardTitle>
                <CardDescription>4 images shown in the About section grid</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {aboutImages.map((img) => (
                  <div key={img.id} className="flex items-center gap-3 p-3 border rounded-md">
                    <Input
                      value={img.image}
                      onChange={(e) => updateImageMutation.mutate({ id: img.id, data: { image: e.target.value } })}
                      placeholder="Image URL"
                      className="flex-1"
                      data-testid={`input-about-image-url-${img.id}`}
                    />
                    <Input
                      value={img.alt}
                      onChange={(e) => updateImageMutation.mutate({ id: img.id, data: { alt: e.target.value } })}
                      placeholder="Alt text"
                      className="flex-1"
                      data-testid={`input-about-image-alt-${img.id}`}
                    />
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
                  <div className="flex items-center gap-3 p-3 border border-dashed rounded-md">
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
                <p className="text-sm text-muted-foreground">
                  Note: If no images are added, default room images will be shown.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* HOMEPAGE SECTION TITLES */}
        <div>
          <h2 className="text-2xl font-serif font-light mb-4">Homepage Section Titles</h2>
          <p className="text-muted-foreground mb-6">
            Edit the titles and descriptions for sections on the homepage
          </p>

          <Card>
            <CardHeader>
              <CardTitle>Section Titles & Descriptions</CardTitle>
              <CardDescription>These appear as headings for each homepage section</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...sectionsForm}>
                <form onSubmit={sectionsForm.handleSubmit((data) => sectionsMutation.mutate(data))} className="space-y-8">
                  <div className="p-4 border rounded-md space-y-4">
                    <h3 className="font-medium">About Section</h3>
                    <FormField
                      control={sectionsForm.control}
                      name="aboutSubtitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subtitle (Small Text)</FormLabel>
                          <FormControl>
                            <Input placeholder="About Us" {...field} data-testid="input-about-subtitle" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={sectionsForm.control}
                      name="aboutTitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title</FormLabel>
                          <FormControl>
                            <Input placeholder="Crafting Exceptional Spaces Since 2018" {...field} data-testid="input-about-title" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={sectionsForm.control}
                      name="aboutParagraph1"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Paragraph 1</FormLabel>
                          <FormControl>
                            <Textarea placeholder="First paragraph about your company..." {...field} data-testid="input-about-paragraph1" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={sectionsForm.control}
                      name="aboutParagraph2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Paragraph 2</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Second paragraph about your company..." {...field} data-testid="input-about-paragraph2" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={sectionsForm.control}
                      name="aboutParagraph3"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Paragraph 3</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Third paragraph about your company..." {...field} data-testid="input-about-paragraph3" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="p-4 border rounded-md space-y-4">
                    <h3 className="font-medium">Browse by Room Section</h3>
                    <FormField
                      control={sectionsForm.control}
                      name="browseRoomSubtitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subtitle (Small Text)</FormLabel>
                          <FormControl>
                            <Input placeholder="Get Inspired" {...field} data-testid="input-browse-room-subtitle" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={sectionsForm.control}
                      name="browseRoomTitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title</FormLabel>
                          <FormControl>
                            <Input placeholder="Browse By Room" {...field} data-testid="input-browse-room-title" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={sectionsForm.control}
                      name="browseRoomDesc"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Explore design ideas for every space" {...field} data-testid="input-browse-room-desc" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="p-4 border rounded-md space-y-4">
                    <h3 className="font-medium">Featured Projects Section</h3>
                    <FormField
                      control={sectionsForm.control}
                      name="featuredProjectsTitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title</FormLabel>
                          <FormControl>
                            <Input placeholder="Featured Projects" {...field} data-testid="input-featured-title" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={sectionsForm.control}
                      name="featuredProjectsDesc"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Explore our stunning transformations" {...field} data-testid="input-featured-desc" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="p-4 border rounded-md space-y-4">
                    <h3 className="font-medium">How It Works Section</h3>
                    <FormField
                      control={sectionsForm.control}
                      name="howItWorksTitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title</FormLabel>
                          <FormControl>
                            <Input placeholder="How It Works" {...field} data-testid="input-how-it-works-title" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={sectionsForm.control}
                      name="howItWorksDesc"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea placeholder="A simple process to transform your space" {...field} data-testid="input-how-it-works-desc" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" disabled={sectionsMutation.isPending} data-testid="button-save-sections">
                    {sectionsMutation.isPending ? "Saving..." : "Save Section Titles"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
