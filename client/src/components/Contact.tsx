import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { ContactInfo as ContactInfoType } from "@shared/schema";

const projectTypes = [
  { value: "residential", label: "Residential Interior" },
  { value: "commercial", label: "Commercial Space" },
  { value: "renovation", label: "Renovation" },
  { value: "modular", label: "Modular Kitchen" },
  { value: "other", label: "Other" },
];

const defaultContactInfo = [
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Vasusri Residency, Padmasri Hills Rd, Hyder Shah Kote, Bandlaguda Jagir, Telangana 500086, India",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 9985558118 / +91 9160141160",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp Us",
    value: "+91 9985558118",
    link: "https://wa.me/919985558118",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@avighnainfrainteriors.com",
    link: "mailto:hello@avighnainfrainteriors.com",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon-Fri: 9 AM - 9 PM | Sun: 9 AM - 2 PM",
  },
];

export function Contact() {
  const { toast } = useToast();
  const { data: apiContactInfo } = useQuery<ContactInfoType>({
    queryKey: ["/api/contact-info"],
  });

  const contactInfo = apiContactInfo 
    ? [
        { icon: MapPin, label: "Visit Us", value: `${apiContactInfo.address}, ${apiContactInfo.city}, ${apiContactInfo.state} ${apiContactInfo.zipCode}, India` },
        { icon: Phone, label: "Call Us", value: "+91 9985558118 / +91 9160141160" },
        { icon: MessageCircle, label: "WhatsApp Us", value: "+91 9985558118", link: "https://wa.me/919985558118" },
        { icon: Mail, label: "Email Us", value: apiContactInfo.email, link: `mailto:${apiContactInfo.email}` },
        { icon: Clock, label: "Working Hours", value: "Mon-Fri: 9 AM - 9 PM | Sun: 9 AM - 2 PM" },
      ]
    : defaultContactInfo;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 md:py-32" data-testid="section-contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            Get In Touch
          </p>
          <h2 className="font-serif text-4xl font-light tracking-tight mb-4" data-testid="text-contact-title">
            Start Your Project
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your space? Let's discuss your project
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card data-testid="card-contact-form">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                      data-testid="input-phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="projectType">Project Type</Label>
                    <Select
                      value={formData.projectType}
                      onValueChange={(value) =>
                        setFormData({ ...formData, projectType: value })
                      }
                    >
                      <SelectTrigger id="projectType" data-testid="select-project-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {projectTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Tell Us About Your Project</Label>
                  <Textarea
                    id="message"
                    placeholder="Describe your project, requirements, and any specific ideas you have in mind..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    data-testid="input-message"
                  />
                </div>

                <Button
                  variant="outline"
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                  data-testid="button-submit-contact"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <div className="space-y-6">
              {contactInfo.map((info: any) => (
                <div key={info.label} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">
                      {info.label}
                    </div>
                    {info.link ? (
                      <a
                        href={info.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground hover:text-primary transition-colors"
                        data-testid={`link-${info.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="font-medium text-foreground">{info.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <Card className="overflow-hidden">
              <iframe
                src="https://www.google.com/maps?q=Avighna+Infra+Interiors+Hyderabad&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Avighna Infra & Interiors Location"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
