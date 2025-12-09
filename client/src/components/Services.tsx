import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Home, Hammer, Palette } from "lucide-react";
import { useLocation } from "wouter";
import * as Icons from "lucide-react";
import type { Service } from "@shared/schema";

import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";
import office from "@assets/generated_images/modern_commercial_office_interior.png";

const defaultServices = [
  {
    icon: "Home",
    title: "Interior Design",
    description:
      "Transform your living and working spaces with our expert interior design services. We create beautiful, functional environments that reflect your unique style.",
    category: "interior",
    features: ["Space Planning", "Color Consultation", "Material Selection", "Custom Furniture"],
    image: livingRoom,
  },
  {
    icon: "Hammer",
    title: "Construction",
    description:
      "From new builds to renovations, our construction team delivers quality craftsmanship with attention to detail. We handle projects of all sizes with professionalism.",
    category: "construction",
    features: ["Residential & Commercial", "Renovation & Remodeling", "Project Management", "Quality Assurance"],
    image: office,
  },
];

export function Services() {
  const [, setLocation] = useLocation();
  const { data: apiServices = [] } = useQuery<Service[]>({
    queryKey: ["/api/content/services"],
  });

  const iconMap: Record<string, any> = {
    Home: Icons.Home,
    Hammer: Icons.Hammer,
    Palette: Icons.Palette,
    Paintbrush: Icons.Home, // Map old name to Home
    Building2: Icons.Hammer, // Map old name to Hammer
  };

  const services = apiServices.length > 0 
    ? apiServices.map((service) => ({
        title: service.title,
        description: service.description,
        icon: iconMap[service.icon] || Palette,
        category: service.title === "Interior Design" ? "interior" : "construction",
        features: [],
        image: service.title === "Interior Design" ? livingRoom : office,
      }))
    : defaultServices.map((s) => ({
        ...s,
        icon: iconMap[s.icon] || Palette,
      }));

  return (
    <section id="services" className="py-24 md:py-32 bg-muted/30" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl font-light tracking-tight mb-4" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive interior design and construction services tailored to your unique needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="hover-elevate group overflow-hidden"
              data-testid={`card-service-${index}`}
            >
              {service.image && (
                <div className="aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-medium mb-3" data-testid={`text-service-title-${index}`}>
                  {service.title}
                </h3>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-sm text-muted-foreground flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="outline" 
                  onClick={() => setLocation(`/projects?category=${service.category}`)}
                  data-testid={`button-service-projects-${service.category}`}
                >
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
