import { useEffect, useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import type { CompanyStats } from "@shared/schema";

function useCountUp(end: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration, start]);

  return count;
}

export function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { data: statsData } = useQuery<CompanyStats>({
    queryKey: ["/api/stats"],
  });

  const stats = [
    { value: parseInt(statsData?.projectsCompleted || "500"), suffix: "+", label: "Projects Completed" },
    { value: parseInt(statsData?.happyClients || "450"), suffix: "+", label: "Happy Clients" },
    { value: parseInt(statsData?.yearsExperience || "15"), suffix: "+", label: "Years Experience" },
    { value: parseInt(statsData?.expertTeamMembers || "50"), suffix: "+", label: "Expert Team Members" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-foreground text-background"
      data-testid="section-stats"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatItem key={stat.label} stat={stat} isVisible={isVisible} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({
  stat,
  isVisible,
  index,
}: {
  stat: { value: number; suffix: string; label: string };
  isVisible: boolean;
  index: number;
}) {
  const count = useCountUp(stat.value, 2000, isVisible);

  return (
    <div className="text-center" data-testid={`stat-${index}`}>
      <div className="text-4xl md:text-5xl font-light mb-2 tabular-nums">
        {count}
        {stat.suffix}
      </div>
      <div className="text-sm uppercase tracking-widest text-background/70">
        {stat.label}
      </div>
    </div>
  );
}
