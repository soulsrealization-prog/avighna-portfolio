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
import { insertTestimonialSchema, type Testimonial } from "@shared/schema";
import { Trash2, Plus } from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminTestimonialsPage() {
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState<false | "edit" | "create">(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const { data: testimonials = [] } = useQuery<Testimonial[]>({
    queryKey: ["/api/content/testimonials"],
  });

  const form = useForm({
    resolver: zodResolver(insertTestimonialSchema),
    defaultValues: { name: "", role: "", company: "", content: "", image: "", rating: "5" },
  });

  // Pre-fill form when editing
  useEffect(() => {
    if (editingId && testimonials.length > 0) {
      const testimonial = testimonials.find(t => t.id === editingId);
      if (testimonial) {
        form.reset({ 
          name: testimonial.name, 
          role: testimonial.role, 
          company: testimonial.company || "", 
          content: testimonial.content, 
          image: testimonial.image || "", 
          rating: testimonial.rating 
        });
      }
    }
  }, [editingId, testimonials, form]);

  const createMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/content/testimonials", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Testimonial created" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/testimonials"] });
      form.reset();
      setIsCreating(false);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create testimonial" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: any) => apiRequest("PUT", `/api/content/testimonials/${id}`, data),
    onSuccess: () => {
      toast({ title: "Success", description: "Testimonial updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/testimonials"] });
      form.reset();
      setIsCreating(false);
      setEditingId(null);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update testimonial" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/testimonials/${id}`),
    onSuccess: () => {
      toast({ title: "Success", description: "Testimonial deleted" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/testimonials"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete testimonial" });
    },
  });

  return (
    <AdminLayout>
      <div className="max-w-4xl">
        <h1 className="text-3xl font-serif font-light mb-8">Manage Testimonials</h1>

        {isCreating ? (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>{editingId ? "Edit Testimonial" : "Add New Testimonial"}</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit((data) => {
                if (editingId !== null) {
                  updateMutation.mutate({ id: editingId, data });
                } else {
                  createMutation.mutate(data);
                }
              })} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Client name" {...field} data-testid="input-testimonial-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Role</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Homeowner" {...field} data-testid="input-testimonial-role" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company</FormLabel>
                        <FormControl>
                          <Input placeholder="Company name (optional)" {...field} data-testid="input-testimonial-company" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Testimonial</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Their testimonial" {...field} data-testid="input-testimonial-content" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="rating"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Rating</FormLabel>
                        <FormControl>
                          <Input type="number" min="1" max="5" placeholder="5" {...field} data-testid="input-testimonial-rating" />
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
                            label="Testimonial Image"
                            previewHeight="h-32"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-2">
                    <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending} data-testid={editingId ? "button-update-testimonial" : "button-create-testimonial"}>
                      {createMutation.isPending || updateMutation.isPending ? (editingId ? "Updating..." : "Creating...") : (editingId ? "Update Testimonial" : "Create Testimonial")}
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
          <Button onClick={() => { setIsCreating("create"); setEditingId(null); form.reset(); }} className="mb-8" data-testid="button-add-testimonial">
            <Plus className="mr-2 h-4 w-4" />
            Add Testimonial
          </Button>
        )}

        <div className="space-y-4">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} data-testid={`card-testimonial-${testimonial.id}`}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-lg">{testimonial.name}</h3>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    {testimonial.company && (
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    )}
                    <p className="text-sm mt-3 italic">{testimonial.content}</p>
                    <p className="text-xs text-muted-foreground mt-2">Rating: {testimonial.rating}/5</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        form.reset({ name: testimonial.name, role: testimonial.role, company: testimonial.company || "", content: testimonial.content, rating: testimonial.rating, image: testimonial.image || "" });
                        setEditingId(testimonial.id);
                        setIsCreating("edit");
                      }}
                      data-testid={`button-edit-testimonial-${testimonial.id}`}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteMutation.mutate(testimonial.id)}
                      disabled={deleteMutation.isPending}
                      data-testid={`button-delete-testimonial-${testimonial.id}`}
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
