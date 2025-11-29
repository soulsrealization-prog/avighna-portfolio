import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { ImageUploadField } from "@/components/ImageUploadField";
import AdminLayout from "./AdminLayout";
import { insertHeaderSchema, type HeaderContent } from "@shared/schema";
import { z } from "zod";

export default function AdminHeaderPage() {
  const { toast } = useToast();

  const { data: header } = useQuery<HeaderContent>({
    queryKey: ["/api/content/header"],
  });

  const extendedHeaderSchema = insertHeaderSchema.extend({
    navHome: z.string().min(1, "Home label is required"),
    navServices: z.string().min(1, "Services label is required"),
    navProjects: z.string().min(1, "Projects label is required"),
    navAbout: z.string().min(1, "About label is required"),
    navContact: z.string().min(1, "Contact label is required"),
  });

  const form = useForm({
    resolver: zodResolver(extendedHeaderSchema),
    values: header || {
      logoPath: "/logo.png",
      navHome: "Home",
      navServices: "Services",
      navProjects: "Projects",
      navAbout: "About",
      navContact: "Contact",
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/header", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Header & Navigation updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/header"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update header" });
    },
  });

  const navItems = [
    { label: "Home", field: "navHome" as const },
    { label: "Services", field: "navServices" as const },
    { label: "Projects", field: "navProjects" as const },
    { label: "About", field: "navAbout" as const },
    { label: "Contact", field: "navContact" as const },
  ];

  return (
    <AdminLayout>
      <div className="max-w-4xl">
        <h1 className="text-3xl font-serif font-light mb-8">Edit Header & Navigation</h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
            {/* Logo Upload */}
            <Card>
              <CardHeader>
                <CardTitle>Logo Upload</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="logoPath"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Upload Logo</FormLabel>
                      <FormControl>
                        <ImageUploadField
                          value={field.value}
                          onChange={field.onChange}
                          label="Logo"
                          previewHeight="h-64"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Navigation Labels */}
            <Card>
              <CardHeader>
                <CardTitle>Navigation Link Labels</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-6">Customize the label text for each navigation link</p>
                <div className="grid md:grid-cols-2 gap-6">
                  {navItems.map((item) => (
                    <FormField
                      key={item.field}
                      control={form.control}
                      name={item.field}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{item.label}</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder={item.label} 
                              {...field} 
                              data-testid={`input-nav-${item.field}`}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <Button 
              type="submit" 
              disabled={updateMutation.isPending} 
              data-testid="button-save-header"
              className="w-full"
            >
              {updateMutation.isPending ? "Saving..." : "Save All Changes"}
            </Button>
          </form>
        </Form>
      </div>
    </AdminLayout>
  );
}
