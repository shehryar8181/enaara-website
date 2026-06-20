import Image from "next/image";
import Button from "../ui/Button";
import ScrollRevealText from "../ui/ScrollRevealText";

export default function CareerCtaSection() {
    return (
        <section className="mx-auto max-w-[95%] pt-10 lg:max-w-[90%] lg:pt-[10vw]">
            <div className="relative bg-primary pb-56 sm:pb-64 lg:pb-0">
                <div className="flex flex-col lg:flex-row lg:items-stretch">
                    <div className="flex w-full max-w-full flex-col justify-center gap-4 p-6 lg:max-w-1/2 lg:gap-[1.5vw] lg:p-[4vw]">
                        <h2 className="mb-0! font-bold! text-[28px]! text-black! sm:text-[32px]! lg:text-[3vw]!">
                            <ScrollRevealText
                                text="Ready to Be Part of"
                                as="span"
                                className="block"
                                highlightClassName="text-black"
                            />
                            <ScrollRevealText
                                text="Something Lasting?"
                                as="span"
                                className="block"
                                highlightClassName="text-black"
                            />
                        </h2>

                        <ScrollRevealText
                            as="p"
                            text="Reach out to the Enaara Developers team and tell us how you can contribute to our growing portfolio of urban developments."
                            className="max-w-full text-black/70! lg:max-w-[90%]"
                            highlightClassName="text-black"
                        />

                        <div>
                            <Button
                                variant="secondary"
                                href="/contact"
                                className="bg-black! text-white!"
                            >
                                CONTACT US
                            </Button>
                        </div>
                    </div>

                    <div className="absolute bottom-0 right-1/2 h-52 w-44 translate-x-1/2 sm:h-60 sm:w-52 lg:right-[6vw] lg:h-[35vw] lg:w-[25vw] lg:translate-x-0">
                        <Image
                            src="/career-cta.png"
                            alt="Professional ready to connect with Enaara Developers"
                            fill
                            className="object-contain object-bottom"
                            sizes="(max-width: 1024px) 50vw, 25vw"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
