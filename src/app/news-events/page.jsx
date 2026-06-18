import HeroSection from "@/components/news-events/HeroSection";
import LatestFromSection from "@/components/news-events/LatestFromSection";
import NewsGridSection from "@/components/news-events/NewsGridSection";

export default function NewsEventsPage() {
    return (
        <main className="bg-black">
            <HeroSection />
            <LatestFromSection />
            <NewsGridSection />
        </main>
    );
}
