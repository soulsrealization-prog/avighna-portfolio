import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { ImageUploadField } from "@/components/ImageUploadField";
import { Label } from "@/components/ui/label";
import AdminLayout from "./AdminLayout";
import { insertHeroSchema, insertAboutSchema, insertFooterSchema, insertHomepageSectionsSchema } from "@shared/schema";
import type { HeroContent, AboutContent, FooterContent, CompanyStats, HomepageSections } from "@shared/schema";

export default function AdminHomePage() {
  const { toast } = useToast();

  // Query all homepage content
  const { data: hero } = useQuery<HeroContent>({ queryKey: ["/api/content/hero"] });
  const { data: about } = useQuery<AboutContent>({ queryKey: ["/api/content/about"] });
  const { data: footer } = useQuery<FooterContent>({ queryKey: ["/api/content/footer"] });
  const { data: stats } = useQuery<CompanyStats>({ queryKey: ["/api/stats"] });
  const { data: sections } = useQuery<HomepageSections>({ queryKey: ["/api/content/homepage-sections"] });

  const [statsFormData, setStatsFormData] = useState({
    projectsCompleted: stats?.projectsCompleted || "500",
    happyClients: stats?.happyClients || "450",
    yearsExperience: stats?.yearsExperience || "15",
    expertTeamMembers: stats?.expertTeamMembers || "50",
  });

  // Form for hero content
  const heroForm = useForm({
    resolver: zodResolver(insertHeroSchema),
    values: hero || { title: "", subtitle: "", ctaText: "", backgroundImage: "" },
  });

  // Form for about content
  const aboutForm = useForm({
    resolver: zodResolver(insertAboutSchema),
    values: about || { title: "", description: "", mission: "", vision: "", image: "" },
  });

  // Form for footer
  const footerForm = useForm({
    resolver: zodResolver(insertFooterSchema),
    values: footer || { companyDescription: "", copyrightText: "" },
  });

  // Form for browse by room
  const browseRoomForm = useForm({
    resolver: zodResolver(insertHomepageSectionsSchema),
    values: sections || { browseRoomTitle: "", browseRoomDesc: "", featuredProjectsTitle: "", featuredProjectsDesc: "", howItWorksTitle: "", howItWorksDesc: "" },
  });

  // Form for featured projects
  const featuredProjectsForm = useForm({
    resolver: zodResolver(insertHomepageSectionsSchema),
    values: sections || { browseRoomTitle: "", browseRoomDesc: "", featuredProjectsTitle: "", featuredProjectsDesc: "", howItWorksTitle: "", howItWorksDesc: "" },
  });

  // Form for how it works
  const howItWorksForm = useForm({
    resolver: zodResolver(insertHomepageSectionsSchema),
    values: sections || { browseRoomTitle: "", browseRoomDesc: "", featuredProjectsTitle: "", featuredProjectsDesc: "", howItWorksTitle: "", howItWorksDesc: "" },
  });

  // Sync stats form when data loads
  useEffect(() => {
    if (stats) {
      setStatsFormData({
        projectsCompleted: stats.projectsCompleted || "500",
        happyClients: stats.happyClients || "450",
        yearsExperience: stats.yearsExperience || "15",
        expertTeamMembers: stats.expertTeamMembers || "50",
      });
    }
  }, [stats]);

  // Sync sections forms when data loads
  useEffect(() => {
    if (sections) {
      browseRoomForm.reset(sections);
      featuredProjectsForm.reset(sections);
      howItWorksForm.reset(sections);
    }
  }, [sections, browseRoomForm, featuredProjectsForm, howItWorksForm]);

  // Mutations
  const heroMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/hero", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Hero section updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/hero"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update hero section" }),
  });

  const statsMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/stats", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Statistics updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update statistics" }),
  });

  const aboutMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/about", data),
    onSuccess: () => {
      toast({ title: "Success", description: "About section updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/about"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update about section" }),
  });

  const browseRoomMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/homepage-sections", { browseRoomTitle: data.browseRoomTitle, browseRoomDesc: data.browseRoomDesc, featuredProjectsTitle: sections?.featuredProjectsTitle || "", featuredProjectsDesc: sections?.featuredProjectsDesc || "", howItWorksTitle: sections?.howItWorksTitle || "", howItWorksDesc: sections?.howItWorksDesc || "" }),
    onSuccess: () => {
      toast({ title: "Success", description: "Browse by Room updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-sections"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update Browse by Room" }),
  });

  const featuredProjectsMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/homepage-sections", { browseRoomTitle: sections?.browseRoomTitle || "", browseRoomDesc: sections?.browseRoomDesc || "", featuredProjectsTitle: data.featuredProjectsTitle, featuredProjectsDesc: data.featuredProjectsDesc, howItWorksTitle: sections?.howItWorksTitle || "", howItWorksDesc: sections?.howItWorksDesc || "" }),
    onSuccess: () => {
      toast({ title: "Success", description: "Featured Projects updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-sections"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update Featured Projects" }),
  });

  const howItWorksMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/homepage-sections", { browseRoomTitle: sections?.browseRoomTitle || "", browseRoomDesc: sections?.browseRoomDesc || "", featuredProjectsTitle: sections?.featuredProjectsTitle || "", featuredProjectsDesc: sections?.featuredProjectsDesc || "", howItWorksTitle: data.howItWorksTitle, howItWorksDesc: data.howItWorksDesc }),
    onSuccess: () => {
      toast({ title: "Success", description: "How It Works updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/homepage-sections"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update How It Works" }),
  });

  const footerMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/footer", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Footer updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/footer"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update footer" }),
  });

  return (
    <AdminLayout>
      <div className="max-w-4xl">
        <h1 className="text-3xl font-serif font-light mb-2">Edit Homepage</h1>
        <p className="text-muted-foreground mb-8">Edit all homepage content sections in the order they appear</p>

        {/* 1. Header */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>1. Header</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Edit logo and navigation links</p>
            <Button variant="outline" onClick={() => window.location.href = "/admin/header"}>
              Edit Header & Navigation
            </Button>
          </CardContent>
        </Card>

        {/* 2. Hero Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>2. Hero</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...heroForm}>
              <form onSubmit={heroForm.handleSubmit((data) => heroMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={heroForm.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Hero title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={heroForm.control}
                  name="subtitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subtitle</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Hero subtitle" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={heroForm.control}
                  name="ctaText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>CTA Button Text</FormLabel>
                      <FormControl>
                        <Input placeholder="Call-to-action text" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={heroForm.control}
                  name="backgroundImage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Background Image</FormLabel>
                      <FormControl>
                        <ImageUploadField value={field.value} onChange={field.onChange} label="Hero Background" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={heroMutation.isPending}>
                  {heroMutation.isPending ? "Saving..." : "Save Hero"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* 3. Statistics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>3. Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                statsMutation.mutate(statsFormData);
              }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <Label>Projects Completed</Label>
                <Input
                  type="number"
                  value={statsFormData.projectsCompleted}
                  onChange={(e) => setStatsFormData({ ...statsFormData, projectsCompleted: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Happy Clients</Label>
                <Input
                  type="number"
                  value={statsFormData.happyClients}
                  onChange={(e) => setStatsFormData({ ...statsFormData, happyClients: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Years Experience</Label>
                <Input
                  type="number"
                  value={statsFormData.yearsExperience}
                  onChange={(e) => setStatsFormData({ ...statsFormData, yearsExperience: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Expert Team Members</Label>
                <Input
                  type="number"
                  value={statsFormData.expertTeamMembers}
                  onChange={(e) => setStatsFormData({ ...statsFormData, expertTeamMembers: e.target.value })}
                />
              </div>

              <Button type="submit" disabled={statsMutation.isPending}>
                {statsMutation.isPending ? "Saving..." : "Save Statistics"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* 4. Our Services */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>4. Our Services</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Edit services and add/remove service items</p>
            <Button variant="outline" onClick={() => window.location.href = "/admin/services"}>
              Edit Services
            </Button>
          </CardContent>
        </Card>

        {/* 5. Browse by Room */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>5. Browse by Room</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...browseRoomForm}>
              <form onSubmit={browseRoomForm.handleSubmit((data) => browseRoomMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={browseRoomForm.control}
                  name="browseRoomTitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Browse by Room title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={browseRoomForm.control}
                  name="browseRoomDesc"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Browse by Room description" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={browseRoomMutation.isPending}>
                  {browseRoomMutation.isPending ? "Saving..." : "Save Browse by Room"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* 6. Featured Projects */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>6. Featured Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...featuredProjectsForm}>
              <form onSubmit={featuredProjectsForm.handleSubmit((data) => featuredProjectsMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={featuredProjectsForm.control}
                  name="featuredProjectsTitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Featured Projects title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={featuredProjectsForm.control}
                  name="featuredProjectsDesc"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Featured Projects description" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={featuredProjectsMutation.isPending}>
                  {featuredProjectsMutation.isPending ? "Saving..." : "Save Featured Projects"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* 7. How It Works */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>7. How It Works</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...howItWorksForm}>
              <form onSubmit={howItWorksForm.handleSubmit((data) => howItWorksMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={howItWorksForm.control}
                  name="howItWorksTitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="How It Works title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={howItWorksForm.control}
                  name="howItWorksDesc"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="How It Works description" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={howItWorksMutation.isPending}>
                  {howItWorksMutation.isPending ? "Saving..." : "Save How It Works"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* 8. About Us */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>8. About Us</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...aboutForm}>
              <form onSubmit={aboutForm.handleSubmit((data) => aboutMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={aboutForm.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="About title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={aboutForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="About description" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={aboutForm.control}
                  name="mission"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mission</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Our mission" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={aboutForm.control}
                  name="vision"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Vision</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Our vision" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={aboutForm.control}
                  name="image"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>About Image</FormLabel>
                      <FormControl>
                        <ImageUploadField value={field.value} onChange={field.onChange} label="About Image" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={aboutMutation.isPending}>
                  {aboutMutation.isPending ? "Saving..." : "Save About Us"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* 9. Footer */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>9. Footer</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...footerForm}>
              <form onSubmit={footerForm.handleSubmit((data) => footerMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={footerForm.control}
                  name="companyDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Brief company description for footer" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={footerForm.control}
                  name="copyrightText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Copyright Text</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., All rights reserved 2024" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={footerMutation.isPending}>
                  {footerMutation.isPending ? "Saving..." : "Save Footer"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
