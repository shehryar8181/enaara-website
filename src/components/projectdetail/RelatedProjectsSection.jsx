import Button from "../ui/Button";
import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";
import { getRelatedProjects } from "@/lib/projects";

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
                    className={`absolute top-[50%] right-0 h-36 w-[65%] sm:h-44 lg:h-[25vw] lg:w-[45vw] ${
                        reversed ? "lg:right-[-69%] lg:left-auto" : "lg:left-[-67%]"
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

export default function RelatedProjectsSection({ project }) {
    const relatedProjects = getRelatedProjects(project.slug);

    if (!relatedProjects.length) {
        return null;
    }

    return (
        <section className="mx-auto overflow-hidden pb-10 pt-10 lg:pb-[10vw] lg:pt-[10vw]">
            <div className="mx-auto max-w-[95%] lg:max-w-[90%]">
                <ScrollRevealText
                    as="h2"
                    text="Related Projects"
                    highlightWords={["Related"]}
                    className="mb-0 font-bold"
                />
                <ScrollRevealText
                    as="p"
                    text="Explore more developments from the Enaara portfolio."
                    className="mb-0! mt-2! opacity-60 lg:mt-[0.5vw]!"
                />
            </div>

            <article className="mx-auto mt-10 flex max-w-[95%] flex-col gap-6 lg:mx-0 lg:mt-[5vw] lg:ml-[7vw] lg:max-w-[95%] lg:flex-row lg:gap-[3vw]">
                <div className="hidden w-px shrink-0 self-stretch bg-primary lg:block" aria-hidden="true" />

                <div>
                    {relatedProjects.map((relatedProject, index) => {
                        const reversed = index % 2 === 1;
                        const isLast = index === relatedProjects.length - 1;

                        return (
                            <div
                                key={relatedProject.slug}
                                className={`flex flex-col gap-6 lg:flex-row lg:gap-[3vw] lg:mt-[2vw] ${
                                    isLast ? "mb-0" : "mb-20 lg:mb-[15vw]"
                                }`}
                            >
                                <ProjectContent
                                    {...relatedProject}
                                    className={reversed ? "lg:order-2" : undefined}
                                />
                                <ProjectImages
                                    {...relatedProject}
                                    reversed={reversed}
                                    className={reversed ? "lg:order-1" : undefined}
                                />
                            </div>
                        );
                    })}
                </div>
            </article>
        </section>
    );
}
