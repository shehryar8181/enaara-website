import HeroBanner from "../ui/HeroBanner";

export default function HeroSection() {
    return (
        <HeroBanner
            image="/msr-2.png"
            title="News & Updates"
            highlightWords={["Updates"]}
            description="Stay informed about the latest developments, milestones, activations, and announcements from Enaara Developers."
        />
    );
}
