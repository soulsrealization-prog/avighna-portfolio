import { useEffect } from "react";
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
import { insertAboutSchema, type AboutContent } from "@shared/schema";

export default function AdminAboutPage() {
  const { toast } = useToast();

  const { data: about, isLoading } = useQuery<AboutContent>({
    queryKey: ["/api/content/about"],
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

  if (isLoading) {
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
      <div className="max-w-3xl">
        <h1 className="text-3xl font-serif font-light mb-2">Edit About Section</h1>
        <p className="text-muted-foreground mb-8">
          This content appears on both the homepage About section and the About page
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Homepage About Section</CardTitle>
                <CardDescription>This content appears in the About section on the homepage</CardDescription>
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
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>About Page Content</CardTitle>
                <CardDescription>Additional content shown on the dedicated About page</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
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
              </CardContent>
            </Card>

            <Button type="submit" size="lg" disabled={updateMutation.isPending} data-testid="button-save-about">
              {updateMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </Form>
      </div>
    </AdminLayout>
  );
}
