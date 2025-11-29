import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLocation } from "wouter";
import heroImage from "@assets/generated_images/luxury_modern_interior_design_showcase.png";
import type { HeroContent } from "@shared/schema";

export function Hero() {
  const [, setLocation] = useLocation();
  
  const { data: heroContent, isLoading } = useQuery<HeroContent>({
    queryKey: ["/api/content/hero"],
  });

  // Only show content after data is loaded to prevent image flashing
  if (!heroContent && isLoading) {
    return (
      <section
        id="home"
        className="relative h-screen flex items-center"
        data-testid="section-hero"
      >
        <div className="absolute inset-0 z-0 bg-gray-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20">
          <div className="max-w-2xl">
            <div className="h-6 w-32 bg-gray-700 rounded mb-4 animate-pulse" />
            <div className="h-16 w-3/4 bg-gray-700 rounded mb-6 animate-pulse" />
            <div className="h-6 w-full bg-gray-700 rounded mb-2 animate-pulse" />
            <div className="h-6 w-2/3 bg-gray-700 rounded mb-8 animate-pulse" />
            <div className="h-12 w-40 bg-gray-700 rounded animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  const backgroundImage = heroContent?.backgroundImage || heroImage;
  // Add cache busting for dynamically loaded images
  const imageSrc = backgroundImage?.startsWith('http') 
    ? backgroundImage 
    : `${backgroundImage}?v=${heroContent?.updatedAt}`;
  const title = heroContent?.title || "Transforming Spaces with Function & Elegance";
  const subtitle = heroContent?.subtitle || "We craft exceptional interiors that blend timeless design with modern functionality. From concept to completion, we bring your vision to life.";
  const ctaText = heroContent?.ctaText || "View Our Projects";

  return (
    <section
      id="home"
      className="relative h-screen flex items-center"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={imageSrc}
          alt="Luxury interior design"
          className="w-full h-full object-cover"
          key={imageSrc}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-white/80 mb-4" data-testid="text-tagline">
            Avighna Infra & Interiors
          </p>
          <h1
            className="font-serif text-5xl md:text-7xl font-light tracking-tight text-white mb-6"
            data-testid="text-hero-headline"
          >
            {title}
          </h1>
          <p className="text-lg font-light text-white/90 leading-relaxed mb-8 max-w-xl" data-testid="text-hero-description">
            {subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={() => setLocation("/projects")}
              className="bg-white text-black hover:bg-white/90 border-white"
              data-testid="button-view-projects"
            >
              {ctaText}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
