"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

const resultCards = [
    {
        id: 0,
        title: "Projects",
        value: "33",
        unit: "Thousands Square Meter",
        description: "Over 16 thousand square meter already been completed and rest is under construction",
    },
    {
        id: 1,
        title: "Projects",
        value: "33",
        unit: "Thousands Square Meter",
        description: "Over 16 thousand square meter already been completed and rest is under construction",
    },
    {
        id: 2,
        title: "Projects",
        value: "33",
        unit: "Thousands Square Meter",
        description: "Over 16 thousand square meter already been completed and rest is under construction",
    },
];

export default function ResultSection() {
    const scrollRef = useRef(null);
    const [activeCard, setActiveCard] = useState(1);

    const handleScroll = useCallback(() => {
        const container = scrollRef.current;
        if (!container) return;

        const maxScroll = container.scrollWidth - container.clientWidth;
        if (maxScroll <= 0) return;

        const index = Math.round((container.scrollLeft / maxScroll) * (resultCards.length - 1));
        setActiveCard(resultCards[index].id);
    }, []);

    return (
        <section className="container mx-auto max-w-[95%] pt-30 lg:max-w-[90%] lg:pt-[10vw]">
            <h2 className="mb-0 font-bold">
                The Results and <br /> <span>Impact</span>
            </h2>

            <div className="relative mt-10 lg:mt-[4vw]">
                <div
                    className="pointer-events-none absolute inset-y-0 -top-1 -right-1 z-10 w-10 bg-linear-to-l from-black to-transparent lg:hidden"
                    aria-hidden="true"
                />

                <div
                    ref={scrollRef}
                    onScroll={handleScroll}
                    className="result-cards-scroll flex snap-x snap-mandatory gap-2 overflow-x-auto pb-4 lg:gap-[0.5vw] lg:pb-2"
                >
                    {resultCards.map((card) => {
                        const isActive = activeCard === card.id;

                        return (
                            <div
                                key={card.id}
                                onMouseEnter={() => setActiveCard(card.id)}
                                onClick={() => setActiveCard(card.id)}
                                className="flex w-[85vw] h-86 shrink-0 snap-start flex-col gap-4 overflow-hidden bg-primary p-4 transition-all duration-700 ease-out sm:w-[70vw] lg:w-auto lg:flex-row lg:items-end lg:gap-[1vw] lg:p-[2vw] lg:h-[30vw]"
                            >
                                <div className="w-full shrink-0 lg:w-[18vw]">
                                    <p className="text-black/80! font-bold!">{card.title}</p>
                                    <h5 className="text-3xl font-bold text-black lg:text-[2.5vw]">
                                        {card.value}{" "}
                                        <span className="text-sm font-normal lg:text-[1vw]!">{card.unit}</span>
                                    </h5>
                                    <p className="text-black/80!">{card.description}</p>
                                </div>

                                <div
                                    className={`w-full shrink-0 overflow-hidden transition-all duration-700 ease-out will-change-[width,opacity] ${
                                        isActive
                                            ? "h-48 opacity-100 lg:h-full lg:w-[19vw]"
                                            : "h-0 opacity-0 lg:w-0"
                                    }`}
                                >
                                    <div
                                        className={`h-full w-full origin-center transition-transform duration-700 ease-out will-change-transform ${
                                            isActive ? "scale-100 lg:scale-x-100" : "scale-95 lg:scale-x-0"
                                        }`}
                                    >
                                        <Image
                                            src="/result.png"
                                            alt="Result"
                                            width={500}
                                            height={500}
                                            className="h-full w-full object-cover"
                                            priority
                                        />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-3 flex items-center justify-between lg:hidden">
                    <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.25em] text-secondary">
                        Swipe to explore
                        <span className="text-primary" aria-hidden="true">
                            →
                        </span>
                    </p>
                    <div className="flex items-center gap-2" aria-hidden="true">
                        {resultCards.map((card) => (
                            <span
                                key={card.id}
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                    activeCard === card.id ? "w-6 bg-primary" : "w-1.5 bg-white/25"
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
