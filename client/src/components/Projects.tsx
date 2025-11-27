import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";
import kitchen from "@assets/generated_images/modern_luxury_kitchen_interior.png";
import bedroom from "@assets/generated_images/elegant_luxury_bedroom_interior.png";
import office from "@assets/generated_images/modern_commercial_office_interior.png";
import bathroom from "@assets/generated_images/luxury_marble_bathroom_interior.png";
import restaurant from "@assets/generated_images/upscale_restaurant_interior_design.png";
import foyer from "@assets/generated_images/luxury_home_entrance_foyer.png";
import dining from "@assets/generated_images/modern_minimalist_dining_room.png";

const categories = [
  { id: "all", label: "All Projects" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "hospitality", label: "Hospitality" },
];

const projects = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    category: "residential",
    location: "Hyderabad",
    image: livingRoom,
    description: "Complete interior transformation of a 4BHK villa",
  },
  {
    id: 2,
    title: "Contemporary Kitchen",
    category: "residential",
    location: "Bangalore",
    image: kitchen,
    description: "Modular kitchen with premium finishes",
  },
  {
    id: 3,
    title: "Master Suite Retreat",
    category: "residential",
    location: "Mumbai",
    image: bedroom,
    description: "Luxurious bedroom with custom furniture",
  },
  {
    id: 4,
    title: "Tech Startup Office",
    category: "commercial",
    location: "Pune",
    image: office,
    description: "Modern workspace for 200+ employees",
  },
  {
    id: 5,
    title: "Spa Bathroom",
    category: "residential",
    location: "Delhi",
    image: bathroom,
    description: "Marble-clad bathroom with luxury fixtures",
  },
  {
    id: 6,
    title: "Fine Dining Restaurant",
    category: "hospitality",
    location: "Goa",
    image: restaurant,
    description: "Upscale restaurant interior design",
  },
  {
    id: 7,
    title: "Grand Entrance Foyer",
    category: "residential",
    location: "Chennai",
    image: foyer,
    description: "Statement entryway with designer chandelier",
  },
  {
    id: 8,
    title: "Minimalist Dining",
    category: "residential",
    location: "Kolkata",
    image: dining,
    description: "Contemporary dining space design",
  },
];

interface ProjectsProps {
  onProjectClick?: (project: typeof projects[0]) => void;
}

export function Projects({ onProjectClick }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 md:py-32" data-testid="section-projects">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            Our Portfolio
          </p>
          <h2 className="font-serif text-4xl font-light tracking-tight mb-4" data-testid="text-projects-title">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of stunning interior transformations
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className="rounded-full"
              data-testid={`button-category-${category.id}`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden cursor-pointer border-0"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => onProjectClick?.(project)}
              data-testid={`card-project-${project.id}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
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
                    {project.category} • {project.location}
                  </p>
                  <h3 className="text-xl font-medium text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/80 mb-3">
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
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" data-testid="button-view-all-projects">
            View All Projects
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
