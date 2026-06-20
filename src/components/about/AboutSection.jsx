import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";

const IMAGE_OVERLAY =
    "radial-gradient(50% 50% at 50% 50%, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.51) 100%)";

const CONTENT = {
    title: "About The Enaara Developers",
    titleHighlights: ["Enaara"],
    paragraphs: [
        "Enaara Developers is a Pakistan-based real estate development company specializing in retail, hospitality, commercial, and office developments across prime urban locations.",
        "The company is recognized for its disciplined development approach, focus on execution, and commitment to delivering projects that contribute meaningful long-term value to the urban landscape. With operational and delivered developments within its portfolio, Enaara Developers continues to position itself as a developer focused on credibility, quality and purposeful urban growth.",
    ],
};

export default function AboutSection() {
    return (
        <section className="mx-auto max-w-[95%] py-10 lg:max-w-[90%] lg:py-[8vw]">
            <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-[5vw]">
                <div className="relative w-full shrink-0 lg:w-1/2">
                    <ParallaxImage
                        src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&auto=format&fit=crop&q=80"
                        alt="Enaara team in a meeting"
                        className="aspect-4/3 w-full border border-primary lg:-ml-1"
                        sizes="(max-width: 1024px) 100vw, 45vw"
                    />
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{ background: IMAGE_OVERLAY }}
                        aria-hidden="true"
                    />
                </div>

                <div className="w-full lg:w-1/2 lg:pt-[1vw] lg:pr-[5vw]">
                    <ScrollRevealText
                        as="h2"
                        text={CONTENT.title}
                        highlightWords={CONTENT.titleHighlights}
                        className="mb-4! lg:mb-[2vw]!"
                    />

                    {CONTENT.paragraphs.map((paragraph, index) => (
                        <ScrollRevealText
                            key={paragraph}
                            as="p"
                            text={paragraph}
                            className={index > 0 ? "mt-4! lg:mt-[1.5vw]!" : undefined}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
