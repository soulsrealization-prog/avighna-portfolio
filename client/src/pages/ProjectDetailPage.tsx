import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Calendar, ArrowRight } from "lucide-react";
import type { Project } from "@shared/schema";

import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.id;
  const [, setLocation] = useLocation();

  const { data: project, isLoading, error } = useQuery<Project>({
    queryKey: ["/api/projects", projectId],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-32 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center py-16 text-muted-foreground">
              Loading project...
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-32 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center py-16">
              <h2 className="text-2xl font-serif mb-4">Project Not Found</h2>
              <p className="text-muted-foreground mb-6">
                The project you're looking for doesn't exist or has been removed.
              </p>
              <Button onClick={() => setLocation("/projects")}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const images = project.images && project.images.length > 0 
    ? project.images 
    : [livingRoom];

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-24 md:pb-32" data-testid="section-project-detail">
        <div className="max-w-7xl mx-auto px-6">
          <Button
            variant="ghost"
            onClick={() => setLocation("/projects")}
            className="mb-8"
            data-testid="button-back-to-projects"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <div className="aspect-[4/3] overflow-hidden rounded-lg mb-4">
                <img
                  src={images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-3 gap-4">
                  {images.slice(1, 4).map((img, index) => (
                    <div
                      key={index}
                      className="aspect-square overflow-hidden rounded-lg"
                    >
                      <img
                        src={img}
                        alt={`${project.title} - Image ${index + 2}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="outline" className="capitalize">
                  {project.category}
                </Badge>
                {project.featured && (
                  <Badge variant="secondary">Featured</Badge>
                )}
              </div>

              <h1 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-4">
                {project.title}
              </h1>

              <div className="flex flex-wrap gap-4 mb-6 text-muted-foreground">
                {project.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{project.location}</span>
                  </div>
                )}
                {project.year && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{project.year}</span>
                  </div>
                )}
              </div>

              <div className="prose prose-neutral dark:prose-invert max-w-none mb-8">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>

              <div className="p-6 rounded-lg bg-muted/50">
                <h3 className="font-medium mb-2">Interested in a similar project?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Contact us to discuss your requirements and get a free consultation.
                </p>
                <Button onClick={() => setLocation("/contact")} data-testid="button-contact-us">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <div className="fixed bottom-6 right-6 z-50">
        <ThemeToggle />
      </div>
    </div>
  );
}
