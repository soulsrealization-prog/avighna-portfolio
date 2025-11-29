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
import { insertAboutValueSchema, type AboutValue } from "@shared/schema";
import { z } from "zod";
import { Trash2 } from "lucide-react";

const valuesFormSchema = z.object({
  values: z.array(insertAboutValueSchema),
});

export default function AdminAboutValuesPage() {
  const { toast } = useToast();

  const { data: values = [], isLoading } = useQuery<AboutValue[]>({
    queryKey: ["/api/content/values"],
  });

  const form = useForm({
    resolver: zodResolver(valuesFormSchema),
    defaultValues: {
      values: values.length > 0 ? values.map(v => ({ title: v.title, description: v.description, icon: v.icon, order: v.order })) : [{ title: "", description: "", icon: "Award", order: "0" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "values",
  });

  useEffect(() => {
    if (values.length > 0) {
      form.reset({
        values: values.map(v => ({ title: v.title, description: v.description, icon: v.icon, order: v.order })),
      });
    }
  }, [values, form]);

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      for (const value of data.values) {
        if (value.id) {
          await apiRequest("PUT", `/api/content/values/${value.id}`, { title: value.title, description: value.description, icon: value.icon, order: value.order });
        } else {
          await apiRequest("POST", "/api/content/values", { title: value.title, description: value.description, icon: value.icon, order: value.order });
        }
      }
    },
    onSuccess: () => { toast({ title: "Success", description: "Values updated" }); queryClient.invalidateQueries({ queryKey: ["/api/content/values"] }); },
    onError: () => { toast({ title: "Error", description: "Failed to update values" }); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/content/values/${id}`, {}),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/content/values"] }); },
  });

  if (isLoading) return <AdminLayout><p className="text-muted-foreground">Loading...</p></AdminLayout>;

  return (
    <AdminLayout>
      <div className="max-w-4xl">
        <h1 className="text-3xl font-serif font-light mb-8">Edit Company Values</h1>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader><CardTitle>Values</CardTitle></CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
                  {fields.map((field, index) => (
                    <div key={field.id} className="p-4 border rounded-md space-y-3">
                      <FormField control={form.control} name={`values.${index}.title`} render={({ field }) => (
                        <FormItem><FormLabel>Title</FormLabel><FormControl><Input placeholder="Excellence" {...field} data-testid={`input-value-title-${index}`} /></FormControl><FormMessage /></FormItem>
                      )} />

                      <FormField control={form.control} name={`values.${index}.description`} render={({ field }) => (
                        <FormItem><FormLabel>Description</FormLabel><FormControl><Input placeholder="Description" {...field} data-testid={`input-value-desc-${index}`} /></FormControl><FormMessage /></FormItem>
                      )} />

                      <FormField control={form.control} name={`values.${index}.icon`} render={({ field }) => (
                        <FormItem><FormLabel>Icon (Award/Users/Clock/Shield)</FormLabel><FormControl><Input placeholder="Award" {...field} data-testid={`input-value-icon-${index}`} /></FormControl><FormMessage /></FormItem>
                      )} />

                      {values[index]?.id && (
                        <Button type="button" variant="destructive" size="sm" onClick={() => { deleteMutation.mutate(values[index].id); remove(index); }} data-testid={`button-delete-value-${index}`}>
                          <Trash2 className="w-4 h-4 mr-2" /> Delete
                        </Button>
                      )}
                    </div>
                  ))}

                  <Button type="button" variant="outline" onClick={() => append({ title: "", description: "", icon: "Award", order: String(fields.length) })} data-testid="button-add-value">
                    Add Value
                  </Button>

                  <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-values">
                    {updateMutation.isPending ? "Saving..." : "Save Changes"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Live Preview</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-light">Our Values</h3>
                <div className="grid grid-cols-2 gap-4">
                  {fields.map((field, index) => (
                    <div key={field.id} className="text-center">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2"></div>
                      <h4 className="font-medium text-sm">{form.getValues(`values.${index}.title`)}</h4>
                      <p className="text-xs text-muted-foreground">{form.getValues(`values.${index}.description`)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
