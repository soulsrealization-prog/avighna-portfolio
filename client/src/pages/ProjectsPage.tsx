import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearch } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@shared/schema";

import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";
import kitchen from "@assets/generated_images/modern_luxury_kitchen_interior.png";
import bedroom from "@assets/generated_images/elegant_luxury_bedroom_interior.png";
import office from "@assets/generated_images/modern_commercial_office_interior.png";
import bathroom from "@assets/generated_images/luxury_marble_bathroom_interior.png";
import restaurant from "@assets/generated_images/upscale_restaurant_interior_design.png";

const placeholderImages = [livingRoom, kitchen, bedroom, office, bathroom, restaurant];

export default function ProjectsPage() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialCategory = params.get("category") || "all";
  const initialRoom = params.get("room");
  
  const [activeFilter, setActiveFilter] = useState(initialCategory);
  const [activeRoom, setActiveRoom] = useState<string | null>(initialRoom);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  // Determine which API query to use
  const apiKey = activeRoom 
    ? ["/api/projects", "room", activeRoom]
    : activeFilter === "all" 
      ? ["/api/projects"]
      : ["/api/projects", "category", activeFilter];

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: apiKey,
  });

  const filteredProjects = activeRoom
    ? projects
    : activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  // Group interior projects by room for display
  const projectsByRoom = activeFilter === "interior" && !activeRoom
    ? [
        { room: "living", name: "Living Room" },
        { room: "kitchen", name: "Kitchen" },
        { room: "bedroom", name: "Bedroom" },
        { room: "bathroom", name: "Bathroom" },
        { room: "dining", name: "Dining Room" },
        { room: "foyer", name: "Entrance" },
      ].map((r) => ({
        ...r,
        projects: filteredProjects.filter((p) => p.room === r.room),
      })).filter((r) => r.projects.length > 0)
    : [];

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "interior", label: "Interior Design" },
    { id: "construction", label: "Construction" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-24 md:pb-32" data-testid="section-projects-page">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              Our Work
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-light tracking-tight mb-6">
              Project Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore our portfolio of interior design and construction projects
            </p>
          </div>

          {activeRoom && (
            <div className="mb-8 flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => {
                  setActiveRoom(null);
                  setActiveFilter("all");
                }}
              >
                ← Back to All Projects
              </Button>
              <p className="text-muted-foreground">
                Showing all {activeRoom} projects
              </p>
            </div>
          )}

          {!activeRoom && (
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {filters.map((filter) => (
                <Button
                  key={filter.id}
                  variant={activeFilter === filter.id ? "default" : "outline"}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setActiveRoom(null);
                  }}
                  data-testid={`button-filter-${filter.id}`}
                >
                  {filter.label}
                </Button>
              ))}
            </div>
          )}

          {isLoading ? (
            <div className="text-center py-12 text-muted-foreground">
              Loading projects...
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-4">
                No projects found in this category yet.
              </p>
              <Button variant="outline" onClick={() => setActiveFilter("all")}>
                View All Projects
              </Button>
            </div>
          ) : projectsByRoom.length > 0 ? (
            // Show interior projects grouped by room
            <div className="space-y-16">
              {projectsByRoom.map((roomGroup) => (
                <div key={roomGroup.room}>
                  <h2 className="font-serif text-3xl font-light tracking-tight mb-8">
                    {roomGroup.name}
                  </h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roomGroup.projects.map((project, index) => {
                      const imageUrl = project.images && project.images.length > 0
                        ? project.images[0]
                        : placeholderImages[index % placeholderImages.length];

                      return (
                        <Card
                          key={project.id}
                          className="group overflow-hidden cursor-pointer border-0 hover-elevate"
                          onMouseEnter={() => setHoveredProject(project.id)}
                          onMouseLeave={() => setHoveredProject(null)}
                          onClick={() => setLocation(`/projects/${project.id}`)}
                          data-testid={`card-project-${project.id}`}
                        >
                          <div className="relative aspect-[4/3] overflow-hidden">
                            <img
                              src={imageUrl}
                              alt={project.title}
                              className={cn(
                                "w-full h-full object-cover transition-transform duration-500",
                                hoveredProject === project.id && "scale-105"
                              )}
                            />
                            <div
                              className={cn(
                                "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 flex flex-col justify-end p-6",
                                hoveredProject === project.id ? "opacity-100" : "opacity-0"
                              )}
                            >
                              <p className="text-xs uppercase tracking-widest text-white/70 mb-1">
                                {project.category} {project.location && `• ${project.location}`}
                              </p>
                              <h3 className="text-xl font-medium text-white mb-2">
                                {project.title}
                              </h3>
                              <p className="text-sm text-white/80 mb-3 line-clamp-2">
                                {project.description}
                              </p>
                              <div className="flex items-center text-white text-sm font-medium">
                                View Project
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </div>
                            </div>
                          </div>
                          <div
                            className={cn(
                              "p-4 transition-opacity duration-300",
                              hoveredProject === project.id ? "opacity-0" : "opacity-100"
                            )}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="capitalize text-xs">
                                {project.category}
                              </Badge>
                              {project.year && (
                                <span className="text-xs text-muted-foreground">{project.year}</span>
                              )}
                            </div>
                            <h3 className="text-lg font-medium">{project.title}</h3>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => {
                const imageUrl = project.images && project.images.length > 0
                  ? project.images[0]
                  : placeholderImages[index % placeholderImages.length];

                return (
                  <Card
                    key={project.id}
                    className="group overflow-hidden cursor-pointer border-0"
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                    onClick={() => setLocation(`/projects/${project.id}`)}
                    data-testid={`card-project-${project.id}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={imageUrl}
                        alt={project.title}
                        className={cn(
                          "w-full h-full object-cover transition-transform duration-500",
                          hoveredProject === project.id && "scale-105"
                        )}
                      />
                      <div
                        className={cn(
                          "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 flex flex-col justify-end p-6",
                          hoveredProject === project.id ? "opacity-100" : "opacity-0"
                        )}
                      >
                        <p className="text-xs uppercase tracking-widest text-white/70 mb-1">
                          {project.category} {project.location && `• ${project.location}`}
                        </p>
                        <h3 className="text-xl font-medium text-white mb-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-white/80 mb-3 line-clamp-2">
                          {project.description}
                        </p>
                        <div className="flex items-center text-white text-sm font-medium">
                          View Project
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </div>
                      </div>
                    </div>
                    <div
                      className={cn(
                        "p-4 transition-opacity duration-300",
                        hoveredProject === project.id ? "opacity-0" : "opacity-100"
                      )}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="capitalize text-xs">
                          {project.category}
                        </Badge>
                        {project.year && (
                          <span className="text-xs text-muted-foreground">{project.year}</span>
                        )}
                      </div>
                      <h3 className="text-lg font-medium">{project.title}</h3>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Footer />
      <div className="fixed bottom-6 right-6 z-50">
        <ThemeToggle />
      </div>
    </div>
  );
}
