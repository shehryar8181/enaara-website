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

function ProjectContent({ title, description, className = "" }) {
    return (
        <div className={className}>
            <h3 className="font-bold mb-0">
                {title[0]} <br /> {title[1]}
            </h3>
            <p className="mb-[1vw]! mt-[0.5vw]!">{description}</p>
            <Button variant="primary">Read More</Button>
        </div>
    );
}

function ProjectImages({ image, overlayImage, title, reversed = false, className = "" }) {
    const alt = title.join(" ");

    return (
        <div className={`relative w-full pb-16 lg:w-auto lg:pb-0 ${className}`}>
            <Image
                src={image}
                alt={alt}
                width={500}
                height={500}
                className="w-[80%] h-56 object-cover sm:h-72 lg:w-[55vw] lg:h-[40vw]"
            />
            <Image
                src={overlayImage}
                alt={alt}
                width={500}
                height={500}
                aria-hidden="true"
                className={`w-[65%] h-36 absolute top-[50%] right-0 object-cover sm:h-44 lg:w-[45vw] lg:h-[25vw] ${
                    reversed ? "lg:right-[-69%] lg:left-auto" : "lg:left-[-67%]"
                }`}
            />
        </div>
    );
}

export default function ProjectSection() {
    return (
        <section className="mx-auto overflow-hidden py-16 lg:py-0">
            <div className="max-w-[90%] lg:max-w-[90%] mx-auto">
                <h2 className="font-bold mb-0">
                    <span>Enaara’s</span> developments
                </h2>
                <p className="mb-[1vw]! mt-[0.5vw]!">
                    Enaara Developers’ portfolio includes thoughtfully planned developments across key sectors of real estate.
                </p>
            </div>

            <article className="flex flex-col gap-6 max-w-[95%] lg:max-w-[95%] mx-auto mt-10 lg:mx-0 lg:flex-row lg:gap-[3vw] lg:ml-[7vw] lg:mt-[5vw]">
                <div className="hidden lg:block w-px shrink-0 self-stretch bg-primary" aria-hidden="true" />

                <div>
                    {PROJECTS.map((project, index) => {
                        const reversed = index % 2 === 1;
                        const isLast = index === PROJECTS.length - 1;

                        return (
                            <div
                                key={index}
                                className={`flex flex-col gap-6 lg:flex-row lg:gap-[3vw] lg:mt-[2vw] ${isLast ? "mb-16 lg:mb-[8vw]" : "mb-20 lg:mb-[15vw]"}`}
                            >
                                <ProjectContent
                                    {...project}
                                    className={reversed ? "lg:order-2" : undefined}
                                />
                                <ProjectImages
                                    {...project}
                                    reversed={reversed}
                                    className={reversed ? "lg:order-1" : undefined}
                                />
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
