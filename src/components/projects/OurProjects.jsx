import Button from "../ui/Button";
import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";
import { PROJECTS } from "@/lib/projects";

function ProjectContent({ slug, title, description, className = "" }) {
    return (
        <div className={className}>
            <h3 className="mb-0 font-bold">
                <ScrollRevealText text={title[0]} as="span" className="block" />
                <ScrollRevealText text={title[1]} as="span" className="block" />
            </h3>
            <ScrollRevealText
                as="p"
                text={description}
                className="mb-4! mt-2! lg:mb-[1vw]! lg:mt-[0.5vw]!"
            />
            <Button variant="primary" href={`/projects/${slug}`}>
                Read More
            </Button>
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
                sizes="(max-width: 1024px) 80vw, 55vw"
            />
            {overlayImage ? (
                <div
                    className={`absolute top-[50%] right-0 h-36 w-[65%] sm:h-44 lg:h-[25vw] lg:w-[45vw] ${reversed ? "lg:right-[-69%] lg:left-auto" : "lg:left-[-67%]"
                        }`}
                >
                    <ParallaxImage
                        src={overlayImage}
                        alt=""
                        speed={20}
                        className="h-full w-full"
                        sizes="(max-width: 1024px) 65vw, 45vw"
                    />
                </div>
            ) : null}
        </div>
    );
}

export default function OurProjects() {
    return (
        <section className="mx-auto overflow-hidden">
            <div className="mx-auto flex max-w-[90%] items-center justify-between gap-[5vw]">
                <div className="max-w-1/3">
                    <h2 className="mb-0 font-bold">
                        <span>Our</span> Projects
                    </h2>
                    <p className="mb-[1vw]! mt-[0.5vw]! opacity-60">
                        Each project is developed as a dedicated destination — combining functional planning with architectural clarity and long-term commercial value.
                    </p>
                </div>

                <p className="max-w-[45%] text-[1.4vw]!">
                    Enaara Developers&apos; portfolio reflects a commitment to quality execution, strategic planning, and long-term urban relevance across multiple real estate sectors.
                </p>
            </div>

            <article className="mx-auto mt-18 flex max-w-[95%] flex-col gap-6 lg:mx-0 lg:mt-[5vw] lg:ml-[7vw] lg:max-w-[95%] lg:flex-row lg:gap-[3vw]">
                <div className="hidden w-px shrink-0 self-stretch bg-primary lg:block" aria-hidden="true" />

                <div>
                    {PROJECTS.map((project, index) => {
                        const reversed = index % 2 === 1;
                        const isLast = index === PROJECTS.length - 1;

                        return (
                            <div
                                key={project.slug}
                                className={`flex flex-col gap-6 lg:flex-row lg:gap-[3vw] lg:mt-[2vw] ${isLast ? "mb-16 lg:mb-[8vw]" : "mb-20 lg:mb-[15vw]"
                                    }`}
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
                        <Button variant="primary" href="/projects">
                            View all Projects
                        </Button>
                    </div>
                </div>
            </article>
        </section>
    );
}
