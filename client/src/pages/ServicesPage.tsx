import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Home, Hammer, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";
import * as Icons from "lucide-react";
import type { Service } from "@shared/schema";

import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";
import office from "@assets/generated_images/modern_commercial_office_interior.png";

const defaultServices = {
  interior: {
    title: "Interior Design",
    icon: Home,
    image: livingRoom,
    description: "Transform your living and working spaces with our expert interior design services. We create beautiful, functional environments that reflect your unique style.",
    features: [
      "Residential Interior Design",
      "Living Room & Bedroom Design",
      "Kitchen & Bathroom Design",
      "Custom Furniture Design",
      "Color Consultation",
      "Space Planning & Layout",
      "Material & Finish Selection",
      "Lighting Design",
    ],
  },
  construction: {
    title: "Construction",
    icon: Hammer,
    image: office,
    description: "From new builds to renovations, our construction team delivers quality craftsmanship with attention to detail. We handle projects of all sizes with professionalism.",
    features: [
      "Commercial Construction",
      "Residential Construction",
      "Renovation & Remodeling",
      "Structural Modifications",
      "Project Management",
      "Turnkey Solutions",
      "Civil Works",
      "Quality Assurance",
    ],
  },
};

export default function ServicesPage() {
  const [, setLocation] = useLocation();
  const { data: apiServices = [] } = useQuery<Service[]>({
    queryKey: ["/api/content/services"],
  });

  const iconMap: Record<string, any> = {
    Home: Icons.Home,
    Hammer: Icons.Hammer,
    Paintbrush: Icons.Home, // Map old name to Home
    Building2: Icons.Hammer, // Map old name to Hammer
  };

  // Use API services if available, fallback to defaults
  const displayServices = apiServices.length > 0 
    ? apiServices.map((service) => ({
        title: service.title,
        icon: iconMap[service.icon] || Home,
        image: service.image || (service.title.toLowerCase().includes("interior") ? livingRoom : office),
        description: service.description,
        category: service.title.toLowerCase().includes("interior") ? "interior" : "construction",
        features: service.features ? service.features.split('\n').filter((f: string) => f.trim()) : [],
      }))
    : Object.entries(defaultServices).map(([key, service]) => ({
        ...service,
        category: key,
      }));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-24 md:pb-32" data-testid="section-services-page">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              What We Offer
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-light tracking-tight mb-6">
              Interior Design & Construction Services in Bandlaguda, Hyderabad
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Expert interior design and construction services in Bandlaguda, Hyderabad. We specialize in home renovation, commercial construction, modular kitchens, residential interiors, and building projects. Serving Bandlaguda, Hyderabad, and surrounding areas.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {displayServices.map((service, index) => (
              <Card key={index} id={`${service.category}-design`} className="overflow-hidden group" data-testid={`card-service-${service.category}`}>
                <div className="aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-3xl font-serif font-light">{service.title}</h2>
                  </div>
                  <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    {service.features && service.features.length > 0 && service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    onClick={() => setLocation(`/projects?category=${service.category}`)}
                    data-testid={`button-view-${service.category}-projects`}
                  >
                    View {service.title} Projects
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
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
