import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HeaderContent, HeaderLink } from "@shared/schema";

const defaultNavLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();
  
  const { data: headerContent } = useQuery<HeaderContent>({
    queryKey: ["/api/content/header"],
  });
  
  const { data: headerLinks = [] } = useQuery<HeaderLink[]>({
    queryKey: ["/api/content/header-links"],
  });
  
  const logoPath = headerContent?.logoPath || "/logo.png";
  
  const navLinks = headerLinks.length > 0
    ? headerLinks
        .filter(link => link.isActive)
        .sort((a, b) => parseInt(a.order) - parseInt(b.order))
        .map(link => ({ label: link.label, href: link.href }))
    : defaultNavLinks;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank');
    } else {
      setLocation(href);
    }
    setIsMobileMenuOpen(false);
  };

  const isActive = (href: string) => {
    if (href.startsWith('http')) return false;
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  const isHomePage = location === "/";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b shadow-sm"
          : isHomePage 
            ? "bg-transparent" 
            : "bg-background/95 backdrop-blur-md border-b"
      )}
      data-testid="header-navigation"
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between" style={{ minHeight: '80px' }}>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/");
          }}
          className="flex items-center"
          data-testid="link-logo"
        >
          <img 
            src={logoPath} 
            alt="Avighna Infra & Interiors" 
            className="h-32 w-auto object-contain drop-shadow-md"
            style={{ 
              filter: isScrolled || !isHomePage ? 'invert(0)' : 'invert(1) brightness(1.1)'
            }}
          />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={cn(
                "text-base font-medium transition-colors relative py-2",
                isActive(link.href)
                  ? isScrolled || !isHomePage ? "text-primary" : "text-white drop-shadow-md"
                  : isScrolled || !isHomePage 
                    ? "text-foreground/80 hover:text-primary" 
                    : "text-white/90 hover:text-white drop-shadow-sm"
              )}
              data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {link.label}
              {isActive(link.href) && (
                <span className={cn(
                  "absolute bottom-0 left-0 right-0 h-0.5 rounded-full",
                  isScrolled || !isHomePage ? "bg-primary" : "bg-white"
                )} />
              )}
            </a>
          ))}
        </div>


        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "md:hidden",
            !isScrolled && isHomePage && "text-white hover:bg-white/20"
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </nav>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-b shadow-lg">
          <div className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={cn(
                  "block text-base font-medium transition-colors py-2",
                  isActive(link.href)
                    ? "text-primary"
                    : "text-foreground/80 hover:text-primary"
                )}
                data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
