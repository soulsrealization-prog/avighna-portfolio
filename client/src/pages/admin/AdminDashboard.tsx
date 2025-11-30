import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FolderOpen, 
  Building2, 
  Paintbrush, 
  Plus, 
  Star, 
  Image as ImageIcon,
  Settings,
  FileText,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles
} from "lucide-react";
import { useLocation } from "wouter";
import AdminLayout from "./AdminLayout";
import type { Project } from "@shared/schema";
import { getRoomSections } from "@shared/schema";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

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
      description: "All your portfolio work",
      icon: FolderOpen,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Interior Design",
      value: interiorProjects.length,
      description: "Home & office interiors",
      icon: Paintbrush,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Construction",
      value: constructionProjects.length,
      description: "Building projects",
      icon: Building2,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      title: "Featured",
      value: featuredProjects.length,
      description: "Shown on homepage",
      icon: Star,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
  ];

  const quickActions = [
    {
      title: "Add New Project",
      description: "Showcase your latest work",
      icon: Plus,
      href: "/admin/projects/new",
      primary: true,
    },
    {
      title: "Edit Homepage",
      description: "Update hero & featured content",
      icon: FileText,
      href: "/admin/homepage",
    },
    {
      title: "Manage Services",
      description: "Update your service offerings",
      icon: Settings,
      href: "/admin/services",
    },
    {
      title: "Update About",
      description: "Edit company information",
      icon: ImageIcon,
      href: "/admin/about",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-light flex items-center gap-2">
              {getGreeting()}! <Sparkles className="h-6 w-6 text-yellow-500" />
            </h1>
            <p className="text-muted-foreground mt-1">
              Here's what's happening with your portfolio
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="hover-elevate cursor-pointer" onClick={() => setLocation("/admin/projects")} data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-medium mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Card 
                key={action.title} 
                className={`hover-elevate cursor-pointer ${action.primary ? 'border-primary/50 bg-primary/5' : ''}`}
                onClick={() => setLocation(action.href)}
                data-testid={`card-action-${action.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-md ${action.primary ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                      <action.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{action.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{action.description}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Projects */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg">Recent Projects</CardTitle>
              <CardDescription>Your latest portfolio additions</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLocation("/admin/projects")}
              data-testid="button-view-all-projects"
            >
              View All
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            {projects.length === 0 ? (
              <div className="text-center py-12 px-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <FolderOpen className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-medium mb-2">No projects yet</h3>
                <p className="text-sm text-muted-foreground mb-4 max-w-sm mx-auto">
                  Start building your portfolio by adding your first project. 
                  You can add photos, descriptions, and mark your best work as featured.
                </p>
                <Button onClick={() => setLocation("/admin/projects/new")} data-testid="button-add-first-project">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Project
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {projects.slice(0, 5).map((project) => {
                  let thumbnailImage: string | null = null;
                  
                  if (project.category === "interior" && project.roomSections) {
                    const rooms = getRoomSections(project.roomSections);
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
                      className="flex items-center justify-between p-3 rounded-lg border bg-card hover-elevate cursor-pointer"
                      onClick={() => setLocation(`/admin/projects/${project.id}`)}
                      data-testid={`card-project-${project.id}`}
                    >
                      <div className="flex items-center gap-3">
                        {thumbnailImage ? (
                          <div className="w-14 h-14 rounded-md overflow-hidden bg-muted shrink-0">
                            <img
                              src={thumbnailImage}
                              alt={project.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-14 h-14 rounded-md bg-muted flex items-center justify-center shrink-0">
                            <ImageIcon className="h-6 w-6 text-muted-foreground" />
                          </div>
                        )}
                        <div>
                          <div className="font-medium flex items-center gap-2">
                            {project.title}
                            {project.featured && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-yellow-500/10 text-yellow-600">
                                <Star className="h-3 w-3 fill-current" />
                                Featured
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground flex items-center gap-2 mt-0.5">
                            <span className="capitalize">{project.category}</span>
                            {project.location && (
                              <>
                                <span className="text-muted-foreground/50">•</span>
                                <span>{project.location}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLocation(`/admin/projects/${project.id}`);
                        }}
                        data-testid={`button-edit-project-${project.id}`}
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

        {/* Tips Section */}
        <div className="grid sm:grid-cols-2 gap-4">
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="p-2 rounded-full bg-primary/20 h-fit">
                  <Star className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Feature Your Best Work</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Projects marked as "Featured" appear on your homepage and attract more visitors.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setLocation("/admin/projects")} data-testid="button-manage-featured">
                    Manage Featured Projects
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/5 to-green-500/10 border-green-500/20">
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="p-2 rounded-full bg-green-500/20 h-fit">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Keep Content Fresh</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Regularly update your services and about section to keep visitors engaged.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setLocation("/admin/services")} data-testid="button-update-content">
                    Update Services
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
