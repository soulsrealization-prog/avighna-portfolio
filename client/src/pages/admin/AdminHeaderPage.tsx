import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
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

  const logoPath = form.watch("logoPath");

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

        <div className="grid md:grid-cols-2 gap-8">
          {/* Logo Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Logo Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg p-4 bg-muted/30 flex items-center justify-center min-h-[200px]">
                {logoPath ? (
                  <img 
                    src={logoPath} 
                    alt="Logo Preview" 
                    className="h-24 w-auto object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/logo.png";
                    }}
                    data-testid="img-logo-preview"
                  />
                ) : (
                  <div className="text-muted-foreground text-sm text-center">
                    No logo selected
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Header Settings Form */}
          <Card>
            <CardHeader>
              <CardTitle>Header Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="logoPath"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Logo Path</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="/logo.png" 
                            {...field} 
                            data-testid="input-logo-path"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-header">
                    {updateMutation.isPending ? "Saving..." : "Save Changes"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Labels */}
        <Card className="mt-8">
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
      </div>
    </AdminLayout>
  );
}
