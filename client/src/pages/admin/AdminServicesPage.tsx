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
import { insertServiceSchema, type Service } from "@shared/schema";
import { Trash2, Plus } from "lucide-react";
import { useState } from "react";

export default function AdminServicesPage() {
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);

  const { data: services = [] } = useQuery<Service[]>({
    queryKey: ["/api/content/services"],
  });

  const form = useForm({
    resolver: zodResolver(insertServiceSchema),
    defaultValues: { title: "", description: "", icon: "Palette" },
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => apiRequest("/api/content/services", "POST", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Service created" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/services"] });
      form.reset();
      setIsCreating(false);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create service" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest(`/api/content/services/${id}`, "DELETE"),
    onSuccess: () => {
      toast({ title: "Success", description: "Service deleted" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/services"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete service" });
    },
  });

  return (
    <AdminLayout>
      <div className="max-w-4xl">
        <h1 className="text-3xl font-serif font-light mb-8">Manage Services</h1>

        {isCreating ? (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Add New Service</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit((data) => createMutation.mutate(data))} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Service Title</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Interior Design" {...field} data-testid="input-service-title" />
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
                          <Textarea placeholder="Service description" {...field} data-testid="input-service-desc" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="icon"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Icon Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Palette" {...field} data-testid="input-service-icon" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-2">
                    <Button type="submit" disabled={createMutation.isPending} data-testid="button-create-service">
                      {createMutation.isPending ? "Creating..." : "Create Service"}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setIsCreating(false)}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        ) : (
          <Button onClick={() => setIsCreating(true)} className="mb-8" data-testid="button-add-service">
            <Plus className="mr-2 h-4 w-4" />
            Add Service
          </Button>
        )}

        <div className="space-y-4">
          {services.map((service) => (
            <Card key={service.id} data-testid={`card-service-${service.id}`}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-lg">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{service.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">Icon: {service.icon}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteMutation.mutate(service.id)}
                    disabled={deleteMutation.isPending}
                    data-testid={`button-delete-service-${service.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
