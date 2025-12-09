import { Button } from "@/components/ui/button";
import { ArrowRight, Award, LucideIcon } from "lucide-react";
import { useLocation } from "wouter";
import { defaultAbout } from "@/lib/defaultAbout";

const iconMap: Record<string, LucideIcon> = {
  Award,
  Users: Award,
  Clock: Award,
  Shield: Award,
};

interface AboutProps {
  onContactClick?: () => void;
}

export function About({ onContactClick }: AboutProps) {
  const [, setLocation] = useLocation();

  const handleContactClick = () => {
    setLocation("/contact");
    onContactClick?.();
  };

  const handleLearnMore = () => {
    setLocation("/about");
  };

  const displayHighlights = defaultAbout.highlights;
  const displayImages = defaultAbout.images;

  return (
    <section id="about" className="py-24 md:py-32" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-[3/4] overflow-hidden rounded-md">
                <img
                  src={displayImages[0].image}
                  alt={displayImages[0].alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-md">
                <img
                  src={displayImages[1].image}
                  alt={displayImages[1].alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="aspect-square overflow-hidden rounded-md">
                <img
                  src={displayImages[2].image}
                  alt={displayImages[2].alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-md">
                <img
                  src={displayImages[3].image}
                  alt={displayImages[3].alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              {defaultAbout.story.subtitle}
            </p>
            <h2
              className="font-serif text-4xl font-light tracking-tight mb-6"
              data-testid="text-about-title"
            >
              {defaultAbout.story.headline}
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              {defaultAbout.story.paragraphs.map((paragraph: string, idx: number) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {displayHighlights.length > 0 && (
              <div className="grid grid-cols-2 gap-4 mb-8">
                {displayHighlights.map((item, idx) => {
                  const Icon = iconMap[item.icon] || Award;
                  return (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{item.title}</span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex gap-4">
              <Button size="lg" variant="outline" onClick={handleLearnMore} data-testid="button-about-learn-more">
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
