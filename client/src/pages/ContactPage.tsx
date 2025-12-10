import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import type { ContactInfo as ContactInfoType } from "@shared/schema";

const defaultContactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+91 9985558118", "+91 9160141160"],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    details: ["+91 9985558118"],
    link: "https://wa.me/919985558118",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@avighnainfrainteriors.com"],
    link: "mailto:info@avighnainfrainteriors.com",
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["Vasusri Residency, Padmasri Hills Rd, Hyder Shah Kote, Bandlaguda Jagir, Telangana 500086, India"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon-Fri: 9 AM - 9 PM", "Sun: 9 AM - 2 PM"],
  },
];

export default function ContactPage() {
  const { toast } = useToast();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { data: apiContactInfo } = useQuery<ContactInfoType>({
    queryKey: ["/api/contact-info"],
  });

  const whatsappNumber = apiContactInfo?.whatsapp?.replace(/\D/g, '') || "919985558118";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  
  const contactInfo = apiContactInfo
    ? [
        { icon: Phone, title: "Phone", details: ["+91 9985558118", "+91 9160141160"] },
        { icon: MessageCircle, title: "WhatsApp", details: [apiContactInfo.whatsapp || "+91 9985558118"], link: whatsappLink },
        { icon: Mail, title: "Email", details: [apiContactInfo.email || ""], link: apiContactInfo.email ? `mailto:${apiContactInfo.email}` : undefined },
        { icon: MapPin, title: "Address", details: [`${apiContactInfo.address}, ${apiContactInfo.city}, ${apiContactInfo.state} ${apiContactInfo.zipCode}, India`] },
        { icon: Clock, title: "Business Hours", details: [
          apiContactInfo.businessHoursWeekday || "Mon-Fri: 9 AM - 9 PM", 
          apiContactInfo.businessHoursWeekend || "Sun: 9 AM - 2 PM"
        ] },
      ]
    : defaultContactInfo;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you soon.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-24 md:pb-32 bg-gradient-to-b from-green-50/30 via-transparent to-transparent dark:from-green-950/20 dark:via-transparent dark:to-transparent" data-testid="section-contact-page">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              Get In Touch
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-light tracking-tight mb-6">
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Ready to transform your space? Get in touch with us to discuss your
              project or schedule a consultation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((item: any) => (
              <Card key={item.title} className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-2">{item.title}</h3>
                      {item.details.map((detail: string, index: number) => (
                        item.link && (item.title === "WhatsApp" || item.title === "Email") ? (
                          <a
                            key={index}
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-foreground hover:text-primary transition-colors block"
                          >
                            {detail}
                          </a>
                        ) : (
                          <p key={index} className="text-sm text-foreground">
                            {detail}
                          </p>
                        )
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <h2 className="font-serif text-2xl font-light mb-4">
              Visit Our Office
            </h2>
            <p className="text-muted-foreground mb-6">
              Come see our design studio and discuss your project in person.
            </p>

            <div className="aspect-video rounded-lg overflow-hidden bg-muted">
              <iframe
                src="https://www.google.com/maps?q=Avighna+Infra+Interiors+Hyderabad&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Avighna Infra & Interiors Location"
              />
            </div>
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
