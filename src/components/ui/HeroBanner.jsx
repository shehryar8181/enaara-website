"use client";

import AnimatedText from "@/components/ui/AnimatedText";
import { usePreloader } from "@/providers/PreloaderProvider";

const OVERLAY_GRADIENT =
    "linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0.55) 50.48%, #000000 100%)";

const TEXT_COLUMNS = [
    {
        key: "title",
        as: "h1",
        className: "mb-4 lg:mb-[1vw]",
        width: "w-full max-w-xl lg:max-w-[40vw]",
    },
    {
        key: "description",
        as: "p",
        className: "text-[16px]! lg:text-[1.3vw]!",
        width: "w-full max-w-xl lg:max-w-[40vw]",
    },
];

export default function HeroBanner({
    image,
    title,
    description,
    highlightWords = [],
    className = "",
}) {
    const { isPreloaderComplete } = usePreloader();
    const content = { title, description };

    return (
        <section className={`other-banners relative h-svh w-full overflow-hidden ${className}`.trim()}>
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${image}')` }}
                aria-hidden="true"
            />

            <div
                className="absolute inset-0"
                style={{ background: OVERLAY_GRADIENT }}
                aria-hidden="true"
            />

            <div className="relative z-10 mx-auto flex h-full max-w-[95%] flex-col justify-center pb-6 lg:max-w-[90%] lg:justify-end lg:pb-[3vw]">
                {TEXT_COLUMNS.map(({ key, as, className, width }) => {
                    const text = content[key];
                    if (!text) return null;

                    return (
                        <div key={key} className={width}>
                            <AnimatedText
                                as={as}
                                className={className}
                                text={text}
                                highlightWords={key === "title" ? highlightWords : []}
                                isActive={isPreloaderComplete}
                            />
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
