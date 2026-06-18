import Image from "next/image";
import Button from "../ui/Button";

export default function LatestFromSection() {
    return (
        <section className="mx-auto max-w-[90%] py-[10vw]">
            <div className="flex items-center gap-[5vw]">
                <div className="w-1/2 shrink-0">
                    <div className="relative aspect-3/2 w-full overflow-hidden">
                        <Image
                            src="/msr-2.png"
                            alt="Enaara Developers latest news"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 45vw"
                        />
                    </div>
                </div>

                <div className="w-1/2 pr-[3vw]">
                    <h2 className="mb-[2vw]! font-normal! leading-[115%]!">
                        Latest From <br />
                        Enaara Developers
                    </h2>

                    <p>
                        Explore the latest updates, project milestones, activations, and corporate announcements from Enaara Developers and its growing portfolio of developments.
                    </p>

                    <p className="mt-[1.5vw]!">
                        This section serves as a centralized platform covering development updates, brand collaborations, project milestones, corporate announcements, newsletter releases, and activation highlights.
                    </p>

                    <div className="mt-[2vw]">
                        <Button variant="outline" showIcon={false} className="px-0!">
                            Read More
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
