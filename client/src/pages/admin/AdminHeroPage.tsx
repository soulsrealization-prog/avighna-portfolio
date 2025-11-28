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
import AdminLayout from "./AdminLayout";
import { insertHeroSchema, type HeroContent } from "@shared/schema";

export default function AdminHeroPage() {
  const { toast } = useToast();

  const { data: hero } = useQuery<HeroContent>({
    queryKey: ["/api/content/hero"],
  });

  const form = useForm({
    resolver: zodResolver(insertHeroSchema),
    values: hero || { title: "", subtitle: "", ctaText: "", backgroundImage: "" },
  });

  const updateMutation = useMutation({
    mutationFn: (data: any) => apiRequest("/api/content/hero", "PATCH", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Hero section updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/hero"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update hero section" });
    },
  });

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
                      <FormLabel>Background Image URL</FormLabel>
                      {field.value && (
                        <div className="mb-4 rounded-md overflow-hidden border">
                          <img 
                            src={field.value} 
                            alt="Background preview" 
                            className="w-full h-48 object-cover"
                            onError={(e) => {
                              e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23e5e7eb' width='400' height='300'/%3E%3C/svg%3E";
                            }}
                          />
                        </div>
                      )}
                      <FormControl>
                        <Input placeholder="https://..." {...field} value={field.value || ""} data-testid="input-hero-image" />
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
