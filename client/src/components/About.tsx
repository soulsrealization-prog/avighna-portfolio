import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Users, Clock, Shield, LucideIcon } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { HomepageAboutHighlight, HomepageAboutImage, AboutContent } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

import kitchen from "@assets/generated_images/modern_luxury_kitchen_interior.png";
import bedroom from "@assets/generated_images/elegant_luxury_bedroom_interior.png";
import bathroom from "@assets/generated_images/luxury_marble_bathroom_interior.png";
import dining from "@assets/generated_images/modern_minimalist_dining_room.png";

const iconMap: Record<string, LucideIcon> = {
  Award,
  Users,
  Clock,
  Shield,
};

const defaultImages = [
  { image: kitchen, alt: "Kitchen design" },
  { image: bathroom, alt: "Bathroom design" },
  { image: bedroom, alt: "Bedroom design" },
  { image: dining, alt: "Dining design" },
];

interface AboutProps {
  onContactClick?: () => void;
}

export function About({ onContactClick }: AboutProps) {
  const [, setLocation] = useLocation();

  // Use the same About content as About page (edited in Admin → About)
  const { data: about, isLoading: aboutLoading } = useQuery<AboutContent>({
    queryKey: ["/api/content/about"],
  });

  const { data: highlights = [], isLoading: highlightsLoading } = useQuery<HomepageAboutHighlight[]>({
    queryKey: ["/api/content/homepage-about-highlights"],
  });

  const { data: images = [], isLoading: imagesLoading } = useQuery<HomepageAboutImage[]>({
    queryKey: ["/api/content/homepage-about-images"],
  });

  const handleContactClick = () => {
    setLocation("/contact");
    onContactClick?.();
  };

  const handleLearnMore = () => {
    setLocation("/about");
  };

  const isLoading = aboutLoading || highlightsLoading || imagesLoading;
  const activeHighlights = highlights.filter(h => h.isActive);
  
  const displayImages = images.length > 0 ? images : defaultImages.map((img, i) => ({
    id: `default-${i}`,
    image: img.image,
    alt: img.alt,
    order: String(i),
    updatedAt: new Date(),
  }));

  if (isLoading) {
    return (
      <section id="about" className="py-24 md:py-32" data-testid="section-about">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <Skeleton className="aspect-[3/4] rounded-md" />
                <Skeleton className="aspect-square rounded-md" />
              </div>
              <div className="space-y-4 pt-8">
                <Skeleton className="aspect-square rounded-md" />
                <Skeleton className="aspect-[3/4] rounded-md" />
              </div>
            </div>
            <div>
              <Skeleton className="h-4 w-24 mb-4" />
              <Skeleton className="h-10 w-full mb-6" />
              <Skeleton className="h-32 w-full mb-8" />
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))}
              </div>
              <Skeleton className="h-12 w-32" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-24 md:py-32" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-[3/4] overflow-hidden rounded-md">
                <img
                  src={displayImages[0]?.image || kitchen}
                  alt={displayImages[0]?.alt || "Interior design"}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-md">
                <img
                  src={displayImages[1]?.image || bathroom}
                  alt={displayImages[1]?.alt || "Interior design"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="aspect-square overflow-hidden rounded-md">
                <img
                  src={displayImages[2]?.image || bedroom}
                  alt={displayImages[2]?.alt || "Interior design"}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-md">
                <img
                  src={displayImages[3]?.image || dining}
                  alt={displayImages[3]?.alt || "Interior design"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              {about?.subtitle || "About Avighna"}
            </p>
            <h2
              className="font-serif text-4xl font-light tracking-tight mb-6"
              data-testid="text-about-title"
            >
              {about?.headline || "Crafting Exceptional Spaces Since 2018"}
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                {about?.paragraph1 || "Avighna Infra & Interiors has been at the forefront of transforming living and working spaces. Our passion lies in creating environments that are not just visually stunning but also highly functional and tailored to our clients' unique lifestyles."}
              </p>
              <p>
                {about?.paragraph2 || "We believe every space tells a story. Our team of skilled designers, architects, and craftsmen work collaboratively to bring your vision to life, ensuring every detail reflects your personality and meets the highest standards of quality."}
              </p>
              <p>
                {about?.paragraph3 || "From initial concept to final execution, we maintain transparent communication and unwavering commitment to timelines. Our in-house manufacturing capabilities allow us to deliver bespoke solutions with uncompromising quality."}
              </p>
            </div>

            {activeHighlights.length > 0 && (
              <div className="grid grid-cols-2 gap-4 mb-8">
                {activeHighlights.map((item) => {
                  const Icon = iconMap[item.icon] || Award;
                  return (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex gap-4">
              <Button size="lg" onClick={handleLearnMore} data-testid="button-about-learn-more">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={handleContactClick} data-testid="button-about-contact">
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
