import { useQuery } from "@tanstack/react-query";
import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Linkedin, Youtube, Link as LinkIcon, type LucideIcon } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiYoutube, SiWhatsapp, SiX, SiPinterest } from "react-icons/si";
import { Link } from "wouter";
import type { FooterContent, SocialLink, FooterLink } from "@shared/schema";
import type { IconType } from "react-icons";

const defaultFooterLinks = [
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Our Projects", href: "/projects" },
  { label: "Testimonials", href: "/" },
];

const iconMap: Record<string, LucideIcon | IconType> = {
  SiFacebook,
  SiInstagram,
  SiLinkedin,
  SiYoutube,
  SiWhatsapp,
  SiX,
  SiPinterest,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Link: LinkIcon,
};

const defaultSocialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  const { data: footerContent } = useQuery<FooterContent>({
    queryKey: ["/api/content/footer"],
  });

  const { data: socialLinksData } = useQuery<SocialLink[]>({
    queryKey: ["/api/content/social-links"],
  });

  const { data: footerLinksData } = useQuery<FooterLink[]>({
    queryKey: ["/api/content/footer-links"],
  });

  const companyName = footerContent?.companyName || "Avighna Infra & Interiors";
  const companyTagline = footerContent?.companyTagline || "";
  const companyDescription = footerContent?.companyDescription || 
    "Transforming spaces with function and elegance since 2018. We create exceptional interiors that reflect your unique style.";
  const copyrightText = footerContent?.copyrightText || "All rights reserved.";
  
  const activeSocialLinks = socialLinksData?.filter(l => l.isActive)?.sort((a, b) => parseInt(a.order) - parseInt(b.order)) || [];
  const activeFooterLinks = footerLinksData?.filter(l => l.isActive)?.sort((a, b) => parseInt(a.order) - parseInt(b.order)) || [];

  const navigationLinks = activeFooterLinks.length > 0 
    ? activeFooterLinks.map(l => ({ label: l.label, href: l.href }))
    : defaultFooterLinks;

  return (
    <footer className="bg-foreground text-background" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-16">
          <div className="flex-shrink-0 max-w-xs">
            <Link href="/" className="font-serif text-xl font-medium tracking-tight">
              {companyName}{companyTagline && <span className="text-background/70"> {companyTagline}</span>}
            </Link>
            <p className="mt-4 text-background/70 leading-relaxed text-sm">
              {companyDescription}
            </p>
          </div>

          <nav>
            <ul className="flex flex-col gap-3 md:flex-row md:gap-6">
              {navigationLinks.map((link) => {
                const isExternal = link.href.startsWith('http');
                return (
                  <li key={link.label}>
                    {isExternal ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-background/70 hover:text-background transition-colors whitespace-nowrap"
                        data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-background/70 hover:text-background transition-colors whitespace-nowrap"
                        data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

        </div>

        <Separator className="my-12 bg-background/20" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/70">
            © {new Date().getFullYear()} {companyName} {companyTagline}. {copyrightText}
          </p>

          <div className="flex items-center gap-4">
            {activeSocialLinks.length > 0 ? (
              activeSocialLinks.map((social) => {
                const IconComponent = iconMap[social.icon] || LinkIcon;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                    aria-label={social.platform}
                    data-testid={`link-social-${social.platform.toLowerCase()}`}
                  >
                    <IconComponent className="h-4 w-4" />
                  </a>
                );
              })
            ) : (
              defaultSocialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
