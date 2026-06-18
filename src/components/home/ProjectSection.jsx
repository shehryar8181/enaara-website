import Image from "next/image";
import Button from "../ui/Button";

const PROJECTS = [
    {
        title: ["Madison", "Square Mall Rawalpindi"],
        description:
            "A fully operational retail shopping mall located in the heart of Saddar, Rawalpindi.",
        image: "/msr-1.png",
        overlayImage: "/msr-2.png",
    },
    {
        title: ["Madison", "Square Mall Rawalpindi"],
        description:
            "A fully operational retail shopping mall located in the heart of Saddar, Rawalpindi.",
        image: "/msl-1.png",
        overlayImage: "/msl-2.png",
    },
    {
        title: ["Madison", "Square Mall Rawalpindi"],
        description:
            "A fully operational retail shopping mall located in the heart of Saddar, Rawalpindi.",
        image: "/hotel-1.png",
        overlayImage: "/hotel-2.png",
    },
];

function ProjectContent({ title, description }) {
    return (
        <div>
            <h3 className="font-bold mb-0">
                {title[0]} <br /> {title[1]}
            </h3>
            <p className="mb-[1vw]! mt-[0.5vw]!">{description}</p>
            <Button variant="primary">Read More</Button>
        </div>
    );
}

function ProjectImages({ image, overlayImage, title, reversed = false }) {
    const alt = title.join(" ");

    return (
        <div className="relative">
            <Image
                src={image}
                alt={alt}
                width={500}
                height={500}
                className="w-[55vw] h-[40vw] object-cover"
            />
            <Image
                src={overlayImage}
                alt={alt}
                width={500}
                height={500}
                aria-hidden="true"
                className={`w-[45vw] h-[25vw] absolute top-[50%] object-cover ${
                    reversed ? "right-[-69%]" : "left-[-67%]"
                }`}
            />
        </div>
    );
}

export default function ProjectSection() {
    return (
        <section className="mx-auto overflow-hidden">
            <div className="max-w-[90%] mx-auto">
                <h2 className="font-bold mb-0">
                    <span>Enaara’s</span> developments
                </h2>
                <p className="mb-[1vw]! mt-[0.5vw]!">
                    Enaara Developers’ portfolio includes thoughtfully planned developments across key sectors of real estate.
                </p>
            </div>

            <article className="flex gap-[3vw] ml-[7vw] mt-[5vw]">
                <div className="w-px shrink-0 self-stretch bg-primary" aria-hidden="true" />

                <div>
                    {PROJECTS.map((project, index) => {
                        const reversed = index % 2 === 1;
                        const isLast = index === PROJECTS.length - 1;

                        return (
                            <div
                                key={index}
                                className={`flex gap-[3vw] mt-[2vw] ${isLast ? "mb-[8vw]" : "mb-[15vw]"}`}
                            >
                                {reversed ? (
                                    <>
                                        <ProjectImages {...project} reversed />
                                        <ProjectContent {...project} />
                                    </>
                                ) : (
                                    <>
                                        <ProjectContent {...project} />
                                        <ProjectImages {...project} />
                                    </>
                                )}
                            </div>
                        );
                    })}

                    <div className="flex items-center justify-center">
                        <Button variant="primary">View all Projects</Button>
                    </div>
                </div>
            </article>
        </section>
    );
}
