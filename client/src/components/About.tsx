import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Users, Clock, Shield } from "lucide-react";

import kitchen from "@assets/generated_images/modern_luxury_kitchen_interior.png";
import bedroom from "@assets/generated_images/elegant_luxury_bedroom_interior.png";
import bathroom from "@assets/generated_images/luxury_marble_bathroom_interior.png";
import dining from "@assets/generated_images/modern_minimalist_dining_room.png";

const highlights = [
  { icon: Award, label: "Award Winning Designs" },
  { icon: Users, label: "Expert Team" },
  { icon: Clock, label: "Timely Delivery" },
  { icon: Shield, label: "Quality Assured" },
];

interface AboutProps {
  onContactClick?: () => void;
}

export function About({ onContactClick }: AboutProps) {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    onContactClick?.();
  };

  return (
    <section id="about" className="py-24 md:py-32" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-[3/4] overflow-hidden rounded-md">
                <img
                  src={kitchen}
                  alt="Kitchen design"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-md">
                <img
                  src={bathroom}
                  alt="Bathroom design"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="aspect-square overflow-hidden rounded-md">
                <img
                  src={bedroom}
                  alt="Bedroom design"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-md">
                <img
                  src={dining}
                  alt="Dining design"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              About Us
            </p>
            <h2
              className="font-serif text-4xl font-light tracking-tight mb-6"
              data-testid="text-about-title"
            >
              Crafting Exceptional Spaces Since 2009
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                Avighna Infra & Interiors has been at the forefront of transforming
                living and working spaces for over 15 years. Our passion lies in
                creating environments that are not just visually stunning but also
                highly functional and tailored to our clients' unique lifestyles.
              </p>
              <p>
                We believe every space tells a story. Our team of skilled designers,
                architects, and craftsmen work collaboratively to bring your vision
                to life, ensuring every detail reflects your personality and meets
                the highest standards of quality.
              </p>
              <p>
                From initial concept to final execution, we maintain transparent
                communication and unwavering commitment to timelines. Our in-house
                manufacturing capabilities allow us to deliver bespoke solutions
                with uncompromising quality.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            <Button size="lg" onClick={scrollToContact} data-testid="button-about-contact">
              Get In Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
