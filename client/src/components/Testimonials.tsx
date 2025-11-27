import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    id: 1,
    name: "Rajesh & Priya Sharma",
    project: "3BHK Apartment, Hyderabad",
    text: "Working with Avighna was an absolute pleasure. They transformed our apartment into a dream home. The attention to detail and the quality of craftsmanship exceeded our expectations. The team was professional, met all deadlines, and stayed within our budget.",
    initials: "RS",
  },
  {
    id: 2,
    name: "Dr. Ananya Reddy",
    project: "Villa Interior, Bangalore",
    text: "From the initial consultation to the final handover, the entire experience was seamless. The designers truly understood our vision and brought it to life beautifully. Our villa now feels like a luxury resort. Highly recommend their services!",
    initials: "AR",
  },
  {
    id: 3,
    name: "Vikram Menon",
    project: "Office Space, Mumbai",
    text: "We needed a modern, functional office space that would inspire creativity. Avighna delivered beyond our expectations. The space now reflects our brand perfectly and our employees love coming to work. The project was completed on time despite challenging requirements.",
    initials: "VM",
  },
  {
    id: 4,
    name: "Sunita & Arun Patel",
    project: "Kitchen Renovation, Pune",
    text: "Our outdated kitchen is now a stunning modular kitchen with smart storage solutions. The team was very patient with our multiple revisions and suggestions. The final result is both beautiful and highly functional. Worth every rupee spent!",
    initials: "SP",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-muted/30"
      data-testid="section-testimonials"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            Client Stories
          </p>
          <h2 className="font-serif text-4xl font-light tracking-tight" data-testid="text-testimonials-title">
            What Our Clients Say
          </h2>
        </div>

        <Card className="relative" data-testid="card-testimonial">
          <CardContent className="p-8 md:p-12">
            <Quote className="h-12 w-12 text-primary/20 mb-6" />

            <blockquote className="text-xl md:text-2xl font-light leading-relaxed mb-8 text-foreground/90">
              "{currentTestimonial.text}"
            </blockquote>

            <div className="flex items-center gap-4">
              <Avatar className="h-14 w-14">
                <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                  {currentTestimonial.initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium text-lg">
                  {currentTestimonial.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {currentTestimonial.project}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-center gap-4 mt-8">
          <Button
            variant="outline"
            size="icon"
            onClick={goToPrevious}
            data-testid="button-testimonial-prev"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-colors",
                  index === currentIndex
                    ? "bg-primary"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                )}
                data-testid={`button-testimonial-dot-${index}`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={goToNext}
            data-testid="button-testimonial-next"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
