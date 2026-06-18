import ProjectMap from "./ProjectMap";

export default function HighlightsSection({ project }) {
    const { highlights } = project;

    if (!highlights) {
        return null;
    }

    return (
        <section className="relative h-screen w-full overflow-hidden">
            <ProjectMap coordinates={highlights.coordinates} />

            <div className="relative top-[50%] -translate-y-1/2 z-10 flex h-fit max-w-[90%] mx-auto pointer-events-none">
                <div className="flex w-[40%] flex-col justify-center bg-black px-[4vw] py-[4vw]">
                    <h2 className="mb-0 font-normal!">
                        <span>Project</span> Highlights
                    </h2>

                    <ul className="mt-[3vw] list-none p-0">
                        {highlights.items.map((item, index) => (
                            <li
                                key={item.label}
                                className={`border-white/15  py-[1.1vw] flex items-center gap-[0.3vw] border-b`}
                            >
                                <p>
                                    {item.label} :
                                </p>
                                <p>
                                    {item.value}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
