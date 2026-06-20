"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const REVEAL_FROM = { y: "110%" };
const REVEAL_TO = {
    y: "0%",
    duration: 0.8,
    ease: "power2.inOut",
    stagger: 0.01,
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
                    <span className="hero-word-inner inline-block">{content}</span>
                </span>
                {index < words.length - 1 ? " " : null}
            </Fragment>
        );
    });
}

function wrapText(text, highlightWords, highlightClassName) {
    const lines = text.split("\n");

    return lines.map((line, lineIndex) => (
        <Fragment key={lineIndex}>
            {lineIndex > 0 ? <br /> : null}
            {wrapWords(line, highlightWords, highlightClassName)}
        </Fragment>
    ));
}

export default function AnimatedText({
    text,
    isActive,
    className,
    as: Tag = "div",
    highlightWords = [],
    highlightClassName = "text-primary",
}) {
    const containerRef = useRef(null);

    useGSAP(
        () => {
            const words = containerRef.current?.querySelectorAll(".hero-word-inner");
            if (!words?.length) return;

            gsap.killTweensOf(words);

            if (isActive) {
                gsap.fromTo(words, REVEAL_FROM, REVEAL_TO);
            } else {
                gsap.set(words, REVEAL_FROM);
            }
        },
        { scope: containerRef, dependencies: [isActive, text] },
    );

    return (
        <Tag ref={containerRef} className={className}>
            {wrapText(text, highlightWords, highlightClassName)}
        </Tag>
    );
}
