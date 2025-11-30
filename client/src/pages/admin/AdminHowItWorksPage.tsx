import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AdminLayout from "./AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Loader2, Plus, Pencil, Trash2, GripVertical } from "lucide-react";
import type { HowItWorksStep } from "@shared/schema";

const stepFormSchema = z.object({
  stepNumber: z.string().min(1, "Step number is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  icon: z.string().optional(),
  order: z.string().min(1, "Order is required"),
});

type StepFormData = z.infer<typeof stepFormSchema>;

export default function AdminHowItWorksPage() {
  const { toast } = useToast();
  const [editingStep, setEditingStep] = useState<HowItWorksStep | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { data: steps, isLoading } = useQuery<HowItWorksStep[]>({
    queryKey: ["/api/content/how-it-works"],
  });

  const form = useForm<StepFormData>({
    resolver: zodResolver(stepFormSchema),
    defaultValues: {
      stepNumber: "1",
      title: "",
      description: "",
      icon: "",
      order: "0",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: StepFormData) => {
      return apiRequest("POST", "/api/content/how-it-works", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content/how-it-works"] });
      toast({ title: "Step created successfully" });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Failed to create step", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<StepFormData> }) => {
      return apiRequest("PUT", `/api/content/how-it-works/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content/how-it-works"] });
      toast({ title: "Step updated successfully" });
      setEditingStep(null);
      setIsDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Failed to update step", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/content/how-it-works/${id}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/content/how-it-works"] });
      toast({ title: "Step deleted successfully" });
    },
    onError: () => {
      toast({ title: "Failed to delete step", variant: "destructive" });
    },
  });

  const handleSubmit = (data: StepFormData) => {
    if (editingStep) {
      updateMutation.mutate({ id: editingStep.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (step: HowItWorksStep) => {
    setEditingStep(step);
    form.reset({
      stepNumber: step.stepNumber,
      title: step.title,
      description: step.description,
      icon: step.icon || "",
      order: step.order,
    });
    setIsDialogOpen(true);
  };

  const handleAddNew = () => {
    setEditingStep(null);
    const nextOrder = steps?.length ? Math.max(...steps.map(s => parseInt(s.order))) + 1 : 0;
    const nextStepNumber = steps?.length ? Math.max(...steps.map(s => parseInt(s.stepNumber))) + 1 : 1;
    form.reset({
      stepNumber: String(nextStepNumber),
      title: "",
      description: "",
      icon: "",
      order: String(nextOrder),
    });
    setIsDialogOpen(true);
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-serif font-semibold">How It Works Steps</h1>
            <p className="text-muted-foreground mt-1">
              Manage the steps displayed in the "How It Works" section
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAddNew} data-testid="button-add-step">
                <Plus className="h-4 w-4 mr-2" />
                Add Step
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingStep ? "Edit Step" : "Add New Step"}
                </DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="stepNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Step Number</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...field}
                              data-testid="input-step-number"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="order"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Display Order</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...field}
                              data-testid="input-step-order"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-step-title" />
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
                          <Textarea
                            rows={3}
                            {...field}
                            data-testid="input-step-description"
                          />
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
                        <FormLabel>Icon Name (optional)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g., MessageSquare, PenTool, Hammer"
                            {...field}
                            data-testid="input-step-icon"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={createMutation.isPending || updateMutation.isPending}
                      data-testid="button-save-step"
                    >
                      {(createMutation.isPending || updateMutation.isPending) && (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      )}
                      {editingStep ? "Update" : "Create"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        {(!steps || steps.length === 0) ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">No steps added yet</p>
              <Button onClick={handleAddNew} variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Step
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {steps.sort((a, b) => parseInt(a.order) - parseInt(b.order)).map((step) => (
              <Card key={step.id} data-testid={`card-step-${step.id}`}>
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 text-primary font-bold shrink-0">
                    {step.stepNumber}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                    <p className="text-muted-foreground mt-1">{step.description}</p>
                    {step.icon && (
                      <p className="text-sm text-muted-foreground mt-2">
                        Icon: {step.icon}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleEdit(step)}
                      data-testid={`button-edit-step-${step.id}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => deleteMutation.mutate(step.id)}
                      disabled={deleteMutation.isPending}
                      data-testid={`button-delete-step-${step.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
