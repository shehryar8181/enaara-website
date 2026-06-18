"use client";

import { useState } from "react";
import Image from "next/image";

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
        <section className="pt-[10vw] pb-[8vw]">
            <div className="relative">
                <div className="absolute top-1/2 -translate-y-1/2 left-[5%] z-10 flex w-[45%] flex-col gap-[2vw] justify-center bg-primary p-[5vw]">
                    <h2 className="text-black!">
                        Our Mission, Vision <br /> and Purpose
                    </h2>

                    <div className="flex gap-[1.5vw]">
                        {TABS.map((tab) => {
                            const isActive = activeTab === tab.id;

                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`cursor-pointer border-b-2 pb-[0.3vw] text-[1vw] font-medium transition-colors duration-300 ${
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

                    <p className="text-black! text-[1vw]! leading-[140%]!">{activeContent}</p>
                </div>

                <div className="relative flex-1 h-[39vw] flex items-center justify-end">
                    <Image
                        src="/msr-1.png"
                        alt="Enaara development"
                        width={1400}
                        height={900}
                        className="h-full w-[65%] object-cover"
                    />
                </div>
            </div>
        </section>
    );
}
