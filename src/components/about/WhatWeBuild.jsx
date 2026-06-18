import Image from "next/image";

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
        <div className="grid grid-cols-3 items-start gap-[9vw] py-[3vw] border-b border-white/20 last:border-b-0">
            <h4 className="text-white!">{item.title}</h4>

            <p className="text-[1.2vw]!">{item.description}</p>

            <div className="relative h-[14vw] w-full overflow-hidden">
                <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                />
            </div>
        </div>
    );
}

export default function WhatWeBuild() {
    return (
        <section className="pt-[10vw]">
            <h2 className="mb-[4vw]! mx-auto max-w-[90%] ">
                What <span>We Build</span>
            </h2>

            <div className="ps-[5vw]">
                {BUILD_ITEMS.map((item) => (
                    <BuildRow key={item.title} item={item} />
                ))}
            </div>
        </section>
    );
}
