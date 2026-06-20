import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";

const BUILD_ITEMS = [
    {
        title: "Commercial Developments",
        description:
            "Experience-Driven Hospitality Environments Designed To Support Modern Urban Lifestyles And Elevated Commercial Use.",
        image: "/hotel-1.png",
        alt: "Commercial development tower",
    },
    {
        title: "Introductory Copy",
        description:
            "Enaara Developers Operates Across Four Core Development Sectors, Each Informed By Real Market Demand And Long-Term Investment Relevance.",
        image: "/hotel-2.png",
        alt: "Modern interior development",
    },
    {
        title: "Retail Development",
        description:
            "Urban Retail Environments Designed For Accessibility, Convenience, And High-Density Commercial Activity.",
        image: "/msl-1.png",
        alt: "Retail development building",
    },
    {
        title: "Hospitality Developments",
        description:
            "Experience-Driven Hospitality Environments Designed To Support Modern Urban Lifestyles And Elevated Commercial Use.",
        image: "/msr-1.png",
        alt: "Madison Square hospitality development",
    },
];

function BuildRow({ item }) {
    return (
        <div className="grid grid-cols-3 items-start gap-[9vw] border-b border-white/20 py-[3vw] last:border-b-0">
            <h4 className="text-white!">
                <ScrollRevealText text={item.title} as="span" />
            </h4>

            <ScrollRevealText as="p" text={item.description} className="text-[1.2vw]!" />

            <ParallaxImage
                src={item.image}
                alt={item.alt}
                className="h-[14vw] w-full"
                sizes="(max-width: 768px) 100vw, 25vw"
            />
        </div>
    );
}

export default function WhatWeBuild() {
    return (
        <section className="pt-[10vw]">
            <ScrollRevealText
                as="h2"
                text="What We Build"
                highlightWords={["We", "Build"]}
                className="mx-auto mb-[4vw]! max-w-[90%]"
            />

            <div className="ps-[5vw]">
                {BUILD_ITEMS.map((item) => (
                    <BuildRow key={item.title} item={item} />
                ))}
            </div>
        </section>
    );
}
