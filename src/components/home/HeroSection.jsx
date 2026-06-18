"use client";

import { useCallback, useRef, useState } from "react";

const SLIDES = [
    {
        image: "/home-hero.png",
        title: (
            <>
                <span>Enaara</span> facilities management delivering prime real
                estate developments
            </>
        ),
        description:
            "A real estate development company focused on prime locations, strategic planning, and delivering commercial, retail, hospitality, and office developments",
    },
    {
        image: "/msr-1.png",
        title: (
            <>
                <span>Madison</span> commercial properties sustaining prime mall
                retail destinations
            </>
        ),
        description:
            "A fully operational retail destination designed for accessibility, convenience, and high-density commercial activity across fashion, food, and lifestyle.",
    },
    {
        image: "/msl-1.png",
        title: (
            <>
                <span>Enaara</span> developers portfolios reflecting urban land
                growth expectations
            </>
        ),
        description:
            "Enaara Developers' portfolio reflects disciplined execution, strategic planning, and purposeful growth across Pakistan's most active urban markets.",
    },
];

export default function HeroSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [progressKey, setProgressKey] = useState(0);
    const activeIndexRef = useRef(0);

    activeIndexRef.current = activeIndex;

    const goToSlide = useCallback((index) => {
        setActiveIndex(index);
        setProgressKey((key) => key + 1);
    }, []);

    const handleProgressComplete = useCallback(() => {
        const nextIndex = (activeIndexRef.current + 1) % SLIDES.length;
        goToSlide(nextIndex);
    }, [goToSlide]);

    return (
        <section className="relative h-svh w-full overflow-hidden">
            {SLIDES.map((slide, index) => (
                <div
                    key={slide.image}
                    className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-500 ease-in-out ${index === activeIndex ? "z-0 opacity-100" : "-z-10 opacity-50"
                        }`}
                    style={{ backgroundImage: `url('${slide.image}')` }}
                    aria-hidden={index !== activeIndex}
                />
            ))}

            <div className="absolute inset-0" style={{
                background:
                    "linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0.55) 50.48%, #000000 100%)",
            }} aria-hidden="true" />

            <div className="relative z-10 container mx-auto flex h-full max-w-[95%] lg:max-w-[90%] flex-col items-center pb-[3vw] lg:justify-end">
                <div className="flex w-full flex-1 flex-col items-center justify-center gap-6 lg:flex-none lg:flex-row lg:items-end lg:gap-[7vw] lg:text-left">
                    <div className="grid w-full max-w-xl lg:max-w-none lg:flex-1 *:col-start-1 *:row-start-1">
                        {SLIDES.map((slide, index) => (
                            <div
                                key={`title-${slide.image}`}
                                className={`transition-opacity duration-500 ease-in-out ${index === activeIndex
                                    ? "opacity-100"
                                    : "pointer-events-none opacity-0"
                                    }`}
                            >
                                <h1>{slide.title}</h1>
                            </div>
                        ))}
                    </div>

                    <div className="grid w-full max-w-xl lg:max-w-none lg:flex-1 *:col-start-1 *:row-start-1">
                        {SLIDES.map((slide, index) => (
                            <div
                                key={`description-${slide.image}`}
                                className={`transition-opacity duration-500 ease-in-out ${index === activeIndex
                                    ? "opacity-100"
                                    : "pointer-events-none opacity-0"
                                    }`}
                            >
                                <p className="text-[16px]! lg:text-[1.3vw]!">{slide.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative z-20 pb-4 lg:pb-0 lg:mt-[5vw] flex items-center gap-2 lg:gap-[1vw]">
                    <button
                        type="button"
                        onClick={() => goToSlide(0)}
                        className={`cursor-pointer text-sm lg:text-[1vw] transition-opacity duration-300 ${activeIndex === 0 ? "opacity-100" : "opacity-50"
                            }`}
                        aria-label="Go to slide 1"
                        aria-current={activeIndex === 0 ? "true" : undefined}
                    >
                        01
                    </button>

                    <div className="lg:h-[0.3vw] lg:w-[20vw] h-1 w-45 shrink-0 overflow-hidden rounded-full bg-white/30">
                        <div
                            key={progressKey}
                            className="hero-progress-fill h-full w-full rounded-full bg-white"
                            onAnimationEnd={handleProgressComplete}
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => goToSlide(1)}
                        className={`cursor-pointer text-sm lg:text-[1vw] transition-opacity duration-300 ${activeIndex === 1 ? "opacity-100" : "opacity-50"
                            }`}
                        aria-label="Go to slide 2"
                        aria-current={activeIndex === 1 ? "true" : undefined}
                    >
                        02
                    </button>

                    <button
                        type="button"
                        onClick={() => goToSlide(2)}
                        className={`cursor-pointer text-sm lg:text-[1vw] transition-opacity duration-300 ${activeIndex === 2 ? "opacity-100" : "opacity-50"
                            }`}
                        aria-label="Go to slide 3"
                        aria-current={activeIndex === 2 ? "true" : undefined}
                    >
                        03
                    </button>
                </div>
            </div>
        </section>
    );
}
