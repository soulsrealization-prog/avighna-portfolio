import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/luxury_modern_living_room_interior.png";

interface HeroProps {
  onViewProjects?: () => void;
  onGetConsultation?: () => void;
}

export function Hero({ onViewProjects, onGetConsultation }: HeroProps) {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury interior design"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-white/80 mb-4" data-testid="text-tagline">
            Avighna Infra & Interiors
          </p>
          <h1
            className="font-serif text-5xl md:text-7xl font-light tracking-tight text-white mb-6"
            data-testid="text-hero-headline"
          >
            Transforming Spaces with Function & Elegance
          </h1>
          <p className="text-lg font-light text-white/90 leading-relaxed mb-8 max-w-xl" data-testid="text-hero-description">
            We craft exceptional interiors that blend timeless design with modern functionality. 
            From concept to completion, we bring your vision to life.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={() => {
                onViewProjects?.();
                scrollToSection("#projects");
              }}
              className="bg-white text-black hover:bg-white/90 border-white"
              data-testid="button-view-projects"
            >
              View Our Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                onGetConsultation?.();
                scrollToSection("#contact");
              }}
              className="border-white/50 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20"
              data-testid="button-get-consultation"
            >
              Get Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
