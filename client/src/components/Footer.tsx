import { useQuery } from "@tanstack/react-query";
import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "wouter";
import type { FooterContent } from "@shared/schema";

const footerLinks = [
  { label: "Services", href: "/services", external: false },
  { label: "About Us", href: "/about", external: false },
  { label: "Our Projects", href: "/projects", external: false },
  { label: "Testimonials", href: "/", external: false },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  const { data: footerContent } = useQuery<FooterContent>({
    queryKey: ["/api/content/footer"],
  });

  const companyDescription = footerContent?.companyDescription || 
    "Transforming spaces with function and elegance since 2018. We create exceptional interiors that reflect your unique style.";
  const copyrightText = footerContent?.copyrightText || "All rights reserved.";

  return (
    <footer className="bg-foreground text-background" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-12">
          <div className="flex-shrink-0 max-w-xs">
            <Link href="/" className="font-serif text-xl font-medium tracking-tight">
              Avighna <span className="text-background/70">Infra & Interiors</span>
            </Link>
            <p className="mt-4 text-background/70 leading-relaxed text-sm">
              {companyDescription}
            </p>
          </div>

          <div className="flex-grow">
            <ul className="flex flex-wrap gap-6 md:gap-8">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors whitespace-nowrap"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <Separator className="my-12 bg-background/20" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/70">
            © {new Date().getFullYear()} Avighna Infra & Interiors. {copyrightText}
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label={social.label}
                data-testid={`link-social-${social.label.toLowerCase()}`}
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
