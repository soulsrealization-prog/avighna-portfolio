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
import { insertAboutSchema, type AboutContent } from "@shared/schema";

export default function AdminAboutPage() {
  const { toast } = useToast();

  const { data: about, isLoading } = useQuery<AboutContent>({
    queryKey: ["/api/content/about"],
  });

  const form = useForm({
    resolver: zodResolver(insertAboutSchema),
    defaultValues: { title: "", description: "", mission: "", vision: "", image: "" },
  });

  // Update form when about data loads
  useEffect(() => {
    if (about) {
      form.reset({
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
        <div className="max-w-2xl">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-serif font-light mb-8">Edit About Section</h1>

        <Card>
          <CardHeader>
            <CardTitle>About Content</CardTitle>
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
                        <Input placeholder="About section title" {...field} data-testid="input-about-title" />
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
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Company description" {...field} data-testid="input-about-desc" />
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
                      <FormLabel>Mission</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Our mission statement" {...field} data-testid="input-about-mission" />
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
                      <FormLabel>Vision</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Our vision for the future" {...field} data-testid="input-about-vision" />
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
                      <FormLabel>Image</FormLabel>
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

                <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-about">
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
