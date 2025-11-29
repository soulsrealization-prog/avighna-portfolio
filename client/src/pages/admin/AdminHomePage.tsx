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
import { insertHeroSchema, insertAboutSchema, insertContactInfoSchema, insertFooterSchema } from "@shared/schema";
import type { HeroContent, AboutContent, ContactInfo, FooterContent, CompanyStats } from "@shared/schema";

export default function AdminHomePage() {
  const { toast } = useToast();

  // Query all homepage content
  const { data: hero } = useQuery<HeroContent>({ queryKey: ["/api/content/hero"] });
  const { data: about } = useQuery<AboutContent>({ queryKey: ["/api/content/about"] });
  const { data: contact } = useQuery<ContactInfo>({ queryKey: ["/api/content/contact"] });
  const { data: footer } = useQuery<FooterContent>({ queryKey: ["/api/content/footer"] });
  const { data: stats } = useQuery<CompanyStats>({ queryKey: ["/api/stats"] });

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

  // Form for contact info
  const contactForm = useForm({
    resolver: zodResolver(insertContactInfoSchema),
    values: contact || {
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      latitude: "0",
      longitude: "0",
    },
  });

  // Form for footer
  const footerForm = useForm({
    resolver: zodResolver(insertFooterSchema),
    values: footer || { companyDescription: "", copyrightText: "" },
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

  // Mutations
  const heroMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/hero", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Hero section updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/hero"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update hero section" }),
  });

  const aboutMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/about", data),
    onSuccess: () => {
      toast({ title: "Success", description: "About section updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/about"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update about section" }),
  });

  const statsMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/stats", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Statistics updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update statistics" }),
  });

  const contactMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/contact", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Contact info updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/contact"] });
    },
    onError: () => toast({ title: "Error", description: "Failed to update contact info" }),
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
        <p className="text-muted-foreground mb-8">Edit all homepage content sections below</p>

        {/* Hero Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Hero Section</CardTitle>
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

        {/* Statistics Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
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

        {/* About Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>About Section</CardTitle>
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
                        <Textarea placeholder="Company mission" {...field} />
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
                        <Textarea placeholder="Company vision" {...field} />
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
                  {aboutMutation.isPending ? "Saving..." : "Save About"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Contact Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...contactForm}>
              <form onSubmit={contactForm.handleSubmit((data) => contactMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={contactForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={contactForm.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input placeholder="Phone number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={contactForm.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Input placeholder="Street address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={contactForm.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>City</FormLabel>
                      <FormControl>
                        <Input placeholder="City" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={contactForm.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>State</FormLabel>
                      <FormControl>
                        <Input placeholder="State" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={contactForm.control}
                  name="zipCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Zip Code</FormLabel>
                      <FormControl>
                        <Input placeholder="Zip code" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={contactMutation.isPending}>
                  {contactMutation.isPending ? "Saving..." : "Save Contact"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Footer Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Footer</CardTitle>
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

        {/* Browse by Room Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Browse by Room</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label className="font-medium">Title</Label>
                <p className="text-muted-foreground">Get Inspired</p>
              </div>
              <div>
                <Label className="font-medium">Description</Label>
                <p className="text-muted-foreground">Explore design ideas for every space in your home</p>
              </div>
              <div>
                <Label className="font-medium">Room Categories</Label>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Living Room</li>
                  <li>• Kitchen</li>
                  <li>• Bedroom</li>
                  <li>• Bathroom</li>
                  <li>• Dining Room</li>
                  <li>• Entrance</li>
                </ul>
              </div>
              <p className="text-xs text-muted-foreground italic">Room categories are fixed and managed via the website design.</p>
            </div>
          </CardContent>
        </Card>

        {/* Featured Projects Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Featured Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label className="font-medium">Title</Label>
                <p className="text-muted-foreground">Featured Projects</p>
              </div>
              <div>
                <Label className="font-medium">Description</Label>
                <p className="text-muted-foreground">Explore our collection of stunning interior and construction transformations</p>
              </div>
              <p className="text-xs text-muted-foreground italic">Featured projects are managed via the Projects admin page. The top 6 projects are automatically displayed here.</p>
            </div>
          </CardContent>
        </Card>

        {/* How It Works Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label className="font-medium">Title</Label>
                <p className="text-muted-foreground">How It Works</p>
              </div>
              <div>
                <Label className="font-medium">Description</Label>
                <p className="text-muted-foreground">A simple, transparent process to transform your space</p>
              </div>
              <div>
                <Label className="font-medium">Process Steps</Label>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><strong>01 - Consultation</strong>: Share your vision with us. We'll discuss your requirements, preferences, style, and budget.</li>
                  <li><strong>02 - Design & Planning</strong>: Our designers create detailed 3D visualizations and floor plans.</li>
                  <li><strong>03 - Execution</strong>: Our skilled craftsmen bring the design to life with precision.</li>
                  <li><strong>04 - Handover</strong>: Walk into your transformed space with every detail perfected.</li>
                </ul>
              </div>
              <p className="text-xs text-muted-foreground italic">Process steps are fixed and managed via the website design.</p>
            </div>
          </CardContent>
        </Card>

        <div className="text-sm text-muted-foreground text-center py-8">
          <p className="mb-2">Homepage sections editable here:</p>
          <p>Header • Hero • Statistics • Services • Browse by Room • Featured Projects • How It Works • About • Contact • Footer</p>
        </div>
      </div>
    </AdminLayout>
  );
}
