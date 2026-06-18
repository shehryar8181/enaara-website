import Image from "next/image";

export default function OverviewSection({ project }) {
    return (
        <section className="py-[10vw] mx-auto max-w-[90%]">
            <div className="text-center">
                {project.overview.map((paragraph, index) => (
                    <h4
                        key={index}
                        className={`leading-[145%]! text-secondary! font-normal! ${index > 0 ? "mt-[2vw]!" : ""}`}
                    >
                        {paragraph}
                    </h4>
                ))}
            </div>

            <div className="relative mx-auto mt-[5vw] h-[42vw]">
                <Image
                    src={project.overviewImage}
                    alt={project.title.join(" ")}
                    fill
                    className="object-cover"
                    sizes="90vw"
                    priority
                />
            </div>
        </section>
    );
}
