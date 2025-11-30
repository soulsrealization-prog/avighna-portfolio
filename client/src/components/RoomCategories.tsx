import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { RoomCategory, HomepageSections } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";
import kitchen from "@assets/generated_images/modern_luxury_kitchen_interior.png";
import bedroom from "@assets/generated_images/elegant_luxury_bedroom_interior.png";
import bathroom from "@assets/generated_images/luxury_marble_bathroom_interior.png";
import dining from "@assets/generated_images/modern_minimalist_dining_room.png";
import foyer from "@assets/generated_images/luxury_home_entrance_foyer.png";

const defaultImages: Record<string, string> = {
  living: livingRoom,
  kitchen: kitchen,
  bedroom: bedroom,
  bathroom: bathroom,
  dining: dining,
  foyer: foyer,
};

interface RoomData {
  id: string;
  name: string;
  image: string;
  slug: string;
}

interface RoomCategoriesProps {
  onRoomClick?: (room: RoomData) => void;
}

export function RoomCategories({ onRoomClick }: RoomCategoriesProps) {
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  const { data: categories = [], isLoading: categoriesLoading } = useQuery<RoomCategory[]>({
    queryKey: ["/api/content/room-categories"],
  });

  const { data: sections, isLoading: sectionsLoading } = useQuery<HomepageSections>({
    queryKey: ["/api/content/homepage-sections"],
  });

  const isLoading = categoriesLoading || sectionsLoading;
  const activeCategories = categories.filter(c => c.isActive);

  const handleRoomClick = (room: RoomData) => {
    if (onRoomClick) {
      onRoomClick(room);
    } else {
      setLocation(`/room-gallery?room=${room.slug}`);
    }
  };

  const getRoomImage = (category: RoomCategory): string => {
    if (category.image && category.image.trim()) {
      return category.image;
    }
    return defaultImages[category.slug] || livingRoom;
  };

  if (isLoading) {
    return (
      <section className="py-24 md:py-32" data-testid="section-room-categories">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Skeleton className="h-4 w-24 mx-auto mb-4" />
            <Skeleton className="h-10 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="aspect-square rounded-lg" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (activeCategories.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32" data-testid="section-room-categories">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            {sections?.browseRoomSubtitle || "Get Inspired"}
          </p>
          <h2 className="font-serif text-4xl font-light tracking-tight mb-4" data-testid="text-rooms-title">
            {sections?.browseRoomTitle || "Browse By Room"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {sections?.browseRoomDesc || "Explore design ideas for every space in your home"}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {activeCategories.map((category) => {
            const image = getRoomImage(category);
            return (
              <Card
                key={category.id}
                className="group cursor-pointer overflow-hidden border-0 hover-elevate"
                onMouseEnter={() => setHoveredRoom(category.id)}
                onMouseLeave={() => setHoveredRoom(null)}
                onClick={() => handleRoomClick({ id: category.id, name: category.name, image, slug: category.slug })}
                data-testid={`card-room-${category.slug}`}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={image}
                    alt={category.name}
                    className={cn(
                      "w-full h-full object-cover transition-transform duration-500",
                      hoveredRoom === category.id && "scale-110"
                    )}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-medium text-sm md:text-base text-center px-2">
                      {category.name}
                    </span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
