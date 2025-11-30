import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import ProjectsPage from "@/pages/ProjectsPage";
import ProjectDetailPage from "@/pages/ProjectDetailPage";
import RoomGalleryPage from "@/pages/RoomGalleryPage";
import ContactPage from "@/pages/ContactPage";
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminProjects from "@/pages/admin/AdminProjects";
import AdminProjectForm from "@/pages/admin/AdminProjectForm";
import AdminStats from "@/pages/admin/AdminStats";
import AdminSettings from "@/pages/admin/AdminSettings";
import AdminHeroPage from "@/pages/admin/AdminHeroPage";
import AdminAboutPage from "@/pages/admin/AdminAboutPage";
import AdminServicesPage from "@/pages/admin/AdminServicesPage";
import AdminTestimonialsPage from "@/pages/admin/AdminTestimonialsPage";
import AdminContactPage from "@/pages/admin/AdminContactPage";
import AdminFooterPage from "@/pages/admin/AdminFooterPage";
import AdminAboutMilestonesPage from "@/pages/admin/AdminAboutMilestonesPage";
import AdminAboutValuesPage from "@/pages/admin/AdminAboutValuesPage";
import AdminHeaderPage from "@/pages/admin/AdminHeaderPage";
import AdminHomePage from "@/pages/admin/AdminHomePage";
import AdminHowItWorksPage from "@/pages/admin/AdminHowItWorksPage";
import AdminSocialLinksPage from "@/pages/admin/AdminSocialLinksPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={AboutPage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/projects/:id" component={ProjectDetailPage} />
      <Route path="/room-gallery" component={RoomGalleryPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/projects" component={AdminProjects} />
      <Route path="/admin/projects/new" component={AdminProjectForm} />
      <Route path="/admin/projects/:id" component={AdminProjectForm} />
      <Route path="/admin/homepage" component={AdminHomePage} />
      <Route path="/admin/hero" component={AdminHeroPage} />
      <Route path="/admin/about" component={AdminAboutPage} />
      <Route path="/admin/milestones" component={AdminAboutMilestonesPage} />
      <Route path="/admin/values" component={AdminAboutValuesPage} />
      <Route path="/admin/services" component={AdminServicesPage} />
      <Route path="/admin/testimonials" component={AdminTestimonialsPage} />
      <Route path="/admin/contact" component={AdminContactPage} />
      <Route path="/admin/footer" component={AdminFooterPage} />
      <Route path="/admin/header" component={AdminHeaderPage} />
      <Route path="/admin/how-it-works" component={AdminHowItWorksPage} />
      <Route path="/admin/social-links" component={AdminSocialLinksPage} />
      <Route path="/admin/statistics" component={AdminStats} />
      <Route path="/admin/settings" component={AdminSettings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="avighna-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
