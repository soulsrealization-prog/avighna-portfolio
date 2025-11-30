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
import type { HomepageSections } from "@shared/schema";
import { ArrowRight, Loader2 } from "lucide-react";

export default function AdminHomePage() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const { data: sections, isLoading } = useQuery<HomepageSections>({ queryKey: ["/api/content/homepage-sections"] });

  const sectionsForm = useForm({
    resolver: zodResolver(insertHomepageSectionsSchema),
    values: sections ? {
      browseRoomTitle: sections.browseRoomTitle || "Browse By Room",
      browseRoomDesc: sections.browseRoomDesc || "Explore design ideas for every space in your home",
      featuredProjectsTitle: sections.featuredProjectsTitle || "Featured Projects",
      featuredProjectsDesc: sections.featuredProjectsDesc || "Explore our collection of stunning interior and construction transformations",
      howItWorksTitle: sections.howItWorksTitle || "How It Works",
      howItWorksDesc: sections.howItWorksDesc || "A simple, transparent process to transform your space",
    } : {
      browseRoomTitle: "Browse By Room",
      browseRoomDesc: "Explore design ideas for every space in your home",
      featuredProjectsTitle: "Featured Projects",
      featuredProjectsDesc: "Explore our collection of stunning interior and construction transformations",
      howItWorksTitle: "How It Works",
      howItWorksDesc: "A simple, transparent process to transform your space",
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

        {/* GLOBAL CONTENT */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif font-light mb-4">Global Content</h2>
          <p className="text-muted-foreground mb-6">Appears on every page of your website</p>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/header")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Header & Navigation</CardTitle>
                    <CardDescription>Logo and menu items</CardDescription>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
            </Card>

            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/footer")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Footer</CardTitle>
                    <CardDescription>Company description and copyright</CardDescription>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* PAGE CONTENT */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif font-light mb-4">Page Content</h2>
          <p className="text-muted-foreground mb-6">Edit content for each page on your website</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/homepage")}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Homepage</CardTitle>
                    <CardDescription>Hero, stats, sections</CardDescription>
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
