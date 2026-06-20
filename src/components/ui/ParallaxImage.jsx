"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ParallaxImage({
    src,
    alt,
    className = "",
    imageClassName = "",
    speed = 15,
    start = "top bottom",
    end = "bottom top",
    scrub = true,
    priority = false,
    sizes = "100vw",
}) {
    const wrapperRef = useRef(null);
    const revealRef = useRef(null);
    const imageRef = useRef(null);

    useGSAP(
        () => {
            if (!wrapperRef.current || !revealRef.current || !imageRef.current) return;

            const wrapperHeight = wrapperRef.current.offsetHeight;
            gsap.set(revealRef.current, { height: 0 });
            gsap.set(imageRef.current.parentElement, { height: wrapperHeight });

            gsap.fromTo(
                imageRef.current,
                { yPercent: -speed },
                {
                    yPercent: speed,
                    ease: "none",
                    scrollTrigger: {
                        trigger: wrapperRef.current,
                        start,
                        end,
                        scrub,
                    },
                },
            );

            gsap
                .timeline({
                    scrollTrigger: {
                        trigger: wrapperRef.current,
                        start: "top 90%",
                        end: "top 80%",
                        scrub: 3,
                    },
                })
                .fromTo(
                    revealRef.current,
                    { height: 0 },
                    { height: wrapperHeight, ease: "power3.inOut", duration: 2 },
                );
        },
        { scope: wrapperRef, dependencies: [speed, start, end, scrub, src] },
    );

    return (
        <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
            <div ref={revealRef} className="absolute inset-x-0 top-0 overflow-hidden">
                <div className="relative w-full overflow-hidden">
                    <div ref={imageRef} className="absolute inset-x-0 top-[-10%] h-[130%] w-full will-animate">
                        <Image
                            src={src}
                            alt={alt}
                            fill
                            priority={priority}
                            sizes={sizes}
                            className={`object-cover ${imageClassName}`}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
