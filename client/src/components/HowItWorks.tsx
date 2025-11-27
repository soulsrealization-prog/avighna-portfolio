import { MessageSquare, PenTool, Hammer, Home } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Consultation",
    description:
      "Share your vision with us. We'll discuss your requirements, preferences, style, and budget to understand your dream space.",
  },
  {
    number: "02",
    icon: PenTool,
    title: "Design & Planning",
    description:
      "Our designers create detailed 3D visualizations and floor plans. Review, refine, and approve the design before we proceed.",
  },
  {
    number: "03",
    icon: Hammer,
    title: "Execution",
    description:
      "Our skilled craftsmen bring the design to life with precision. Regular updates keep you informed throughout the process.",
  },
  {
    number: "04",
    icon: Home,
    title: "Handover",
    description:
      "Walk into your transformed space. We ensure every detail meets your expectations before the final handover.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 md:py-32 bg-muted/30" data-testid="section-how-it-works">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            Our Process
          </p>
          <h2 className="font-serif text-4xl font-light tracking-tight mb-4" data-testid="text-how-it-works-title">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A simple, transparent process to transform your space
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative"
              data-testid={`step-${index + 1}`}
            >
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px border-t-2 border-dashed border-border" />
              )}
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <step.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-4xl font-light text-muted-foreground/30">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-medium mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
