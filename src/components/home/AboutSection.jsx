import Button from "../ui/Button";
import Image from "next/image";

export default function AboutSection() {
    return (
        <section className="container mx-auto max-w-[95%] lg:max-w-[90%] pt-25 lg:pt-[10vw] relative">
            <div className="flex flex-col lg:flex-row items-center justify-center lg:gap-[15vw] gap-10">
                <div className="absolute top-[58%] lg:top-[38.5vw] -translate-y-1/2 left-0 lg:left-[18vw]">
                    <h2 className="font-bold mb-0">
                        About The <br /> <span>Enaara</span> Group
                    </h2>
                    <p className="mb-4! mt-2! lg:mb-[1vw]! lg:mt-[0.5vw]!">Illuminating Value. Defining Form.</p>
                    <Button variant="primary">Read More</Button>
                </div>

                <div className="max-w-[70%] lg:max-w-[50vw] ml-26 lg:ml-[30vw]">
                    <Image src="/about-section.png" alt="About Image" width={500} height={500} className="w-full h-full lg:w-[35vw] lg:h-[35vw] object-cover mb-[2vw]!" />
                    <p>
                        Enaara Developers is a real estate development company committed to delivering high quality developments across prime urban locations. With a disciplined approach to planning and execution, Enaara focuses on creating retail, hospitality, commercial, and office projects that meet real market needs
                    </p>
                    <br />
                    <p>
                        The company’s growing portfolio reflects a clear commitment to delivery, not speculation, with operational and delivered developments that demonstrate long-term value and credibility.
                    </p>
                </div>
            </div>
        </section>
    );
}