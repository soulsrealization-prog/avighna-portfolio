import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";
import AdminLayout from "./AdminLayout";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { CompanyStats } from "@shared/schema";

export default function AdminStats() {
  const { toast } = useToast();

  const { data: stats, isLoading } = useQuery<CompanyStats>({
    queryKey: ["/api/stats"],
  });

  const [formData, setFormData] = useState({
    projectsCompleted: stats?.projectsCompleted || "500",
    happyClients: stats?.happyClients || "450",
    yearsExperience: stats?.yearsExperience || "15",
    expertTeamMembers: stats?.expertTeamMembers || "50",
  });

  // Sync form with loaded stats
  React.useEffect(() => {
    if (stats) {
      setFormData({
        projectsCompleted: stats.projectsCompleted || "500",
        happyClients: stats.happyClients || "450",
        yearsExperience: stats.yearsExperience || "15",
        expertTeamMembers: stats.expertTeamMembers || "50",
      });
    }
  }, [stats]);

  const updateMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest("PUT", "/api/stats", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Stats updated",
        description: "Company statistics have been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update stats. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(formData);
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center p-8">
          <div className="animate-pulse text-muted-foreground">Loading...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Company Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="projectsCompleted">Projects Completed</Label>
                <Input
                  id="projectsCompleted"
                  type="number"
                  value={formData.projectsCompleted}
                  onChange={(e) => handleChange("projectsCompleted", e.target.value)}
                  data-testid="input-projects-completed"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="happyClients">Happy Clients</Label>
                <Input
                  id="happyClients"
                  type="number"
                  value={formData.happyClients}
                  onChange={(e) => handleChange("happyClients", e.target.value)}
                  data-testid="input-happy-clients"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="yearsExperience">Years Experience</Label>
                <Input
                  id="yearsExperience"
                  type="number"
                  value={formData.yearsExperience}
                  onChange={(e) => handleChange("yearsExperience", e.target.value)}
                  data-testid="input-years-experience"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expertTeamMembers">Expert Team Members</Label>
                <Input
                  id="expertTeamMembers"
                  type="number"
                  value={formData.expertTeamMembers}
                  onChange={(e) => handleChange("expertTeamMembers", e.target.value)}
                  data-testid="input-expert-team-members"
                />
              </div>

              <Button
                type="submit"
                disabled={updateMutation.isPending}
                data-testid="button-save-stats"
              >
                <Save className="w-4 h-4 mr-2" />
                {updateMutation.isPending ? "Saving..." : "Save Statistics"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
