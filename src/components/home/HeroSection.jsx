"use client";

import { Fragment, useCallback, useRef, useState } from "react";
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
                        className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${FADE} ${
                            isActive ? "z-2 opacity-100" : "z-1 opacity-0"
                        }`}
                        style={{ backgroundImage: `url('${slide.image}')` }}
                        aria-hidden={!isActive}
                    />
                );
            })}

            <div
                className="absolute inset-0 z-3"
                style={{ background: OVERLAY_GRADIENT }}
                aria-hidden="true"
            />

            <div className="relative z-10 container mx-auto flex h-full max-w-[95%] lg:max-w-[90%] flex-col items-center pb-[3vw] lg:justify-end">
                <div className="flex w-full flex-1 flex-col items-center justify-center gap-6 lg:flex-none lg:flex-row lg:items-end lg:justify-between lg:gap-0 lg:text-left">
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

                <div className="relative z-20 mt-0 flex items-center gap-2 pb-4 lg:mt-[5vw] lg:gap-[1vw] lg:pb-0">
                    {HERO_SLIDES.map((_, index) => {
                        const isActive = index === activeIndex;

                        return (
                            <Fragment key={index}>
                                <button
                                    type="button"
                                    onClick={() => goToSlide(index)}
                                    className={`cursor-pointer text-sm transition-opacity duration-300 lg:text-[1vw] ${
                                        isActive ? "opacity-100" : "opacity-50"
                                    }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                    aria-current={isActive ? "true" : undefined}
                                >
                                    {String(index + 1).padStart(2, "0")}
                                </button>

                                {index === 0 && (
                                    <div className="h-1 w-45 shrink-0 overflow-hidden rounded-full bg-white/30 lg:h-[0.3vw] lg:w-[20vw]">
                                        {isPreloaderComplete && (
                                            <div
                                                key={progressKey}
                                                className="hero-progress-fill h-full w-full rounded-full bg-white"
                                                onAnimationEnd={handleProgressComplete}
                                            />
                                        )}
                                    </div>
                                )}
                            </Fragment>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
