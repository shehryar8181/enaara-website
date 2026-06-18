"use client";

import { useState } from "react";
import Image from "next/image";

const APPROACH_ITEMS = [
    {
        title: "Strategic Intelligence",
        description:
            "Our Strategy Focuses On Identifying High-Potential Urban Corridors Where Robust Market Demand Aligns With Community Vitality. By Targeting These Intersections, We Create Strategic Real Estate Developments That Foster Economic Growth And Enhance Local Neighborhoods, Delivering Long-Term Value For Both Investors And Residents.",
        detail: "The 'Next-Level' Detail: Use The Phrase 'Site-Specific Valorization.'",
        image: "/about-section.png",
    },
    {
        title: "Commercial Resilience",
        description:
            "We Design And Deliver Commercial Assets Built To Withstand Market Cycles, Prioritizing Tenant Mix, Accessibility, And Operational Efficiency. Our Developments Are Structured To Generate Stable Cash Flows While Adapting To Evolving Retail And Office Demands.",
        detail: "Long-Term Occupancy And Revenue Stability Guide Every Commercial Decision.",
        image: "/msr-1.png",
    },
    {
        title: "Geometric Precision",
        description:
            "Form Follows Function Through Rigorous Spatial Planning. Every Facade, Circulation Path, And Structural Element Is Resolved With Architectural Clarity, Ensuring Developments That Are Visually Coherent And Operationally Sound.",
        detail: "Precision In Proportion, Scale, And Material Selection Defines Our Built Environment.",
        image: "/msl-1.png",
    },
    {
        title: "Disciplined Execution",
        description:
            "From Groundbreaking To Handover, We Maintain Strict Project Controls, Transparent Timelines, And Quality Benchmarks. Our Delivery Track Record Reflects A Commitment To Execution Over Speculation.",
        detail: "Operational And Delivered Developments Demonstrate Long-Term Credibility.",
        image: "/hotel-1.png",
    },
];

function ArrowIcon({ active }) {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={`h-[1.1vw] w-[1.1vw] min-h-[14px] min-w-[14px] shrink-0 transition-all duration-300 ease-in-out ${
                active ? "rotate-180 fill-primary" : "fill-white"
            }`}
        >
            <path d="M20 7.74719V0.0444235L0 0V7.72565L9.99122 20L20 7.74719Z" />
        </svg>
    );
}

function ApproachItem({ item, index, isActive, onToggle }) {
    const number = String(index + 1).padStart(2, "0");

    return (
        <div className="border-b border-white/20">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isActive}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-8 text-left transition-opacity duration-300 hover:opacity-80 lg:gap-[4vw] lg:py-[2.5vw]"
            >
                <h4 className="shrink-0">{number}.</h4>
                <div className="flex min-w-0 flex-1 items-center justify-between gap-4 lg:w-[45%] lg:flex-none">
                    <h4 className="flex-1 font-normal! lg:font-bold text-white">{item.title}</h4>
                    <ArrowIcon active={isActive} />
                </div>
            </button>

            <div
                className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
                    isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
            >
                <div className="overflow-hidden">
                    <div
                        className={`grid grid-cols-1 gap-6 pb-6 transition-all duration-500 ease-in-out lg:grid-cols-[1fr_1.1fr] lg:gap-[7.5vw] lg:pb-[3vw] lg:pl-[5.2vw] ${
                            isActive ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0 lg:translate-y-[-1vw]"
                        }`}
                    >
                        <div className="border border-primary">
                            <Image
                                src={item.image}
                                alt={item.title}
                                width={600}
                                height={400}
                                className="h-48 w-full object-cover sm:h-56 lg:h-[22vw]"
                            />
                        </div>

                        <div className="flex flex-col justify-center gap-4 lg:gap-[1.5vw]">
                            <p>{item.description}</p>
                            <p>{item.detail}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ApproachSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="bg-black pt-16 lg:pt-[10vw]">
            <div className="container mx-auto max-w-[95%] lg:max-w-[90%]">
                <h2 className="font-bold mb-0">
                    <span>Enaara’s</span> Approach <br /> & Philosophy
                </h2>

                <div className="mt-10 border-t border-white/20 lg:mt-[5vw]">
                    {APPROACH_ITEMS.map((item, index) => (
                        <ApproachItem
                            key={item.title}
                            item={item}
                            index={index}
                            isActive={activeIndex === index}
                            onToggle={() => setActiveIndex(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
