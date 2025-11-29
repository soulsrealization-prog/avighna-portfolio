import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearch } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project, RoomSections } from "@shared/schema";
import { getRoomSections } from "@shared/schema";

const roomNames: Record<string, string> = {
  living: "Living Room",
  kitchen: "Kitchen",
  bedroom: "Bedroom",
  bathroom: "Bathroom",
  dining: "Dining Room",
  foyer: "Entrance",
};

export default function RoomGalleryPage() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const room = params.get("room") || "living";
  const [, setLocation] = useLocation();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [room]);

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects?category=interior"],
  });

  // Collect all images for the selected room from all interior projects
  const allImages = projects.flatMap((project) => {
    const roomSections = getRoomSections(project.roomSections);
    const roomImages = roomSections[room as keyof RoomSections] || [];
    return roomImages.map((image) => ({
      image,
      projectTitle: project.title,
    }));
  });

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-32 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center py-16 text-muted-foreground">
              Loading gallery...
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (allImages.length === 0) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-32 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <Button
              variant="ghost"
              onClick={() => setLocation("/")}
              className="mb-8"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back Home
            </Button>
            <div className="text-center py-16">
              <h2 className="text-2xl font-serif mb-4">No Images Found</h2>
              <p className="text-muted-foreground mb-6">
                No {roomNames[room] || "room"} projects available yet.
              </p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const goToPrevious = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(
        selectedImageIndex === 0 ? allImages.length - 1 : selectedImageIndex - 1
      );
    }
  };

  const goToNext = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(
        selectedImageIndex === allImages.length - 1 ? 0 : selectedImageIndex + 1
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <section className="pt-32 pb-24 md:pb-32 flex-1">
        <div className="max-w-7xl mx-auto px-6">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="mb-8"
            data-testid="button-back-home"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back Home
          </Button>

          <div className="mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-light tracking-tight mb-2">
              {roomNames[room] || "Room"} Gallery
            </h1>
            <p className="text-lg text-muted-foreground">
              {allImages.length} image{allImages.length !== 1 ? "s" : ""} from {projects.length} project{projects.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Image Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {allImages.map((item, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className="aspect-square rounded-lg overflow-hidden bg-muted hover:shadow-lg transition-shadow cursor-pointer group hover-elevate"
                data-testid={`gallery-image-${index}`}
              >
                <img
                  src={item.image}
                  alt={`${item.projectTitle} - Image`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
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
              aria-label="Close"
            >
              <X className="h-6 w-6 text-white" />
            </button>

            {/* Main Image */}
            {selectedImageIndex !== null && (
              <>
                <div className="w-full flex items-center justify-center px-4 py-8">
                  <img
                    src={allImages[selectedImageIndex].image}
                    alt={`Gallery image ${selectedImageIndex + 1}`}
                    className="max-w-full max-h-[70vh] object-contain"
                    data-testid="image-lightbox-main"
                  />
                </div>

                {/* Navigation Controls */}
                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-4 bg-gradient-to-t from-black/50 to-transparent">
                  <button
                    onClick={goToPrevious}
                    className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
                    data-testid="button-prev-image"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="h-6 w-6 text-white" />
                  </button>

                  <div className="text-white text-sm font-medium">
                    {selectedImageIndex + 1} / {allImages.length}
                  </div>

                  <button
                    onClick={goToNext}
                    className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
                    data-testid="button-next-image"
                    aria-label="Next"
                  >
                    <ChevronRight className="h-6 w-6 text-white" />
                  </button>
                </div>

                {/* Thumbnail Strip */}
                <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/50 to-transparent flex gap-2 overflow-x-auto">
                  {allImages.map((item, index) => (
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
                        src={item.image}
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
