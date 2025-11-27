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
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => setLocation("/projects")}
            className="mb-12"
            data-testid="button-back-to-projects"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>

          {/* Project Details Section */}
          <div className="mb-16">
            {/* Badges and Title */}
            <div className="flex items-center gap-3 mb-6">
              <Badge variant="outline" className="capitalize">
                {project.category}
              </Badge>
              {project.featured && (
                <Badge variant="secondary">Featured</Badge>
              )}
            </div>

            <h1 className="font-serif text-4xl md:text-5xl font-light tracking-tight mb-6">
              {project.title}
            </h1>

            {/* Location and Year */}
            <div className="flex flex-wrap gap-6 mb-8 text-muted-foreground">
              {project.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span className="text-base">{project.location}</span>
                </div>
              )}
              {project.year && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span className="text-base">{project.year}</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="prose prose-neutral dark:prose-invert max-w-none mb-8">
              <p className="text-lg leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </div>

            {/* Contact Box */}
            <div className="p-8 rounded-lg bg-muted/50 max-w-2xl">
              <h3 className="font-semibold text-lg mb-2">Interested in a similar project?</h3>
              <p className="text-base text-muted-foreground mb-6">
                Contact us to discuss your requirements and get a free consultation.
              </p>
              <Button onClick={() => setLocation("/contact")} data-testid="button-contact-us">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Images Gallery Section */}
          <div className="mt-20 border-t pt-16">
            <h2 className="font-serif text-3xl mb-10 font-light">Project Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((img, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-lg overflow-hidden bg-muted hover:shadow-lg transition-shadow"
                  data-testid={`image-${index}`}
                >
                  <img
                    src={img}
                    alt={`${project.title} - Image ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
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
