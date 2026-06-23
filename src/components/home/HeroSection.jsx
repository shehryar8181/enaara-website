"use client";

import { useCallback, useRef, useState } from "react";
import AnimatedText from "@/components/ui/AnimatedText";
import { HERO_SLIDES } from "@/lib/heroSlides";
import { usePreloader } from "@/providers/PreloaderProvider";

const FADE = "transition-opacity duration-700 ease-in-out";
const GRID_STACK = "grid w-full max-w-xl lg:max-w-none lg:shrink-0 *:col-start-1 *:row-start-1";
const OVERLAY_GRADIENT =
    "linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0.55) 50.48%, #000000 100%)";

const TEXT_COLUMNS = [
    { key: "title", as: "h1", className: "hero-title", width: "lg:w-[55%]" },
    { key: "description", as: "p", className: "text-[16px]! lg:text-[1.3vw]!", width: "lg:w-[35%]" },
];

const slideFade = (isActive) =>
    `${FADE} ${isActive ? "opacity-100" : "pointer-events-none opacity-0"}`;

export default function HeroSection() {
    const { isPreloaderComplete } = usePreloader();
    const [activeIndex, setActiveIndex] = useState(0);
    const [progressKey, setProgressKey] = useState(0);
    const activeIndexRef = useRef(0);

    activeIndexRef.current = activeIndex;

    const goToSlide = useCallback((index) => {
        setActiveIndex(index);
        setProgressKey((key) => key + 1);
    }, []);

    const handleProgressComplete = useCallback(() => {
        goToSlide((activeIndexRef.current + 1) % HERO_SLIDES.length);
    }, [goToSlide]);

    return (
        <section className="relative h-svh w-full overflow-hidden">
            {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;

                return (
                    <div
                        key={slide.image}
                        className={`absolute inset-0 ${FADE} ${isActive ? "z-2 opacity-100" : "z-1 opacity-0"}`}
                        aria-hidden={!isActive}
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat lg:hidden"
                            style={{ backgroundImage: `url('${slide.imageMobile}')` }}
                        />
                        <div
                            className="absolute inset-0 hidden bg-cover bg-center bg-no-repeat lg:block"
                            style={{ backgroundImage: `url('${slide.image}')` }}
                        />
                    </div>
                );
            })}

            <div
                className="absolute inset-0 z-3"
                style={{ background: OVERLAY_GRADIENT }}
                aria-hidden="true"
            />

            <div className="relative z-10 container mx-auto flex h-full max-w-[95%] lg:max-w-[90%] flex-col items-center pb-[3vw] lg:justify-end">
                <div className="flex w-full flex-1 flex-col items-center justify-end gap-6 lg:flex-none lg:flex-row lg:items-end lg:justify-between lg:gap-0 lg:text-left">
                    {TEXT_COLUMNS.map(({ key, as, className, width }) => (
                        <div key={key} className={`${GRID_STACK} ${width}`}>
                            {HERO_SLIDES.map((slide, index) => {
                                const isActive = index === activeIndex;

                                return (
                                    <div key={`${key}-${slide.image}`} className={slideFade(isActive)}>
                                        <AnimatedText
                                            as={as}
                                            className={className}
                                            text={slide[key]}
                                            isActive={isActive && isPreloaderComplete}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>

                <div
                    className={`relative z-20 mt-10 flex items-center gap-1.5 pb-4 transition-opacity duration-500 lg:mt-[5vw] lg:gap-[0.35vw] lg:pb-0 ${
                        isPreloaderComplete ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                    aria-hidden={!isPreloaderComplete}
                >
                    {HERO_SLIDES.map((_, index) => {
                        const isActive = index === activeIndex;

                        return (
                            <button
                                key={index}
                                type="button"
                                onClick={() => goToSlide(index)}
                                className="cursor-pointer p-0.5 transition-opacity duration-300"
                                aria-label={`Go to slide ${index + 1}`}
                                aria-current={isActive ? "true" : undefined}
                            >
                                <span
                                    className={`block size-1.5 shrink-0 rotate-45 bg-primary transition-opacity duration-300 lg:size-[0.45vw] lg:min-h-[4px] lg:min-w-[4px] ${isActive ? "opacity-100" : "opacity-40"
                                        }`}
                                />
                            </button>
                        );
                    })}

                    <div
                        className="relative h-2 w-36 shrink-0 lg:h-[0.45vw] lg:min-h-[4px] lg:w-[20vw]"
                        role="progressbar"
                        aria-label="Slide progress"
                    >
                        <div
                            className="hero-progress-shape absolute inset-0 bg-white/25"
                            aria-hidden="true"
                        />
                        {isPreloaderComplete && (
                            <div
                                key={progressKey}
                                className="hero-progress-fill hero-progress-shape absolute inset-0 bg-primary"
                                onAnimationEnd={handleProgressComplete}
                            />
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
