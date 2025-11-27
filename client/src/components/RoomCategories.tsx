import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useLocation } from "wouter";

import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";
import kitchen from "@assets/generated_images/modern_luxury_kitchen_interior.png";
import bedroom from "@assets/generated_images/elegant_luxury_bedroom_interior.png";
import bathroom from "@assets/generated_images/luxury_marble_bathroom_interior.png";
import dining from "@assets/generated_images/modern_minimalist_dining_room.png";
import foyer from "@assets/generated_images/luxury_home_entrance_foyer.png";

const rooms = [
  { id: "living", name: "Living Room", image: livingRoom, category: "interior" },
  { id: "kitchen", name: "Kitchen", image: kitchen, category: "interior" },
  { id: "bedroom", name: "Bedroom", image: bedroom, category: "interior" },
  { id: "bathroom", name: "Bathroom", image: bathroom, category: "interior" },
  { id: "dining", name: "Dining Room", image: dining, category: "interior" },
  { id: "foyer", name: "Entrance", image: foyer, category: "interior" },
];

interface RoomCategoriesProps {
  onRoomClick?: (room: typeof rooms[0]) => void;
}

export function RoomCategories({ onRoomClick }: RoomCategoriesProps) {
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  const handleRoomClick = (room: typeof rooms[0]) => {
    if (onRoomClick) {
      onRoomClick(room);
    } else {
      // Navigate to projects page filtered by category
      setLocation(`/projects?category=${room.category}`);
    }
  };

  return (
    <section className="py-24 md:py-32" data-testid="section-room-categories">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            Get Inspired
          </p>
          <h2 className="font-serif text-4xl font-light tracking-tight mb-4" data-testid="text-rooms-title">
            Browse By Room
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore design ideas for every space in your home
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {rooms.map((room) => (
            <Card
              key={room.id}
              className="group cursor-pointer overflow-hidden border-0 hover-elevate"
              onMouseEnter={() => setHoveredRoom(room.id)}
              onMouseLeave={() => setHoveredRoom(null)}
              onClick={() => handleRoomClick(room)}
              data-testid={`card-room-${room.id}`}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className={cn(
                    "w-full h-full object-cover transition-transform duration-500",
                    hoveredRoom === room.id && "scale-110"
                  )}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-medium text-sm md:text-base text-center px-2">
                    {room.name}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
