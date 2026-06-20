"use client";

import { useState } from "react";
import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";

const TABS = [
    {
        id: "vision",
        label: "Vision",
        content:
            "To illuminate the future of urban development by creating landmark destinations that redefine how people live, experience, and invest — establishing enduring standards of trust, excellence, and design.",
    },
    {
        id: "mission",
        label: "Mission",
        content:
            "To deliver high-quality real estate developments in prime urban locations through disciplined planning, strategic execution, and a commitment to projects that meet real market needs.",
    },
    {
        id: "purpose",
        label: "Purpose",
        content:
            "To build credibility through delivery—not speculation—creating developments that contribute meaningful long-term value to communities, investors, and the cities we serve.",
    },
];

export default function VisionMission() {
    const [activeTab, setActiveTab] = useState("vision");
    const activeContent = TABS.find((tab) => tab.id === activeTab)?.content;

    return (
        <section className="mx-auto max-w-[95%] pt-30 pb-16 lg:max-w-none lg:pt-[10vw] lg:pb-[8vw]">
            <div className="relative">
                <div className="relative flex h-76 w-full items-center justify-end sm:h-92 lg:h-[39vw]">
                    <ParallaxImage
                        src="/msr-1.png"
                        alt="Enaara development"
                        className="h-full w-full lg:w-[65%]"
                        sizes="(max-width: 1024px) 100vw, 65vw"
                    />
                </div>

                <div className="relative z-10 mt-6 flex w-full flex-col gap-4 bg-primary p-6 lg:absolute lg:top-1/2 lg:left-[5%] lg:mt-0 lg:w-[45%] lg:-translate-y-1/2 lg:gap-[2vw] lg:p-[5vw]">
                    <h2 className="text-black!">
                        <ScrollRevealText text="Our Mission, Vision" as="span" className="block" />
                        <ScrollRevealText text="and Purpose" as="span" className="block" />
                    </h2>

                    <div className="flex gap-4 lg:gap-[1.5vw]">
                        {TABS.map((tab) => {
                            const isActive = activeTab === tab.id;

                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`cursor-pointer border-b-2 pb-1 text-sm font-medium transition-colors duration-300 lg:pb-[0.3vw] lg:text-[1vw] ${
                                        isActive
                                            ? "border-black text-black"
                                            : "border-transparent text-black/50 hover:text-black/80"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    <ScrollRevealText
                        key={activeTab}
                        as="p"
                        text={activeContent}
                        className="text-black! lg:text-[1vw]! lg:leading-[140%]!"
                    />
                </div>
            </div>
        </section>
    );
}
