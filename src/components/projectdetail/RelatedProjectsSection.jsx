import Image from "next/image";
import Button from "../ui/Button";
import { getRelatedProjects } from "@/lib/projects";

function ProjectContent({ slug, title, description }) {
    return (
        <div>
            <h3 className="font-bold mb-0">
                {title[0]} <br /> {title[1]}
            </h3>
            <p className="mb-[1vw]! mt-[0.5vw]!">{description}</p>
            <Button variant="primary" href={`/projects/${slug}`}>
                Read More
            </Button>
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

export default function RelatedProjectsSection({ project }) {
    const relatedProjects = getRelatedProjects(project.slug);

    if (!relatedProjects.length) {
        return null;
    }

    return (
        <section className="mx-auto overflow-hidden pb-[10vw] pt-[10vw]">
            <div className="mx-auto max-w-[90%]">
                <h2 className="mb-0 font-bold">
                    <span>Related</span> Projects
                </h2>
                <p className="mb-0! mt-[0.5vw]! opacity-60">
                    Explore more developments from the Enaara portfolio.
                </p>
            </div>

            <article className="ml-[7vw] mt-[5vw] flex gap-[3vw]">
                <div className="w-px shrink-0 self-stretch bg-primary" aria-hidden="true" />

                <div>
                    {relatedProjects.map((relatedProject, index) => {
                        const reversed = index % 2 === 1;
                        const isLast = index === relatedProjects.length - 1;

                        return (
                            <div
                                key={relatedProject.slug}
                                className={`mt-[2vw] flex gap-[3vw] ${isLast ? "" : "mb-[15vw]"}`}
                            >
                                {reversed ? (
                                    <>
                                        <ProjectImages {...relatedProject} reversed />
                                        <ProjectContent {...relatedProject} />
                                    </>
                                ) : (
                                    <>
                                        <ProjectContent {...relatedProject} />
                                        <ProjectImages {...relatedProject} />
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            </article>
        </section>
    );
}
