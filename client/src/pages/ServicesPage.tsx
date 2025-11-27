import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Paintbrush, Building2, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";

import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";
import office from "@assets/generated_images/modern_commercial_office_interior.png";

const services = {
  interior: {
    title: "Interior Design",
    icon: Paintbrush,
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
    icon: Building2,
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
              Our Services
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              From concept to completion, we provide comprehensive interior design
              and construction services tailored to your needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {Object.entries(services).map(([key, service]) => (
              <Card key={key} className="overflow-hidden group" data-testid={`card-service-${key}`}>
                <div className="aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <service.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h2 className="text-2xl font-serif font-light">{service.title}</h2>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    onClick={() => setLocation(`/projects?category=${key}`)}
                    data-testid={`button-view-${key}-projects`}
                  >
                    View {service.title} Projects
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-muted/50">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="font-serif text-3xl font-light mb-4">
                    Not Sure Which Service You Need?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Our experts can help you determine the best approach for your
                    project. Schedule a free consultation to discuss your ideas and
                    get personalized recommendations.
                  </p>
                  <Button onClick={() => setLocation("/contact")} data-testid="button-schedule-consultation">
                    Schedule Free Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-4 rounded-md bg-background">
                    <div className="text-3xl font-bold text-primary mb-1">500+</div>
                    <div className="text-sm text-muted-foreground">Projects Completed</div>
                  </div>
                  <div className="p-4 rounded-md bg-background">
                    <div className="text-3xl font-bold text-primary mb-1">15+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div className="p-4 rounded-md bg-background">
                    <div className="text-3xl font-bold text-primary mb-1">450+</div>
                    <div className="text-sm text-muted-foreground">Happy Clients</div>
                  </div>
                  <div className="p-4 rounded-md bg-background">
                    <div className="text-3xl font-bold text-primary mb-1">50+</div>
                    <div className="text-sm text-muted-foreground">Team Members</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
      <div className="fixed bottom-6 right-6 z-50">
        <ThemeToggle />
      </div>
    </div>
  );
}
