import { useEffect } from "react";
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
import AdminLayout from "./AdminLayout";
import { insertHeroSchema, type HeroContent } from "@shared/schema";

export default function AdminHeroPage() {
  const { toast } = useToast();

  const { data: hero, isLoading } = useQuery<HeroContent>({
    queryKey: ["/api/content/hero"],
  });

  const form = useForm({
    resolver: zodResolver(insertHeroSchema),
    defaultValues: { title: "", subtitle: "", ctaText: "", backgroundImage: "" },
  });

  // Update form when hero data loads
  useEffect(() => {
    if (hero) {
      form.reset({
        title: hero.title || "",
        subtitle: hero.subtitle || "",
        ctaText: hero.ctaText || "",
        backgroundImage: hero.backgroundImage || "",
      });
    }
  }, [hero, form]);

  const updateMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/hero", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Hero section updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/hero"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update hero section" });
    },
  });

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="max-w-2xl">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-serif font-light mb-8">Edit Hero Section</h1>

        <Card>
          <CardHeader>
            <CardTitle>Hero Content</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Hero title" {...field} data-testid="input-hero-title" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="subtitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subtitle</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Hero subtitle" {...field} data-testid="input-hero-subtitle" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="ctaText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>CTA Button Text</FormLabel>
                      <FormControl>
                        <Input placeholder="Call-to-action text" {...field} data-testid="input-hero-cta" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="backgroundImage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Background Image</FormLabel>
                      <FormControl>
                        <ImageUploadField 
                          value={field.value}
                          onChange={field.onChange}
                          label="Background Image"
                          previewHeight="h-48"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-hero">
                  {updateMutation.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
