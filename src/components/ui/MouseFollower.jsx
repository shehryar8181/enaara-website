"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const INTERACTIVE_SELECTOR = "a, button";
const NATIVE_CURSOR_SELECTOR =
    "input, textarea, select, [contenteditable='true']";
const DEFAULT_SIZE = 12;
const MORPH_DURATION = 0.35;
const FOLLOW_DURATION = 0.55;

function getRectKey(rect) {
    return `${rect.left}|${rect.top}|${rect.width}|${rect.height}`;
}

export default function MouseFollower() {
    const containerRef = useRef(null);
    const followerRef = useRef(null);
    const activeInteractiveRef = useRef(null);
    const lastRectKeyRef = useRef(null);
    const [isEnabled, setIsEnabled] = useState(false);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
        const enabled = hasFinePointer && !prefersReducedMotion;

        setIsEnabled(enabled);
    }, []);

    useGSAP(
        () => {
            if (!isEnabled || !followerRef.current) return;

            gsap.set(followerRef.current, {
                x: 0,
                y: 0,
                width: DEFAULT_SIZE,
                height: DEFAULT_SIZE,
                borderRadius: "50%",
            });

            const morphToElement = (element) => {
                const rect = element.getBoundingClientRect();
                const rectKey = getRectKey(rect);
                const borderRadius =
                    getComputedStyle(element).borderRadius || "0px";

                if (
                    activeInteractiveRef.current === element &&
                    lastRectKeyRef.current === rectKey
                ) {
                    return;
                }

                lastRectKeyRef.current = rectKey;
                activeInteractiveRef.current = element;

                gsap.to(followerRef.current, {
                    x: rect.left,
                    y: rect.top,
                    width: rect.width,
                    height: rect.height,
                    borderRadius,
                    duration: MORPH_DURATION,
                    ease: "power3.out",
                    overwrite: true,
                });
            };

            const morphToCursor = (clientX, clientY) => {
                activeInteractiveRef.current = null;
                lastRectKeyRef.current = null;

                gsap.to(followerRef.current, {
                    x: clientX - DEFAULT_SIZE / 2,
                    y: clientY - DEFAULT_SIZE / 2,
                    width: DEFAULT_SIZE,
                    height: DEFAULT_SIZE,
                    borderRadius: "50%",
                    duration: FOLLOW_DURATION,
                    ease: "power3.out",
                    overwrite: "auto",
                });
            };

            const onMouseMove = (event) => {
                const { clientX, clientY } = event;

                const elementUnderCursor = document.elementFromPoint(
                    clientX,
                    clientY,
                );
                const isNativeCursor = Boolean(
                    elementUnderCursor?.closest(NATIVE_CURSOR_SELECTOR),
                );

                if (isNativeCursor) {
                    gsap.to(containerRef.current, {
                        opacity: 0,
                        duration: 0.2,
                        overwrite: true,
                    });
                    return;
                }

                gsap.to(containerRef.current, {
                    opacity: 1,
                    duration: 0.2,
                    overwrite: true,
                });

                const interactive = elementUnderCursor?.closest(
                    INTERACTIVE_SELECTOR,
                );

                if (interactive) {
                    morphToElement(interactive);
                    return;
                }

                morphToCursor(clientX, clientY);
            };

            const onLayoutChange = () => {
                if (!activeInteractiveRef.current) return;

                lastRectKeyRef.current = null;
                morphToElement(activeInteractiveRef.current);
            };

            const onMouseLeave = () => {
                gsap.to(containerRef.current, {
                    opacity: 0,
                    duration: 0.25,
                });
            };

            const onMouseEnter = () => {
                gsap.to(containerRef.current, {
                    opacity: 1,
                    duration: 0.25,
                });
            };

            window.addEventListener("mousemove", onMouseMove);
            window.addEventListener("scroll", onLayoutChange, true);
            window.addEventListener("resize", onLayoutChange);
            document.body.addEventListener("mouseleave", onMouseLeave);
            document.body.addEventListener("mouseenter", onMouseEnter);

            return () => {
                window.removeEventListener("mousemove", onMouseMove);
                window.removeEventListener("scroll", onLayoutChange, true);
                window.removeEventListener("resize", onLayoutChange);
                document.body.removeEventListener("mouseleave", onMouseLeave);
                document.body.removeEventListener("mouseenter", onMouseEnter);
            };
        },
        { dependencies: [isEnabled] },
    );

    if (!isEnabled) return null;

    return (
        <div
            ref={containerRef}
            className="pointer-events-none fixed inset-0 z-9998 opacity-0 will-animate mouse-follower"
            aria-hidden="true"
        >
            <div
                ref={followerRef}
                className="pointer-events-none absolute top-0 left-0 border border-primary bg-primary"
            />
        </div>
    );
}
