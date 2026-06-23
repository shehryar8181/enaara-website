import Button from "../ui/Button";
import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";

const PROJECTS = [
    {
        slug: "madison-square-rawalpindi",
        title: ["Madison", "Square Mall Rawalpindi"],
        description:
            "Madison Square Mall Rawalpindi is an operational retail shopping mall located in Saddar Rawalpindi, one of the city's busiest and most commercially active districts.",
        image: "/msr-1.png",
        overlayImage: "/msr-2.png",
    },
    {
        slug: "madison-square-lahore",
        title: ["Madison", "Square Mall Lahore"],
        description:
            "Madison Square Lahore is a delivered hospitality and commercial development designed to offer a refined urban experience through thoughtfully planned hospitality spaces and designer commercial retail.",
        image: "/msl-3.png",
        overlayImage: "/msl-2.png",
    },
    {
        slug: "madison-square-central",
        title: ["Madison", "Square Central"],
        description:
            "Madison Square Central is a commercial office development designed to support evolving workplace and business requirements within an urban professional environment.",
        image: "/offices-1.png",
        overlayImage: "/offices-6.png",
    },
];

function ProjectContent({ slug, title, description, className = "" }) {
    return (
        <div className={className}>
            <h3 className="font-bold mb-0">
                <ScrollRevealText text={title[0]} as="span" className="block" />
                <ScrollRevealText text={title[1]} as="span" className="block" />
            </h3>
            <ScrollRevealText
                as="p"
                text={description}
                className="mb-4! mt-2! lg:mb-[1vw]! lg:mt-[0.5vw]!"
            />
            <Button variant="primary" href={`/projects/${slug}`}>Read More</Button>
        </div>
    );
}

function ProjectImages({ image, overlayImage, title, reversed = false, className = "" }) {
    const alt = title.join(" ");

    return (
        <div className={`relative w-full pb-16 lg:w-auto lg:pb-0 ${className}`}>
            <ParallaxImage
                src={image}
                alt={alt}
                className="h-56 w-[80%] sm:h-72 lg:h-[40vw] lg:w-[53.3vw]"
                // sizes="(max-width: 1024px) 50vw, 35vw"
            />
            <div
                className={`absolute top-[50%] right-0 h-36 w-[65%] sm:h-44 lg:h-[25vw] lg:w-[45vw] ${reversed ? "lg:right-[-69%] lg:left-auto" : "lg:left-[-67%]"
                    }`}
            >
                <ParallaxImage
                    src={overlayImage}
                    alt=""
                    speed={20}
                    className="h-full w-full"
                    // sizes="(max-width: 1024px) 65vw, 45vw"
                />
            </div>
        </div>
    );
}

export default function ProjectSection() {
    return (
        <section className="mx-auto overflow-hidden">
            <div className="max-w-[95%] lg:max-w-[90%] mx-auto">
                <h2 className="font-bold mb-0">
                    <ScrollRevealText
                        text="Enaara’s developments"
                        as="span"
                        highlightWords={["Enaara’s"]}
                    />
                </h2>
                <ScrollRevealText
                    as="p"
                    text="Enaara Developers’ portfolio includes thoughtfully planned developments across key sectors of real estate."
                    className="mb-[1vw]! mt-[0.5vw]!"
                />
            </div>

            <article className="flex flex-col gap-6 max-w-[95%] lg:max-w-[95%] mx-auto mt-18 lg:mx-0 lg:flex-row lg:gap-[3vw] lg:ml-[7vw] lg:mt-[5vw]">
                <div className="hidden lg:block w-px shrink-0 self-stretch bg-primary" aria-hidden="true" />

                <div>
                    {PROJECTS.map((project, index) => {
                        const reversed = index % 2 === 1;
                        const isLast = index === PROJECTS.length - 1;

                        return (
                            <div
                                key={project.slug}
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
                        <Button variant="primary" href="/projects">View all Projects</Button>
                    </div>
                </div>
            </article>
        </section>
    );
}
