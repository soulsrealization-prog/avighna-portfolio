import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";
import type { Project } from "@shared/schema";

import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";
import kitchen from "@assets/generated_images/modern_luxury_kitchen_interior.png";
import bedroom from "@assets/generated_images/elegant_luxury_bedroom_interior.png";
import bathroom from "@assets/generated_images/luxury_marble_bathroom_interior.png";
import dining from "@assets/generated_images/modern_minimalist_dining_room.png";
import foyer from "@assets/generated_images/luxury_home_entrance_foyer.png";

const placeholderImages = [livingRoom, kitchen, bedroom, bathroom, dining, foyer];

const roomConfig = [
  { id: "living", name: "Living Room", image: livingRoom },
  { id: "kitchen", name: "Kitchen", image: kitchen },
  { id: "bedroom", name: "Bedroom", image: bedroom },
  { id: "bathroom", name: "Bathroom", image: bathroom },
  { id: "dining", name: "Dining Room", image: dining },
  { id: "foyer", name: "Entrance", image: foyer },
];

interface ProjectsByRoomProps {
  projects: Project[];
}

export function ProjectsByRoom({ projects }: ProjectsByRoomProps) {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  // Group projects by room
  const projectsByRoom = roomConfig.map((room) => ({
    ...room,
    projects: projects.filter((p) => p.room === room.id),
  })).filter((room) => room.projects.length > 0);

  if (projectsByRoom.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32" data-testid="section-projects-by-room">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {projectsByRoom.map((room) => (
          <div key={room.id}>
            {/* Room Heading */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-3xl font-light tracking-tight mb-2">
                  {room.name}
                </h2>
                <p className="text-muted-foreground">
                  {room.projects.length} project{room.projects.length !== 1 ? "s" : ""}
                </p>
              </div>
              <button
                onClick={() => setLocation(`/projects?room=${room.id}`)}
                className="text-sm font-medium text-primary hover:underline flex items-center gap-2"
                data-testid={`button-view-room-${room.id}`}
              >
                View All
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {room.projects.slice(0, 3).map((project, index) => {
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
                    data-testid={`card-project-room-${project.id}`}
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
                          {project.location}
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
                      <h3 className="text-lg font-medium">{project.title}</h3>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
