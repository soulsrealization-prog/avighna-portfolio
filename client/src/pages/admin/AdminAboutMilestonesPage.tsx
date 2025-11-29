import { useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import AdminLayout from "./AdminLayout";
import { insertAboutMilestoneSchema, type AboutMilestone } from "@shared/schema";
import { z } from "zod";
import { Trash2 } from "lucide-react";

const milestonesFormSchema = z.object({
  milestones: z.array(insertAboutMilestoneSchema),
});

export default function AdminAboutMilestonesPage() {
  const { toast } = useToast();

  const { data: milestones = [], isLoading } = useQuery<AboutMilestone[]>({
    queryKey: ["/api/content/milestones"],
  });

  const form = useForm({
    resolver: zodResolver(milestonesFormSchema),
    defaultValues: {
      milestones: milestones.length > 0 ? milestones.map(m => ({ year: m.year, event: m.event, order: m.order })) : [{ year: "", event: "", order: "0" }],
    },
  });
  
  // Update form when milestones load
  useEffect(() => {
    if (milestones.length > 0) {
      form.reset({
        milestones: milestones.map(m => ({ year: m.year, event: m.event, order: m.order })),
      });
    }
  }, [milestones, form]);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "milestones",
  });

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      for (const milestone of data.milestones) {
        if (milestone.id) {
          await apiRequest("PUT", `/api/content/milestones/${milestone.id}`, {
            year: milestone.year,
            event: milestone.event,
            order: milestone.order,
          });
        } else {
          await apiRequest("POST", "/api/content/milestones", {
            year: milestone.year,
            event: milestone.event,
            order: milestone.order,
          });
        }
      }
    },
    onSuccess: () => {
      toast({ title: "Success", description: "Milestones updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/milestones"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update milestones" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/milestones/${id}`, {}),
    onSuccess: () => {
      toast({ title: "Success", description: "Milestone deleted" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/milestones"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete milestone" });
    },
  });

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="max-w-4xl">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl">
        <h1 className="text-3xl font-serif font-light mb-8">Edit Journey Milestones</h1>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Milestones</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
                    {fields.map((field, index) => (
                      <div key={field.id} className="p-4 border rounded-md space-y-3">
                        <FormField
                          control={form.control}
                          name={`milestones.${index}.year`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Year</FormLabel>
                              <FormControl>
                                <Input placeholder="2018" {...field} data-testid={`input-milestone-year-${index}`} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name={`milestones.${index}.event`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Event</FormLabel>
                              <FormControl>
                                <Input placeholder="Event description" {...field} data-testid={`input-milestone-event-${index}`} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name={`milestones.${index}.order`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Order</FormLabel>
                              <FormControl>
                                <Input placeholder="0" {...field} data-testid={`input-milestone-order-${index}`} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        {milestones[index]?.id && (
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={() => {
                              deleteMutation.mutate(milestones[index].id);
                              remove(index);
                            }}
                            data-testid={`button-delete-milestone-${index}`}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </Button>
                        )}
                      </div>
                    ))}

                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => append({ year: "", event: "", order: String(fields.length) })}
                      data-testid="button-add-milestone"
                    >
                      Add Milestone
                    </Button>

                    <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-milestones">
                      {updateMutation.isPending ? "Saving..." : "Save Changes"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Live Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <h3 className="font-serif text-xl font-light">Our Journey</h3>
                  <div className="space-y-4">
                    {fields.map((field, index) => (
                      <div key={field.id} className="flex items-center gap-4">
                        <div className="w-16 text-right">
                          <span className="font-medium">{form.getValues(`milestones.${index}.year`)}</span>
                        </div>
                        <div className="w-3 h-3 rounded-full bg-primary shrink-0" />
                        <div className="flex-1 p-4 rounded-md bg-muted/50">
                          {form.getValues(`milestones.${index}.event`)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
