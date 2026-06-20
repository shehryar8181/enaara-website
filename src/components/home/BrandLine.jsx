"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TEXT =
    "We leverage market insight to secure prime real estate, ensuring resilient growth and performance for our partners.";

function wrapCharacters(text) {
    const words = text.split(" ");

    return words.map((word, wordIndex) => (
        <Fragment key={wordIndex}>
            <span className="inline-block whitespace-nowrap">
                {[...word].map((char, charIndex) => (
                    <span key={charIndex} className="brand-char inline-block">
                        {char}
                    </span>
                ))}
            </span>
            {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
    ));
}

export default function BrandLine() {
    const sectionRef = useRef(null);

    useGSAP(
        () => {
            const chars = sectionRef.current?.querySelectorAll(".brand-char");
            if (!chars?.length) return;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    pin: true,
                    scrub: 0.5,
                },
            });

            gsap.set(chars, { color: "rgba(255, 255, 255, 0.12)" });

            chars.forEach((char) => {
                tl.to(char, {
                    color: "#ffffff",
                    ease: "none",
                    duration: 1,
                });
            });
        },
        { scope: sectionRef },
    );

    return (
        <section
            ref={sectionRef}
            className="container mx-auto lg:max-w-[70%] max-w-[95%] flex items-center justify-center h-screen w-full"
        >
            <h1 className="brand-line-title text-center font-normal! leading-[145%]! text-[30px]! lg:text-[4vw]!">
                {wrapCharacters(TEXT)}
            </h1>
        </section>
    );
}
