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
import { insertHomepageSectionsSchema } from "@shared/schema";
import type { HomepageSections, RoomCategory } from "@shared/schema";
import { Plus, Trash2, ArrowUp, ArrowDown, ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";

export default function AdminHomePage() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const { data: sections, isLoading: sectionsLoading } = useQuery<HomepageSections>({ queryKey: ["/api/content/homepage-sections"] });
  const { data: roomCategories = [], isLoading: categoriesLoading } = useQuery<RoomCategory[]>({ queryKey: ["/api/content/room-categories"] });

  const [newCategory, setNewCategory] = useState({ name: "", slug: "", image: "" });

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

  const isLoading = sectionsLoading || categoriesLoading;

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
