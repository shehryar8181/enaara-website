import Link from "next/link";
import Button from "../ui/Button";
import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";

const FEATURED = {
    title: "The Aurora Sky-Gardens: Reaching Structural Completion in The Financial District",
    excerpt:
        "Marking a new era for sustainable luxury, our flagship development has topped out. Featurin...",
};

const sideNews = [
    {
        id: 1,
        category: "[MARKET INSIGHTS]",
        title: "2026 Global Luxury Outlook: Why Prime Urban Centers Are Outperforming",
        date: "Apr 7, 2026",
    },
    {
        id: 2,
        category: "[MARKET INSIGHTS]",
        title: "2026 Global Luxury Outlook: Why Prime Urban Centers Are Outperforming",
        date: "Apr 7, 2026",
    },
    {
        id: 3,
        category: "[MARKET INSIGHTS]",
        title: "2026 Global Luxury Outlook: Why Prime Urban Centers Are Outperforming",
        date: "Apr 7, 2026",
    },
];

function SideNewsItem({ item }) {
    return (
        <Link href="/news-events" className="block border-l border-primary/70 py-3 pl-4 transition-opacity hover:opacity-80 lg:py-[0.3vw] lg:pl-[2vw]">
            <ScrollRevealText
                as="p"
                text={item.category}
                className="mb-2 text-xs text-primary! lg:mb-[0.9vw]! lg:text-[0.85vw]"
            />
            <ScrollRevealText
                as="h5"
                text={item.title}
                className="mb-2 text-base font-normal leading-[1.15] text-secondary lg:mb-[0.8vw]! lg:text-[1.2vw]"
            />
            <ScrollRevealText
                as="p"
                text={item.date}
                className="text-sm text-white/55! lg:text-[1vw]"
            />
        </Link>
    );
}

export default function LatestNews() {
    return (
        <section className="pt-30 lg:pt-[10vw]">
            <div className="mx-auto flex max-w-[95%] lg:max-w-[90%] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <h2 className="mb-0 font-bold">
                    <ScrollRevealText
                        text="Latest News & Insights"
                        as="span"
                        highlightWords={["Latest"]}
                    />
                </h2>
                <Button variant="primary" href="/news-events">Read More</Button>
            </div>

            <div className="mx-auto mt-8 flex max-w-[95%] flex-col gap-8 lg:mt-[3vw] lg:mr-[10vw] lg:max-w-none lg:flex-row lg:gap-[2.5vw] lg:items-stretch">
                <div className="relative w-full border border-primary lg:w-[64%]">
                    <ParallaxImage
                        src="/msr-2.png"
                        alt="Latest News"
                        className="h-76 w-full sm:h-72 lg:h-[32vw]"
                        sizes="(max-width: 1024px) 100vw, 64vw"
                    />
                    <div
                        className="absolute bottom-0 left-0 z-10 flex h-full w-full flex-col justify-end p-4 lg:p-[2vw]"
                        style={{
                            background:
                                "linear-gradient(360deg, #000000 0%, rgba(0, 0, 0, 0.92) 37.98%, rgba(0, 0, 0, 0) 93.27%)",
                        }}
                    >
                        <ScrollRevealText
                            as="h4"
                            text={FEATURED.title}
                            className="mb-0 font-light! text-primary"
                        />
                        <ScrollRevealText
                            as="p"
                            text={FEATURED.excerpt}
                            className="mb-[1vw]! mt-[0.5vw]!"
                        />
                        <div>
                            <Button variant="outline" showIcon={false} className="px-1!" href="/news-events">
                                Read More
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="flex w-full flex-col justify-between gap-6 lg:w-[36%] lg:gap-0">
                    {sideNews.map((item) => (
                        <SideNewsItem key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}
