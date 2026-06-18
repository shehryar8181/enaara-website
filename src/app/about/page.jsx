import HeroSection from "@/components/about/HeroSection";
import AboutSection from "@/components/about/AboutSection";
import VisionMission from "@/components/about/VisionMission";
import WhatWeBuild from "@/components/about/WhatWeBuild";
import OurTeam from "@/components/about/OurTeam";

export default function AboutPage() {
    return (
        <main className="bg-black">
            <HeroSection />
            <AboutSection />
            <VisionMission />
            <WhatWeBuild />
            <OurTeam />
        </main>
    );
}
