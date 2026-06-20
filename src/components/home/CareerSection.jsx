"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "../ui/Button";
import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CareerSection() {
    const panelWrapperRef = useRef(null);
    const panelRevealRef = useRef(null);
    const panelInnerRef = useRef(null);

    useGSAP(
        () => {
            if (!panelWrapperRef.current || !panelRevealRef.current || !panelInnerRef.current) return;

            const panelHeight = panelInnerRef.current.offsetHeight;
            gsap.set(panelWrapperRef.current, { height: panelHeight });
            gsap.set(panelRevealRef.current, { height: 0 });

            gsap
                .timeline({
                    scrollTrigger: {
                        trigger: panelWrapperRef.current,
                        start: "top 90%",
                        end: "top 80%",
                        scrub: 3,
                        invalidateOnRefresh: true,
                    },
                })
                .fromTo(
                    panelRevealRef.current,
                    { height: 0 },
                    {
                        height: () => panelInnerRef.current.offsetHeight,
                        ease: "power3.inOut",
                        duration: 2,
                    },
                );
        },
        { scope: panelWrapperRef },
    );

    return (
        <section className="pt-30 pb-16 lg:pt-[10vw] lg:pb-[8vw]">
            <div className="relative">
                <div className="relative flex h-76 w-full items-stretch sm:h-92 lg:h-[39vw] lg:justify-end">
                    <ParallaxImage
                        src="/msr-1.png"
                        alt="Career at Enaara Group"
                        className="h-full w-full lg:w-[65%]"
                        sizes="(max-width: 1024px) 100vw, 65vw"
                    />
                </div>

                <div
                    ref={panelWrapperRef}
                    className="relative z-10 mx-auto mt-0 w-full overflow-hidden lg:absolute lg:bottom-[-20%] lg:left-[5%] lg:mt-0 lg:w-[50%]"
                >
                    <div ref={panelRevealRef} className="absolute inset-x-0 top-0 overflow-hidden">
                        <div
                            ref={panelInnerRef}
                            className="flex w-full flex-col gap-4 bg-primary p-6 lg:gap-[1.5vw] lg:justify-center lg:p-[3.5vw]"
                        >
                            <h2 className="text-black!">
                                <ScrollRevealText text="Career At" as="span" className="block" />
                                <ScrollRevealText text="Enaara Group" as="span" className="block" />
                            </h2>

                            <ScrollRevealText
                                as="p"
                                text="Enaara Developers is driven by a team of professionals who bring expertise, accountability, and vision to every project. The leadership and core team play a central role in guiding development strategy and ensuring execution standards are met."
                                className="text-black/85!"
                            />

                            <ScrollRevealText
                                as="p"
                                text="As Enaara continues to grow, it remains focused on building both strong developments and strong teams."
                                className="text-black/85!"
                            />

                            <div>
                                <Button variant="secondary" href="/career">APPLY NOW</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
