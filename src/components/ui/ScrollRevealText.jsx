"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const REVEAL_FROM = { y: "100%" };
const REVEAL_TO = {
    y: "0%",
    duration: 2,
    ease: "none",
    stagger: 0.07,
    overwrite: true,
};

function wrapWords(text, highlightWords = [], highlightClassName = "text-primary") {
    const words = text.split(/\s+/).filter(Boolean);

    return words.map((word, index) => {
        const content = highlightWords.includes(word) ? (
            <span className={highlightClassName}>{word}</span>
        ) : (
            word
        );

        return (
            <Fragment key={index}>
                <span className="overflow-hidden inline-block align-bottom">
                    <span className="anim-word inline-block will-animate">{content}</span>
                </span>
                {index < words.length - 1 ? " " : null}
            </Fragment>
        );
    });
}


export default function ScrollRevealText({
    text,
    className,
    highlightClassName = "text-primary",
    as: Tag = "div",
    highlightWords = [],
    start = "top 90%",
    end = "+=1",
    refreshKey,
}) {
    const containerRef = useRef(null);

    useGSAP(
        () => {
            const words = containerRef.current?.querySelectorAll(".anim-word");
            if (!words?.length) return;

            gsap.set(words, REVEAL_FROM);

            const timeline = gsap
                .timeline({
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start,
                        end,
                        scrub: 1.5,
                        invalidateOnRefresh: true,
                    },
                })
                .fromTo(words, REVEAL_FROM, REVEAL_TO);

            return () => {
                timeline.scrollTrigger?.kill();
                timeline.kill();
            };
        },
        { scope: containerRef, dependencies: [text, start, end, refreshKey] },
    );

    return (
        <Tag ref={containerRef} className={className}>
            {wrapWords(text, highlightWords, highlightClassName)}
        </Tag>
    );
}
