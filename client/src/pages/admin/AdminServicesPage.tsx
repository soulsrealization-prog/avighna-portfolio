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
import { insertServiceSchema, type Service } from "@shared/schema";
import { Trash2, Plus } from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminServicesPage() {
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState<false | "edit" | "create">(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { data: services = [] } = useQuery<Service[]>({
    queryKey: ["/api/content/services"],
  });

  const form = useForm({
    resolver: zodResolver(insertServiceSchema),
    defaultValues: { title: "", description: "", icon: "Palette", image: "", features: "" },
  });

  // Pre-fill form when editing
  useEffect(() => {
    if (editingId && services.length > 0) {
      const service = services.find(s => s.id === editingId);
      if (service) {
        form.reset({ 
          title: service.title, 
          description: service.description, 
          icon: service.icon,
          image: service.image || "",
          features: service.features || ""
        });
      }
    }
  }, [editingId, services, form]);

  const createMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/content/services", data),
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

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: any) => apiRequest("PUT", `/api/content/services/${id}`, data),
    onSuccess: () => {
      toast({ title: "Success", description: "Service updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/services"] });
      form.reset();
      setIsCreating(false);
      setEditingId(null);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update service" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/services/${id}`),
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
              <CardTitle>{editingId ? "Edit Service" : "Add New Service"}</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit((data) => {
              if (editingId) {
                updateMutation.mutate({ id: editingId, data });
                setEditingId(null);
              } else {
                createMutation.mutate(data);
              }
            })} className="space-y-6">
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
                          <Input placeholder="e.g., Home, Hammer" {...field} data-testid="input-service-icon" />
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
                        <FormLabel>Service Image</FormLabel>
                        <FormControl>
                          <ImageUploadField 
                            value={field.value}
                            onChange={field.onChange}
                            label="Service Image"
                            previewHeight="h-48"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="features"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Features (one per line)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Residential Interior Design&#10;Living Room & Bedroom Design&#10;Kitchen & Bathroom Design" 
                            {...field} 
                            rows={6}
                            data-testid="input-service-features" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-2">
                    <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending} data-testid={editingId ? "button-update-service" : "button-create-service"}>
                      {createMutation.isPending || updateMutation.isPending ? (editingId ? "Updating..." : "Creating...") : (editingId ? "Update Service" : "Create Service")}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => { setIsCreating(false); setEditingId(null); form.reset(); }}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        ) : (
          <Button onClick={() => { setIsCreating("create"); setEditingId(null); form.reset(); }} className="mb-8" data-testid="button-add-service">
            <Plus className="mr-2 h-4 w-4" />
            Add Service
          </Button>
        )}

        <div className="space-y-4">
          {services.map((service) => (
            <Card key={service.id} data-testid={`card-service-${service.id}`}>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  {service.image && (
                    <div className="w-24 h-24 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-medium text-lg">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{service.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">Icon: {service.icon}</p>
                    {service.features && (
                      <p className="text-xs text-muted-foreground mt-1">Features: {service.features.split('\n').length} items</p>
                    )}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        form.reset({ 
                          title: service.title, 
                          description: service.description, 
                          icon: service.icon,
                          image: service.image || "",
                          features: service.features || ""
                        });
                        setEditingId(service.id);
                        setIsCreating("edit");
                      }}
                      data-testid={`button-edit-service-${service.id}`}
                    >
                      Edit
                    </Button>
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
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
