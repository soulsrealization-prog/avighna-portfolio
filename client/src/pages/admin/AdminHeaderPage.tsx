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

export default function AdminHeaderPage() {
  const { toast } = useToast();

  const { data: header } = useQuery<HeaderContent>({
    queryKey: ["/api/content/header"],
  });

  const form = useForm({
    resolver: zodResolver(insertHeaderSchema),
    values: header || {
      logoPath: "/logo.png",
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/header", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Header updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/header"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update header" });
    },
  });

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-serif font-light mb-8">Edit Header</h1>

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
    </AdminLayout>
  );
}
