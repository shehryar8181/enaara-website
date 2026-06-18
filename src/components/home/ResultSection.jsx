"use client";

import Image from "next/image";
import { useState } from "react";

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
    const [activeCard, setActiveCard] = useState(1);

    return (
        <section className="container mx-auto max-w-[90%] pt-[10vw]">
            <h2 className="font-bold mb-0">
                The Results and <br /> <span>Impact</span>
            </h2>

            <div className="flex gap-[0.5vw] mt-[4vw] overflow-x-auto">
                {resultCards.map((card) => {
                    const isActive = activeCard === card.id;

                    return (
                        <div
                            key={card.id}
                            onMouseEnter={() => setActiveCard(card.id)}
                            className="flex shrink-0 items-end gap-[1vw] bg-primary p-[2vw] h-[30vw] overflow-hidden transition-all duration-700 ease-out"
                        >
                            <div className="w-[18vw] shrink-0">
                                <p className="text-black/80! font-bold!">{card.title}</p>
                                <h5 className="text-[2.5vw] text-black font-bold">
                                    {card.value} <span className="font-normal text-[1vw]!">{card.unit}</span>
                                </h5>
                                <p className="text-black/80!">{card.description}</p>
                            </div>

                            <div
                                className={`h-full shrink-0 overflow-hidden transition-all duration-700 ease-out will-change-[width,opacity] ${isActive ? "w-[19vw] opacity-100" : "w-0 opacity-0"}`}
                            >
                                <div
                                    className={`w-full h-full origin-center transition-transform duration-700 ease-out will-change-transform ${isActive ? "scale-x-100" : "scale-x-0"}`}
                                >
                                    <Image
                                        src="/result.png"
                                        alt="Result"
                                        width={500}
                                        height={500}
                                        className="w-full h-full object-cover"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}