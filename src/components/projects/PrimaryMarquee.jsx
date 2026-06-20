import Image from "next/image";

const MARQUEE_ITEMS = [
    { src: "/msr-logo.svg", alt: "MSR logo" },
    { src: "/msl-logo.svg", alt: "MSL logo" },
    { src: "/hotel-logo.svg", alt: "Hotel logo" },
    { src: "/msr-logo.svg", alt: "MSR logo" },
    { src: "/msl-logo.svg", alt: "MSL logo" },
    { src: "/hotel-logo.svg", alt: "Hotel logo" },
    { src: "/msr-logo.svg", alt: "MSR logo" },
    { src: "/msl-logo.svg", alt: "MSL logo" },
    { src: "/hotel-logo.svg", alt: "Hotel logo" },
];

const LOOPED_ITEMS = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

export default function PrimaryMarquee() {
    return (
        <section className="my-10 overflow-hidden bg-primary py-4 lg:my-[5vw] lg:py-[1.5vw]">
            <div className="primary-marquee-track flex w-max items-center gap-4 lg:gap-[2vw]">
                {LOOPED_ITEMS.map((item, index) => (
                    <div key={`${item.src}-${index}`} className="flex items-center gap-4 lg:gap-[2vw]">
                        <Image
                            src={item.src}
                            alt={item.alt}
                            width={170}
                            height={50}
                            className="h-8 w-auto min-h-[26px] sm:h-9 lg:h-[4vw]"
                        />
                        <Image
                            src="/star.svg"
                            alt=""
                            width={16}
                            height={16}
                            className="h-2.5 w-2.5 min-h-[10px] min-w-[10px] lg:h-[0.9vw] lg:w-[0.9vw]"
                            aria-hidden="true"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
