import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ArrowLeft, MapPin, Calendar, ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project, RoomSections } from "@shared/schema";
import { getRoomSections } from "@shared/schema";

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.id;
  const [, setLocation] = useLocation();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<string>("living");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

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

  const isInteriorProject = project.category === "interior";
  const roomSections = isInteriorProject ? getRoomSections(project.roomSections) : {};
  
  // For interior projects, get images for selected room; for construction, use all images
  const currentImages = isInteriorProject 
    ? (roomSections[selectedRoom as keyof RoomSections] || [])
    : project.images;

  const roomLabels: Record<string, string> = {
    living: "Living Room",
    kitchen: "Kitchen",
    bedroom: "Bedroom",
    bathroom: "Bathroom",
    dining: "Dining Room",
    foyer: "Foyer/Entrance",
  };

  const availableRooms = isInteriorProject 
    ? Object.keys(roomSections).sort() as Array<keyof RoomSections>
    : [];

  const goToPrevious = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(
        selectedImageIndex === 0 ? currentImages.length - 1 : selectedImageIndex - 1
      );
    }
  };

  const goToNext = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(
        selectedImageIndex === currentImages.length - 1 ? 0 : selectedImageIndex + 1
      );
    }
  };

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
            <div className="flex flex-wrap items-center gap-3 mb-6">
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
            {/* Interior Project - Room Tabs */}
            {isInteriorProject ? (
              <div>
                {/* Room Selector Tabs */}
                <div className="flex flex-wrap gap-2 mb-8 border-b pb-4">
                  {availableRooms.map((room) => (
                    <button
                      key={room}
                      onClick={() => {
                        setSelectedRoom(room);
                        setSelectedImageIndex(null);
                      }}
                      className={`px-4 py-2 rounded-md transition-colors font-medium ${
                        selectedRoom === room
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                      data-testid={`button-room-${room}`}
                    >
                      {roomLabels[room] || room}
                    </button>
                  ))}
                </div>

                {/* Room Images Gallery */}
                <h2 className="font-serif text-3xl mb-10 font-light">
                  {roomLabels[selectedRoom] || selectedRoom}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className="aspect-square rounded-lg overflow-hidden bg-muted hover:shadow-lg transition-shadow cursor-pointer hover-elevate"
                      data-testid={`image-${index}`}
                    >
                      <img
                        src={img}
                        alt={`${project.title} - ${roomLabels[selectedRoom]} ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Construction Project - Standard gallery */
              <div>
                <h2 className="font-serif text-3xl mb-10 font-light">Project Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className="aspect-square rounded-lg overflow-hidden bg-muted hover:shadow-lg transition-shadow cursor-pointer hover-elevate"
                      data-testid={`image-${index}`}
                    >
                      <img
                        src={img}
                        alt={`${project.title} - Image ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Image Lightbox Modal */}
      <Dialog open={selectedImageIndex !== null} onOpenChange={(open) => {
        if (!open) setSelectedImageIndex(null);
      }}>
        <DialogContent className="max-w-4xl w-full p-0 bg-black/90 border-0 rounded-lg" data-testid="dialog-image-lightbox">
          <div className="relative flex items-center justify-center w-full h-screen md:h-auto md:min-h-[500px]">
            {/* Close Button */}
            <button
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-4 right-4 z-50 p-2 hover:bg-white/10 rounded-lg transition-colors"
              data-testid="button-close-lightbox"
              aria-label="Close image viewer"
            >
              <X className="h-6 w-6 text-white" />
            </button>

            {/* Main Image */}
            {selectedImageIndex !== null && (
              <>
                <div className="w-full flex items-center justify-center px-4 py-8">
                  <img
                    src={currentImages[selectedImageIndex]}
                    alt={`${project.title} - Image ${selectedImageIndex + 1}`}
                    className="max-w-full max-h-[70vh] object-contain"
                    data-testid="image-lightbox-main"
                  />
                </div>

                {/* Navigation Controls */}
                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-4 bg-gradient-to-t from-black/50 to-transparent">
                  {/* Previous Button */}
                  <button
                    onClick={goToPrevious}
                    className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
                    data-testid="button-prev-image"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-6 w-6 text-white" />
                  </button>

                  {/* Image Counter */}
                  <div className="text-white text-sm font-medium">
                    {selectedImageIndex + 1} / {currentImages.length}
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={goToNext}
                    className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
                    data-testid="button-next-image"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-6 w-6 text-white" />
                  </button>
                </div>

                {/* Thumbnail Strip */}
                <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/50 to-transparent flex gap-2 overflow-x-auto">
                  {currentImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden transition-all ${
                        index === selectedImageIndex
                          ? "ring-2 ring-white opacity-100"
                          : "opacity-60 hover:opacity-80"
                      }`}
                      data-testid={`thumbnail-${index}`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
      <div className="fixed bottom-6 right-6 z-50">
        <ThemeToggle />
      </div>
    </div>
  );
}
