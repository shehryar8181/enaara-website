import Button from "../ui/Button";
import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";

export default function AboutSection() {
    return (
        <section className="container mx-auto max-w-[95%] lg:max-w-[90%] pt-25 lg:pt-[10vw] relative">
            <div className="flex flex-col lg:flex-row items-center justify-center lg:gap-[15vw] gap-10">
                <div className="absolute z-5 top-[50%] lg:top-[38.5vw] -translate-y-1/2 left-0 lg:left-[18vw]">
                    <h2 className="font-bold mb-0">
                        <ScrollRevealText text="About The" as="span" className="block" highlightWords={["About"]}/>
                        <ScrollRevealText
                            text="Enaara Group"
                            as="span"
                            className="block"
                        />
                    </h2>
                    <ScrollRevealText
                        as="p"
                        text="Illuminating Value. Defining Form."
                        className="mb-4! mt-2! lg:mb-[1vw]! lg:mt-[0.5vw]!"
                    />
                    
                    <Button variant="primary" href="/about">Read More</Button>
                </div>

                <div className="max-w-[70%] lg:max-w-[50vw] ml-26 lg:ml-[30vw]">
                    <ParallaxImage
                        src="/about-section.png"
                        alt="About Image"
                        className="mb-[2vw]! aspect-square w-full lg:aspect-auto lg:h-[35vw] lg:w-[35vw]"
                        sizes="(max-width: 1024px) 70vw, 35vw"
                    />
                    <ScrollRevealText
                        as="p"
                        text="Enaara Developers is a real estate development company committed to delivering high quality developments across prime urban locations. With a disciplined approach to planning and execution, Enaara focuses on creating retail, hospitality, commercial, and office projects that meet real market needs"
                    />
                    <br />
                    <ScrollRevealText
                        as="p"
                        text="The company’s growing portfolio reflects a clear commitment to delivery, not speculation, with operational and delivered developments that demonstrate long-term value and credibility."
                    />
                </div>
            </div>
        </section>
    );
}