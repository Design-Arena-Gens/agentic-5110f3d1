import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { StorySection } from "@/components/StorySection";
import { ProductShowcase } from "@/components/ProductShowcase";
import { IngredientsSection } from "@/components/IngredientsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { JournalSection } from "@/components/JournalSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#f9f9f9]">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(103,58,183,0.08),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(255,215,0,0.09),_transparent_45%)]" />
      </div>

      <Navbar />

      <main className="relative z-10 flex flex-col gap-12 pb-24">
        <HeroSection />
        <AboutSection />
        <StorySection />
        <ProductShowcase />
        <IngredientsSection />
        <ExperienceSection />
        <JournalSection />
      </main>

      <Footer />
    </div>
  );
}
