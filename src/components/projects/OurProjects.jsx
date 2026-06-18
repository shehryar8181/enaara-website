import Image from "next/image";
import Button from "../ui/Button";
import { PROJECTS } from "@/lib/projects";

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

export default function OurProjects() {
    return (
        <section className="mx-auto overflow-hidden">
            <div className="max-w-[90%] mx-auto flex items-center justify-between gap-[5vw]">
                <div className="max-w-1/3">
                    <h2 className="font-bold mb-0">
                        <span>Our</span> Projects
                    </h2>
                    <p className="mb-[1vw]! mt-[0.5vw]! opacity-60">
                        Each project is developed as a dedicated destination — combining functional planning with architectural clarity and long-term commercial value.
                    </p>
                </div>

                <p className="text-[1.4vw]! max-w-[45%]">
                    Enaara Developers&apos; portfolio reflects a commitment to quality execution, strategic planning, and long-term urban relevance across multiple real estate sectors.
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
                                key={project.slug}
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
                        <Button variant="primary" href="/projects">
                            View all Projects
                        </Button>
                    </div>
                </div>
            </article>
        </section>
    );
}
