import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Services } from "@/components/Services";
import { RoomCategories } from "@/components/RoomCategories";
import { HowItWorks } from "@/components/HowItWorks";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ProjectsByRoom } from "@/components/ProjectsByRoom";
import type { Project } from "@shared/schema";

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ["/api/projects?featured=true"],
  });

  // Get all interior projects for room display
  const { data: interiorProjects = [] } = useQuery<Project[]>({
    queryKey: ["/api/projects?category=interior"],
  });

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Stats />
      <Services />
      <RoomCategories />
      <FeaturedProjects projects={projects} />
      <ProjectsByRoom projects={interiorProjects} />
      <HowItWorks />
      <About />
      <Contact />
      <Footer />
      <div className="fixed bottom-6 right-6 z-50">
        <ThemeToggle />
      </div>
    </div>
  );
}
