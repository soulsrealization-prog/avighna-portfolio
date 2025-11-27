import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setLocation(href);
    setIsMobileMenuOpen(false);
  };

  const isActive = (href: string) => {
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
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/");
          }}
          className={cn(
            "font-serif text-xl font-medium tracking-tight",
            isScrolled || !isHomePage ? "text-foreground" : "text-white drop-shadow-md"
          )}
          data-testid="link-logo"
        >
          Avighna <span className={cn(
            isScrolled || !isHomePage ? "text-primary" : "text-white/90"
          )}>Infra & Interiors</span>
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
                "text-sm font-medium transition-colors relative py-2",
                isActive(link.href)
                  ? isScrolled || !isHomePage ? "text-primary" : "text-white drop-shadow-md"
                  : isScrolled || !isHomePage 
                    ? "text-foreground/80 hover:text-primary" 
                    : "text-white/90 hover:text-white drop-shadow-sm"
              )}
              data-testid={`link-nav-${link.label.toLowerCase()}`}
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

        <div className="hidden md:block">
          <Button
            onClick={() => handleNavClick("/contact")}
            className={cn(
              isScrolled || !isHomePage 
                ? "" 
                : "bg-white text-black hover:bg-white/90"
            )}
            data-testid="button-get-quote"
          >
            Get a Quote
          </Button>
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
                data-testid={`link-mobile-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
            <Button
              className="w-full"
              onClick={() => handleNavClick("/contact")}
              data-testid="button-mobile-get-quote"
            >
              Get a Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
