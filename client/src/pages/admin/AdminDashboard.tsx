import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FolderOpen, Building2, Paintbrush, Plus, Star } from "lucide-react";
import { useLocation } from "wouter";
import AdminLayout from "./AdminLayout";
import type { Project } from "@shared/schema";
import { getRoomSections } from "@shared/schema";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();

  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const interiorProjects = projects.filter((p) => p.category === "interior");
  const constructionProjects = projects.filter((p) => p.category === "construction");
  const featuredProjects = projects.filter((p) => p.featured);

  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      icon: FolderOpen,
      color: "text-blue-500",
    },
    {
      title: "Interior Projects",
      value: interiorProjects.length,
      icon: Paintbrush,
      color: "text-purple-500",
    },
    {
      title: "Construction Projects",
      value: constructionProjects.length,
      icon: Building2,
      color: "text-orange-500",
    },
    {
      title: "Featured Projects",
      value: featuredProjects.length,
      icon: Star,
      color: "text-yellow-500",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-light">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome to your admin panel
            </p>
          </div>
          <Button
            onClick={() => setLocation("/admin/projects/new")}
            data-testid="button-add-project"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Project
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.title} data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle className="text-lg">Recent Projects</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/admin/projects")}
            >
              View All
            </Button>
          </CardHeader>
          <CardContent>
            {projects.length === 0 ? (
              <div className="text-center py-12">
                <FolderOpen className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  No projects yet. Add your first project to get started!
                </p>
                <Button onClick={() => setLocation("/admin/projects/new")}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Project
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {projects.slice(0, 5).map((project) => {
                  // Get image based on project type
                  let thumbnailImage: string | null = null;
                  
                  if (project.category === "interior" && project.roomSections) {
                    const rooms = getRoomSections(project.roomSections);
                    // Get first image from living room, or first available room
                    thumbnailImage = rooms.living?.[0] || 
                                    rooms.kitchen?.[0] || 
                                    rooms.bedroom?.[0] || 
                                    rooms.bathroom?.[0] || 
                                    rooms.dining?.[0] || 
                                    rooms.foyer?.[0] || 
                                    null;
                  } else if (project.category === "construction" && project.images?.length > 0) {
                    thumbnailImage = project.images[0];
                  }
                  
                  return (
                  <div
                    key={project.id}
                    className="flex items-center justify-between p-3 rounded-md bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      {thumbnailImage ? (
                        <div className="w-12 h-12 rounded-md overflow-hidden bg-muted shrink-0">
                          <img
                            src={thumbnailImage}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-md bg-muted flex items-center justify-center shrink-0">
                          <FolderOpen className="h-5 w-5 text-muted-foreground" />
                        </div>
                      )}
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          {project.title}
                          {project.featured && (
                            <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground capitalize">
                          {project.category}
                          {project.location && ` • ${project.location}`}
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setLocation(`/admin/projects/${project.id}`)}
                    >
                      Edit
                    </Button>
                  </div>
                );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-muted/30">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <h3 className="font-medium mb-1">Quick Tip</h3>
                <p className="text-sm text-muted-foreground">
                  Mark your best projects as "Featured" to showcase them on the homepage.
                  Featured projects appear in the gallery section visible to all visitors.
                </p>
              </div>
              <Button variant="outline" onClick={() => setLocation("/admin/projects")}>
                Manage Projects
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
