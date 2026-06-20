import Link from "next/link";
import ParallaxImage from "../ui/ParallaxImage";
import ScrollRevealText from "../ui/ScrollRevealText";
import { getAllNewsArticles } from "@/lib/news";

function NewsCard({ article }) {
    return (
        <Link href="/news-events" className="group flex flex-col transition-opacity hover:opacity-80">
            <ParallaxImage
                src={article.image}
                alt={article.title}
                className="mb-4 aspect-3/2 w-full lg:mb-[1vw]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 22vw"
            />

            <ScrollRevealText
                as="p"
                text={article.date}
                className="mb-2! text-xs text-white/55! lg:mb-[0.6vw]! lg:text-[0.85vw]!"
            />

            <ScrollRevealText
                as="h5"
                text={article.title}
                className="mb-2! text-base font-medium! leading-[130%]! text-white! lg:mb-[0.6vw]! lg:text-[1.05vw]!"
            />

            <ScrollRevealText
                as="p"
                text={article.summary}
                className="text-sm! leading-[140%]! text-white/55! lg:text-[0.9vw]!"
            />
        </Link>
    );
}

export default function NewsGridSection() {
    const articles = getAllNewsArticles();

    return (
        <section className="mx-auto max-w-[95%] pb-10 pt-8 lg:max-w-[90%] lg:pb-[10vw] lg:pt-[5vw]">
            <ScrollRevealText
                as="h2"
                text="Latest News and Insights"
                highlightWords={["Latest"]}
                className="mb-0 font-bold"
            />

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-[4vw] lg:grid-cols-4 lg:gap-[1.5vw]">
                {articles.map((article) => (
                    <NewsCard key={article.slug} article={article} />
                ))}
            </div>
        </section>
    );
}
