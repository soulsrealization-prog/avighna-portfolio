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
import { insertTestimonialSchema, type Testimonial } from "@shared/schema";
import { Trash2, Plus } from "lucide-react";
import { useState } from "react";

export default function AdminTestimonialsPage() {
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);

  const { data: testimonials = [] } = useQuery<Testimonial[]>({
    queryKey: ["/api/content/testimonials"],
  });

  const form = useForm({
    resolver: zodResolver(insertTestimonialSchema),
    defaultValues: { name: "", role: "", company: "", content: "", image: "", rating: "5" },
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => apiRequest("/api/content/testimonials", "POST", data),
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

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest(`/api/content/testimonials/${id}`, "DELETE"),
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
              <CardTitle>Add New Testimonial</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit((data) => createMutation.mutate(data))} className="space-y-6">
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
                        <FormLabel>Image URL</FormLabel>
                        {field.value && (
                          <div className="mb-4 rounded-md overflow-hidden border">
                            <img 
                              src={field.value} 
                              alt="Testimonial preview" 
                              className="w-full h-32 object-cover"
                              onError={(e) => {
                                e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23e5e7eb' width='400' height='300'/%3E%3C/svg%3E";
                              }}
                            />
                          </div>
                        )}
                        <FormControl>
                          <Input placeholder="https://..." {...field} data-testid="input-testimonial-image" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-2">
                    <Button type="submit" disabled={createMutation.isPending} data-testid="button-create-testimonial">
                      {createMutation.isPending ? "Creating..." : "Create Testimonial"}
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
          <Button onClick={() => setIsCreating(true)} className="mb-8" data-testid="button-add-testimonial">
            <Plus className="mr-2 h-4 w-4" />
            Add Testimonial
          </Button>
        )}

        <div className="space-y-4">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} data-testid={`card-testimonial-${testimonial.id}`}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-lg">{testimonial.name}</h3>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    {testimonial.company && (
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    )}
                    <p className="text-sm mt-3 italic">{testimonial.content}</p>
                    <p className="text-xs text-muted-foreground mt-2">Rating: {testimonial.rating}/5</p>
                  </div>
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
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
