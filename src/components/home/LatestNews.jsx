import Image from "next/image";
import Button from "../ui/Button";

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

export default function LatestNews() {
    return (
        <section className="pt-[10vw]">
            <div className="flex items-center justify-between mx-auto max-w-[90%]">
                <h2 className="font-bold mb-0">
                    <span>Latest</span> News & Insights
                </h2>
                <Button variant="primary">Read More</Button>
            </div>

            <div className="mt-[3vw] flex gap-[2.5vw] items-stretch mr-[10vw]">
                <div className="relative w-[64%] border border-primary">
                    <Image src="/msr-2.png" alt="Latest News" width={1000} height={700} className="w-full h-[32vw] object-cover" />
                    <div
                        className="absolute bottom-0 left-0 w-full h-full flex flex-col justify-end p-[2vw]"
                        style={{
                            background: "linear-gradient(360deg, #000000 0%, rgba(0, 0, 0, 0.92) 37.98%, rgba(0, 0, 0, 0) 93.27%)",
                        }}
                    >
                        <h4 className="font-light! mb-0 text-primary">
                            The Aurora Sky-Gardens: Reaching Structural Completion in The Financial District
                        </h4>
                        <p className="mb-[1vw]! mt-[0.5vw]!">
                            Marking a new era for sustainable luxury, our flagship development has topped out. Featurin...
                        </p>
                        <div>
                            <Button variant="outline" showIcon={false} className="px-1!">
                                Read More
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="w-[36%] flex flex-col justify-between">
                    {sideNews.map((item) => (
                        <article key={item.id} className="pl-[2vw] border-l border-primary/70 py-[0.3vw]">
                            <p className="text-primary! text-[0.85vw] mb-[0.9vw]!">{item.category}</p>
                            <h5 className="mb-[0.8vw]! leading-[1.15] text-[1.2vw] font-normal text-secondary">
                                {item.title}
                            </h5>
                            <p className="text-white/55! text-[1vw]">{item.date}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}