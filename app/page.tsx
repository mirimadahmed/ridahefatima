import { AboutSection } from "@/components/sections/AboutSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
    </div>
  );
}
