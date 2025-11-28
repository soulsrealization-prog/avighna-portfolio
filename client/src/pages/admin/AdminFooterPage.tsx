import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import AdminLayout from "./AdminLayout";
import { insertFooterSchema, type FooterContent } from "@shared/schema";

export default function AdminFooterPage() {
  const { toast } = useToast();

  const { data: footer } = useQuery<FooterContent>({
    queryKey: ["/api/content/footer"],
  });

  const form = useForm({
    resolver: zodResolver(insertFooterSchema),
    values: footer || { companyDescription: "", copyrightText: "" },
  });

  const updateMutation = useMutation({
    mutationFn: (data: any) => apiRequest("/api/content/footer", "PATCH", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Footer content updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/footer"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update footer content" });
    },
  });

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-serif font-light mb-8">Edit Footer</h1>

        <Card>
          <CardHeader>
            <CardTitle>Footer Content</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={form.control}
                  name="companyDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Brief company description for footer" {...field} data-testid="input-footer-desc" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="copyrightText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Copyright Text</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., All rights reserved 2024" {...field} data-testid="input-footer-copyright" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-footer">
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
