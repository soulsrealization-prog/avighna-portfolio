import { useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Users, Clock, Shield, ArrowRight, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";

import kitchen from "@assets/generated_images/modern_luxury_kitchen_interior.png";
import bedroom from "@assets/generated_images/elegant_luxury_bedroom_interior.png";
import bathroom from "@assets/generated_images/luxury_marble_bathroom_interior.png";
import dining from "@assets/generated_images/modern_minimalist_dining_room.png";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in every project, paying attention to even the smallest details.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with our clients to understand and bring their vision to life.",
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "We deliver projects on time without compromising on quality.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Transparent pricing, honest communication, and ethical business practices.",
  },
];

const milestones = [
  { year: "2018", event: "Founded Avighna Infra & Interiors" },
  { year: "2020", event: "Completed 100+ residential projects" },
  { year: "2021", event: "Expanded to commercial interiors & constructions" },
  { year: "2022", event: "Opened new studio office" },
  { year: "2023", event: "Reached 250+ project milestone" },
  { year: "2025", event: "Serving clients across India" },
];

export default function AboutPage() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-24 md:pb-32" data-testid="section-about-page">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              About Us
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-light tracking-tight mb-6">
              Crafting Exceptional Spaces Since 2018
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              At Avighna Infra & Interiors, we believe that every space tells a story.
              Our mission is to help you create yours - one that reflects your unique
              personality, lifestyle, and aspirations.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] overflow-hidden rounded-md">
                  <img src={kitchen} alt="Kitchen design" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square overflow-hidden rounded-md">
                  <img src={bathroom} alt="Bathroom design" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square overflow-hidden rounded-md">
                  <img src={bedroom} alt="Bedroom design" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-[3/4] overflow-hidden rounded-md">
                  <img src={dining} alt="Dining design" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-light tracking-tight mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2018, Avighna Infra & Interiors began with a simple
                  vision: to transform ordinary spaces into extraordinary experiences.
                  What started as a small design studio has grown into one of the
                  most trusted names in interior design and construction.
                </p>
                <p>
                  Over the years, we have had the privilege of working with hundreds
                  of clients, from first-time homeowners to established businesses.
                  Each project has taught us something new and reinforced our
                  commitment to excellence.
                </p>
                <p>
                  Today, our team of skilled designers, architects, and craftsmen
                  continues to push boundaries, blending timeless aesthetics with
                  modern functionality to create spaces that inspire and endure.
                </p>
              </div>
              <div className="mt-8">
                <Button onClick={() => setLocation("/contact")} data-testid="button-about-contact">
                  Work With Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl font-light tracking-tight mb-4">
                Our Values
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="hover-elevate">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-medium mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl font-light tracking-tight mb-4">
                Our Journey
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Key milestones in our growth story
              </p>
            </div>
            <div className="max-w-3xl mx-auto">
              <div className="space-y-4">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className="flex items-center gap-4">
                    <div className="w-16 text-right">
                      <span className="font-medium">{milestone.year}</span>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-primary shrink-0" />
                    <div className="flex-1 p-4 rounded-md bg-muted/50">
                      {milestone.event}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="font-serif text-3xl font-light mb-4">
                Ready to Transform Your Space?
              </h2>
              <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
                Let's discuss your project and bring your vision to life. Our team
                is ready to help you create the space of your dreams.
              </p>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => setLocation("/contact")}
                data-testid="button-cta-contact"
              >
                Get In Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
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
