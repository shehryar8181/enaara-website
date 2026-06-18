import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import BrandLine from "@/components/home/BrandLine";
import ProjectSection from "@/components/home/ProjectSection";
import ApproachSection from "@/components/home/ApproachSection";
import ResultSection from "@/components/home/ResultSection";
import LatestNews from "@/components/home/LatestNews";
import CareerSection from "@/components/home/CareerSection";
import NewsletterSection from "@/components/home/NewsletterSection";

export default function Home() {
  return (
    <main className="bg-black">
      <HeroSection />
      <AboutSection />
      <BrandLine />
      <ProjectSection />
      <ApproachSection />
      <ResultSection />
      <LatestNews />
      <CareerSection />
      <NewsletterSection />
    </main>

  );
}
