import Image from "next/image";
import Button from "../ui/Button";

export default function CareerCtaSection() {
    return (
        <section className="mx-auto max-w-[90%] pt-[10vw]">
            <div className="relative bg-primary">
                <div className="flex items-stretch">
                    <div className="flex flex-col justify-center gap-[1.5vw] p-[4vw] max-w-1/2">
                        <h2 className="mb-0! text-black! font-bold! text-[3vw]!">
                            Ready to Be Part of Something Lasting?
                        </h2>

                        <p className="max-w-[90%] text-black/70!">
                            Reach out to the Enaara Developers team and tell us how you can contribute to our growing portfolio of urban developments.
                        </p>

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

                    <div className="absolute bottom-0 right-[6vw] h-[35vw] w-[25vw]">
                        <Image
                            src="/career-cta.png"
                            alt="Professional ready to connect with Enaara Developers"
                            fill
                            className="object-contain object-bottom"
                            sizes="40vw"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
