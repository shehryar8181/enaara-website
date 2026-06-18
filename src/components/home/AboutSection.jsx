import Button from "../ui/Button";
import Image from "next/image";

export default function AboutSection() {
    return (
        <section className="container mx-auto max-w-[90%] pt-[10vw] relative">
            <div className="flex items-center justify-center gap-[15vw]">
                <div className="absolute top-[38.5vw] -translate-y-1/2 left-[18vw]">
                    <h2 className="font-bold mb-0">
                        About The <br /> <span>Enaara</span> Group
                    </h2>
                    <p className="mb-[1vw]! mt-[0.5vw]!">Illuminating Value. Defining Form.</p>
                    <Button variant="primary">Read More</Button>
                </div>

                <div className="max-w-[50vw] ml-[30vw]">
                    <Image src="/about-section.png" alt="About Image" width={500} height={500} className="w-[35vw] h-[35vw] object-cover mb-[2vw]!" />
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