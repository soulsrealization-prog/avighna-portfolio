import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";
import type { Project } from "@shared/schema";

import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";
import kitchen from "@assets/generated_images/modern_luxury_kitchen_interior.png";
import bedroom from "@assets/generated_images/elegant_luxury_bedroom_interior.png";
import office from "@assets/generated_images/modern_commercial_office_interior.png";
import bathroom from "@assets/generated_images/luxury_marble_bathroom_interior.png";
import restaurant from "@assets/generated_images/upscale_restaurant_interior_design.png";
import newShowcase from "@assets/generated_images/luxury_modern_interior_design_showcase.png";
import urbanApt from "@assets/generated_images/urban_industrial_luxury_apartment.png";
import bedroomSuite from "@assets/generated_images/contemporary_elegant_bedroom_suite.png";
import modernKitchen from "@assets/generated_images/modern_luxury_kitchen_design.png";

const placeholderImages = [livingRoom, kitchen, bedroom, office, bathroom, restaurant, newShowcase, urbanApt, bedroomSuite, modernKitchen];

interface FeaturedProjectsProps {
  projects: Project[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  const displayProjects = projects.length > 0 
    ? projects.slice(0, 6) 
    : [];

  if (displayProjects.length === 0) {
    return null;
  }

  return (
    <section id="projects" className="py-24 md:py-32" data-testid="section-featured-projects">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            Our Portfolio
          </p>
          <h2 className="font-serif text-4xl font-light tracking-tight mb-4" data-testid="text-featured-title">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of stunning interior and construction transformations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProjects.map((project, index) => {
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
                data-testid={`card-featured-project-${project.id}`}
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
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-lg font-medium">{project.title}</h3>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => setLocation("/projects")}
            data-testid="button-view-all-projects"
          >
            View All Projects
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
