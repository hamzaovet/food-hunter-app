import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PhilosophySection from "@/components/PhilosophySection";
import ReviewsSection from "@/components/ReviewsSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between overflow-x-hidden pt-0 scroll-smooth">
      <HeroSection />
      <AboutSection />
      <PhilosophySection />
      <ReviewsSection />
      <FooterSection />
    </main>
  );
}
