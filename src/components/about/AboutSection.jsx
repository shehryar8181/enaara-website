import Image from "next/image";

export default function AboutSection() {
    return (
        <section className="py-[8vw]">
            <div className="flex items-center gap-[5vw]">
                <div className="w-1/2 shrink-0">
                    <div className="relative aspect-4/3 w-full overflow-hidden border border-primary -ml-1">
                        <Image
                            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&auto=format&fit=crop&q=80"
                            alt="Enaara team in a meeting"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 45vw"
                        />
                        <div
                            className="absolute inset-0"
                            style={{
                                background: "radial-gradient(50% 50% at 50% 50%, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.51) 100%)",
                            }}
                            aria-hidden="true"
                        />
                    </div>
                </div>

                <div className="w-1/2 pt-[1vw] pr-[5vw]">
                    <h2 className="mb-[2vw]!">
                        About The <span>Enaara</span> Developers
                    </h2>

                    <p>
                        Enaara Developers is a Pakistan-based real estate development company specializing in retail, hospitality, commercial, and office developments across prime urban locations.
                    </p>

                    <p className="mt-[1.5vw]!">
                        The company is recognized for its disciplined development approach, focus on execution, and commitment to delivering projects that contribute meaningful long-term value to the urban landscape. With operational and delivered developments within its portfolio, Enaara Developers continues to position itself as a developer focused on credibility, quality and purposeful urban growth.
                    </p>
                </div>
            </div>
        </section>
    );
}
