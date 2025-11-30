import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  FolderOpen,
  Settings,
  LogOut,
  Menu,
  X,
  Home,
  FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" },
  { section: "GLOBAL CONTENT" },
  { icon: Settings, label: "Header & Navigation", href: "/admin/header" },
  { icon: Settings, label: "Footer", href: "/admin/footer" },
  { section: "HOMEPAGE ONLY" },
  { icon: FileText, label: "Hero & CTA", href: "/admin/homepage" },
  { icon: FileText, label: "Testimonials", href: "/admin/testimonials" },
  { icon: FileText, label: "How It Works", href: "/admin/how-it-works" },
  { section: "SHARED CONTENT" },
  { icon: FileText, label: "Services", href: "/admin/services" },
  { icon: FolderOpen, label: "Projects", href: "/admin/projects" },
  { section: "ABOUT (SEPARATE CONTENT)" },
  { icon: FileText, label: "About Text & Images", href: "/admin/about" },
  { icon: Settings, label: "Company Values", href: "/admin/values" },
  { icon: Settings, label: "Journey Milestones", href: "/admin/milestones" },
  { section: "CONTACT PAGE" },
  { icon: FileText, label: "Contact Info", href: "/admin/contact" },
  { icon: Settings, label: "Settings", href: "/admin/settings" },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location, setLocation] = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { toast } = useToast();

  const { data: authData, isLoading } = useQuery<{ isAdmin: boolean }>({
    queryKey: ["/api/admin/check"],
  });

  useEffect(() => {
    if (!isLoading && !authData?.isAdmin) {
      setLocation("/admin");
    }
  }, [authData, isLoading, setLocation]);

  const handleLogout = async () => {
    try {
      await apiRequest("POST", "/api/admin/logout", {});
      // Clear token from localStorage
      localStorage.removeItem("adminToken");
      toast({
        title: "Logged out",
        description: "You have been logged out successfully.",
      });
      setLocation("/admin");
    } catch (error) {
      // Clear token even if logout request fails
      localStorage.removeItem("adminToken");
      toast({
        title: "Error",
        description: "Failed to logout. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!authData?.isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 h-16 bg-background border-b flex items-center justify-between px-4">
        <span className="font-serif text-lg font-medium">Admin Panel</span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          data-testid="button-mobile-sidebar"
        >
          {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </header>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-64 bg-sidebar border-r transition-transform duration-300 md:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="h-16 flex items-center px-6 border-b">
            <span className="font-serif text-lg font-medium">
              Avighna <span className="text-muted-foreground">Admin</span>
            </span>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item, idx) => {
              if ("section" in item) {
                return (
                  <div key={idx} className="px-4 py-3 mt-4 mb-2">
                    <p className="text-xs font-semibold uppercase text-muted-foreground">{item.section}</p>
                  </div>
                );
              }
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setLocation(item.href);
                    setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-md transition-colors",
                    location === item.href
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
                  )}
                  data-testid={`link-admin-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="p-4 border-t space-y-2">
            <a
              href="/"
              className="flex items-center gap-3 px-4 py-3 rounded-md text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground transition-colors"
              data-testid="link-view-website"
            >
              <Home className="h-5 w-5" />
              View Website
            </a>
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive"
              onClick={handleLogout}
              data-testid="button-admin-logout"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen pt-16 md:pt-0">
        <div className="p-6 md:p-8">{children}</div>
      </main>
    </div>
  );
}
