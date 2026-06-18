import Image from "next/image";
import { getAllNewsArticles } from "@/lib/news";

function NewsCard({ article }) {
    return (
        <article className="flex flex-col">
            <div className="relative mb-[1vw] aspect-3/2 w-full overflow-hidden">
                <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 22vw"
                />
            </div>

            <p className="mb-[0.6vw]! text-[0.85vw]! text-white/55!">
                {article.date}
            </p>

            <h5 className="mb-[0.6vw]! text-[1.05vw]! leading-[130%]! font-medium! text-white!">
                {article.title}
            </h5>

            <p className="text-[0.9vw]! leading-[140%]! text-white/55!">
                {article.summary}
            </p>
        </article>
    );
}

export default function NewsGridSection() {
    const articles = getAllNewsArticles();

    return (
        <section className="mx-auto max-w-[90%] pb-[10vw] pt-[5vw]">
            <h2 className="mb-0 font-bold">
                Latest News and Insights
            </h2>

            <div className="mt-[4vw] grid grid-cols-4 gap-[1.5vw]">
                {articles.map((article) => (
                    <NewsCard key={article.slug} article={article} />
                ))}
            </div>
        </section>
    );
}
