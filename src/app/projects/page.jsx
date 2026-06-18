import HeroSection from "@/components/projects/HeroSection";
import PrimaryMarquee from "@/components/projects/PrimaryMarquee";
import OurProjects from "@/components/projects/OurProjects";
import ResultSection from "@/components/home/ResultSection";

export default function ProjectsPage() {
    return (
        <main className="bg-black">
            <HeroSection />
            <PrimaryMarquee />
            <OurProjects />
            <ResultSection />
        </main>
    );
}
