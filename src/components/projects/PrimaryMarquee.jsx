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
        <section className="bg-primary py-[1.5vw] overflow-hidden my-[5vw]">
            <div className="primary-marquee-track flex w-max items-center gap-[2vw]">
                {LOOPED_ITEMS.map((item, index) => (
                    <div key={`${item.src}-${index}`} className="flex items-center gap-[2vw]">
                        <Image
                            src={item.src}
                            alt={item.alt}
                            width={170}
                            height={50}
                            className="h-[4vw] w-auto min-h-[26px]"
                        />
                        <Image
                            src="/star.svg"
                            alt=""
                            width={16}
                            height={16}
                            className="h-[0.9vw] w-[0.9vw] min-h-[10px] min-w-[10px]"
                            aria-hidden="true"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
