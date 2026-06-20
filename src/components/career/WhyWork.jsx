"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollRevealText from "../ui/ScrollRevealText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WHY_WORK_ITEMS = [
    {
        title: "Purposeful Work",
        description:
            "Every role contributes directly to the planning, execution, and long-term success of real urban developments.",
    },
    {
        title: "Professional Growth",
        description:
            "Enaara invests in professionals who are accountable, collaborative, and committed to excellence.",
    },
    {
        title: "Growing Portfolio",
        description:
            "As the company expands, team members have the opportunity to grow alongside a developing organization.",
    },
    {
        title: "Clear Values",
        description:
            "Credibility, execution, and long-term thinking define how Enaara Developers approaches work and people alike.",
    },
];

const STAGGER_OFFSETS = [
    "lg:mt-[2.5vw]",
    "lg:mt-[5vw]",
    "lg:mt-[3vw]",
    "lg:mt-0",
];

const CARD_SPEEDS = [12, -22, 8, -18];

function createCardParallax(cards) {
    cards.forEach((card, index) => {
        const speed = CARD_SPEEDS[index] ?? 12;

        gsap.fromTo(
            card,
            { yPercent: -speed },
            {
                yPercent: speed,
                ease: "none",
                scrollTrigger: {
                    trigger: card,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            },
        );
    });
}

export default function WhyWork() {
    const sectionRef = useRef(null);

    useGSAP(
        () => {
            const cards = sectionRef.current?.querySelectorAll(".why-work-card");
            if (!cards?.length) return;

            const mm = gsap.matchMedia();

            mm.add("(min-width: 1024px)", () => {
                createCardParallax(cards);
            });

            return () => mm.revert();
        },
        { scope: sectionRef },
    );

    return (
        <section ref={sectionRef} className="mx-auto max-w-[95%] py-10 lg:max-w-[90%] lg:py-[10vw]">
            <ScrollRevealText
                as="h2"
                text="Why Work With Us ?"
                highlightWords={["Work"]}
                className="mb-0 font-bold"
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[5vw] lg:flex lg:items-start lg:gap-[1.2vw]">
                {WHY_WORK_ITEMS.map((item, index) => (
                    <article
                        key={item.title}
                        className={`why-work-card flex min-h-[180px] flex-col justify-between border border-primary/80 p-4 sm:min-h-[200px] lg:h-[18vw] lg:min-h-0 lg:flex-1 lg:will-animate lg:p-[2vw] ${STAGGER_OFFSETS[index]}`}
                    >
                        <h4 className="mb-2! font-medium! text-white! lg:mb-[1vw]!">
                            <ScrollRevealText text={item.title} as="span" />
                        </h4>
                        <ScrollRevealText
                            as="p"
                            text={item.description}
                            className="text-sm! leading-[145%]! lg:text-[0.95vw]!"
                        />
                    </article>
                ))}
            </div>
        </section>
    );
}
