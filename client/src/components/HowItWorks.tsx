import { useQuery } from "@tanstack/react-query";
import { MessageSquare, PenTool, Hammer, Home, Loader2, type LucideIcon } from "lucide-react";
import type { HowItWorksStep, HomepageSections } from "@shared/schema";

const iconMap: Record<string, LucideIcon> = {
  MessageSquare,
  PenTool,
  Hammer,
  Home,
};

const defaultSteps = [
  {
    stepNumber: "1",
    icon: "MessageSquare",
    title: "Consultation",
    description:
      "Share your vision with us. We'll discuss your requirements, preferences, style, and budget to understand your dream space.",
    order: "0",
  },
  {
    stepNumber: "2",
    icon: "PenTool",
    title: "Design & Planning",
    description:
      "Our designers create detailed 3D visualizations and floor plans. Review, refine, and approve the design before we proceed.",
    order: "1",
  },
  {
    stepNumber: "3",
    icon: "Hammer",
    title: "Execution",
    description:
      "Our skilled craftsmen bring the design to life with precision. Regular updates keep you informed throughout the process.",
    order: "2",
  },
  {
    stepNumber: "4",
    icon: "Home",
    title: "Handover",
    description:
      "Walk into your transformed space. We ensure every detail meets your expectations before the final handover.",
    order: "3",
  },
];

export function HowItWorks() {
  const { data: stepsData, isLoading: stepsLoading } = useQuery<HowItWorksStep[]>({
    queryKey: ["/api/content/how-it-works"],
  });

  const { data: sections } = useQuery<HomepageSections>({
    queryKey: ["/api/content/homepage-sections"],
  });

  const steps = stepsData && stepsData.length > 0 
    ? stepsData.sort((a, b) => parseInt(a.order) - parseInt(b.order)) 
    : defaultSteps;

  return (
    <section className="py-24 md:py-32 bg-muted/30" data-testid="section-how-it-works">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            Our Process
          </p>
          <h2 className="font-serif text-4xl font-light tracking-tight mb-4" data-testid="text-how-it-works-title">
            {sections?.howItWorksTitle || "How It Works"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {sections?.howItWorksDesc || "A simple, transparent process to transform your space"}
          </p>
        </div>

        {stepsLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const IconComponent = iconMap[step.icon || "MessageSquare"] || MessageSquare;
              const stepNum = step.stepNumber.padStart(2, "0");
              return (
                <div
                  key={step.stepNumber}
                  className="relative"
                  data-testid={`step-${index + 1}`}
                >
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px border-t-2 border-dashed border-border" />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-4xl font-light text-muted-foreground/30">
                        {stepNum}
                      </span>
                    </div>
                    <h3 className="text-xl font-medium mb-3">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
