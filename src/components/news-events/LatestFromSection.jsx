import Button from "../ui/Button";
import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";

const CONTENT = {
    paragraphs: [
        "Explore the latest updates, project milestones, activations, and corporate announcements from Enaara Developers and its growing portfolio of developments.",
        "This section serves as a centralized platform covering development updates, brand collaborations, project milestones, corporate announcements, newsletter releases, and activation highlights.",
    ],
};

export default function LatestFromSection() {
    return (
        <section className="mx-auto max-w-[95%] py-10 lg:max-w-[90%] lg:py-[10vw]">
            <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-[5vw]">
                <div className="relative w-full shrink-0 lg:w-1/2">
                    <ParallaxImage
                        src="/msr-2.png"
                        alt="Enaara Developers latest news"
                        className="aspect-3/2 w-full"
                        sizes="(max-width: 1024px) 100vw, 45vw"
                    />
                </div>

                <div className="w-full lg:w-1/2 lg:pr-[3vw]">
                    <h2 className="mb-4! font-normal! leading-[115%]! lg:mb-[2vw]!">
                        <ScrollRevealText text="Latest From" as="span" className="block" />
                        <ScrollRevealText text="Enaara Developers" as="span" className="block" />
                    </h2>

                    {CONTENT.paragraphs.map((paragraph, index) => (
                        <ScrollRevealText
                            key={paragraph}
                            as="p"
                            text={paragraph}
                            className={index > 0 ? "mt-4! lg:mt-[1.5vw]!" : undefined}
                        />
                    ))}

                    <div className="mt-6 lg:mt-[2vw]">
                        <Button variant="outline" showIcon={false} className="px-0!" href="/news-events">
                            Read More
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
