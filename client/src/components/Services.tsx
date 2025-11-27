import { Card, CardContent } from "@/components/ui/card";
import {
  Pencil,
  LayoutGrid,
  Calendar,
  Hammer,
  RefreshCw,
  Sofa,
} from "lucide-react";

const services = [
  {
    icon: Pencil,
    title: "Interior Design",
    description:
      "Creating beautiful, functional spaces that reflect your personality and lifestyle through thoughtful design solutions.",
    features: ["Space Planning", "Color Consultation", "Material Selection"],
  },
  {
    icon: LayoutGrid,
    title: "Space Planning",
    description:
      "Optimizing your space layout for maximum efficiency, flow, and comfort while maintaining aesthetic appeal.",
    features: ["Floor Plans", "Traffic Flow", "Zoning"],
  },
  {
    icon: Calendar,
    title: "Project Management",
    description:
      "End-to-end project coordination ensuring timely delivery, quality control, and seamless execution.",
    features: ["Timeline Management", "Vendor Coordination", "Quality Assurance"],
  },
  {
    icon: Hammer,
    title: "Turnkey Solutions",
    description:
      "Complete design-to-execution services where we handle everything from concept to final handover.",
    features: ["Design to Delivery", "Single Point Contact", "Hassle-Free"],
  },
  {
    icon: RefreshCw,
    title: "Renovation & Remodeling",
    description:
      "Breathing new life into existing spaces with modern updates while preserving structural integrity.",
    features: ["Modern Updates", "Structural Changes", "Value Addition"],
  },
  {
    icon: Sofa,
    title: "Custom Furniture",
    description:
      "Bespoke furniture pieces designed and crafted to perfectly fit your space and style requirements.",
    features: ["Custom Design", "Premium Materials", "Perfect Fit"],
  },
];

export function Services() {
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="hover-elevate group"
              data-testid={`card-service-${index}`}
            >
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-3" data-testid={`text-service-title-${index}`}>
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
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
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
