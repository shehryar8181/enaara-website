import HeroSection from "@/components/career/HeroSection";
import CareerCtaSection from "@/components/career/CareerCtaSection";
import WhyWork from "@/components/career/WhyWork";
import LatestFromSection from "@/components/news-events/LatestFromSection";

export default function CareerPage() {
    return (
        <main className="bg-black">
            <HeroSection />
            <WhyWork />
            <CareerCtaSection />
            <LatestFromSection />
        </main>
    );
}
