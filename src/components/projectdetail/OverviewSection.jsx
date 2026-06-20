import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";

export default function OverviewSection({ project }) {
    const alt = project.title.join(" ");

    return (
        <section className="mx-auto max-w-[95%] py-10 lg:max-w-[90%] lg:py-[10vw]">
            <div className="text-center">
                {project.overview.map((paragraph, index) => (
                    <ScrollRevealText
                        key={paragraph}
                        as="h4"
                        text={paragraph}
                        className={`font-normal! leading-[145%]! text-secondary! ${index > 0 ? "mt-4! lg:mt-[2vw]!" : ""
                            }`}
                    />
                ))}
            </div>

            <ParallaxImage
                src={project.overviewImage}
                alt={alt}
                priority
                className="mx-auto mt-8 h-76 w-full sm:h-92 lg:mt-[5vw] lg:h-[42vw]"
                sizes="(max-width: 1024px) 100vw, 90vw"
            />
        </section>
    );
}
