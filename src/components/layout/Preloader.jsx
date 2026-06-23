"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { usePreloader } from "@/providers/PreloaderProvider";

gsap.registerPlugin(useGSAP);

const MIN_DURATION = 7;
const FADE_DURATION = 0.8;

export default function Preloader() {
    const { isPreloaderComplete, completePreloader } = usePreloader();
    const containerRef = useRef(null);
    const imageRef = useRef(null);

    useGSAP(
        () => {
            if (isPreloaderComplete || !containerRef.current || !imageRef.current) return;

            gsap
                .timeline({ onComplete: completePreloader })
                .fromTo(
                    imageRef.current,
                    { scale: 1, rotation: 0 },
                    {
                        scale: 8,
                        rotation: 180,
                        duration: MIN_DURATION - FADE_DURATION,
                        ease: "power1.inOut",
                    },
                )
                .to(containerRef.current, {
                    opacity: 0,
                    duration: FADE_DURATION,
                    ease: "power2.inOut",
                });
        },
        { scope: containerRef, dependencies: [isPreloaderComplete] },
    );

    if (isPreloaderComplete) return null;

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 h-screen w-screen z-[9999] overflow-hidden will-animate"
            aria-hidden="true"
        >
            <img
                ref={imageRef}
                src="/preloader.svg"
                alt=""
                className="h-full w-full origin-center object-cover will-animate"
            />
        </div>
    );
}
