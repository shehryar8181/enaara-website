import ProjectMap from "./ProjectMap";
import ScrollRevealText from "../ui/ScrollRevealText";

export default function HighlightsSection({ project }) {
    const { highlights } = project;

    if (!highlights) {
        return null;
    }

    return (
        <section className="relative h-screen min-h-128 w-full overflow-hidden">
            <ProjectMap coordinates={highlights.coordinates} />

            <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 mx-auto flex max-w-[95%] -translate-y-1/2 px-4 lg:max-w-[90%] lg:px-0">
                <div className="flex w-full flex-col justify-center bg-black p-4 lg:w-[40%] lg:p-[4vw]">
                    <ScrollRevealText
                        as="h2"
                        text="Project Highlights"
                        highlightWords={["Project"]}
                        className="mb-0 font-normal!"
                    />

                    <ul className="mt-4 list-none p-0 lg:mt-[3vw]">
                        {highlights.items.map((item) => (
                            <li
                                key={item.label}
                                className="flex items-center gap-1 border-b border-white/15 py-2.5 lg:gap-[0.3vw] lg:py-[1.1vw]"
                            >
                                <ScrollRevealText
                                    as="p"
                                    text={`${item.label}:`}
                                    className="shrink-0 text-sm lg:text-[1vw]"
                                />
                                <ScrollRevealText
                                    as="p"
                                    text={item.value}
                                    className="text-sm text-secondary! lg:text-[1vw]"
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
