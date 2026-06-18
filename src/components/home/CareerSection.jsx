import Image from "next/image";
import Button from "../ui/Button";

export default function CareerSection() {
    return (
        <section className="pt-[10vw] pb-[8vw]">
            <div className="relative">
                <div className="absolute bottom-[-20%] left-[5%] z-10 flex w-[50%] flex-col gap-[1.5vw] justify-center bg-primary p-[3.5vw]">
                    <h2 className="text-black!">
                        Career At <br />
                        Enaara Group
                    </h2>

                    <p className="text-black/85!">
                        Enaara Developers is driven by a team of professionals who bring expertise, accountability, and vision to every project. The leadership and core team play a central role in guiding development strategy and ensuring execution standards are met.
                    </p>

                    <p className="text-black/85!">
                        As Enaara continues to grow, it remains focused on building both strong developments and strong teams.
                    </p>

                    <div>
                        <Button variant="secondary">
                            APPLY NOW
                        </Button>
                    </div>
                </div>

                <div className="relative flex-1 h-[39vw] flex items-center justify-end">
                    <Image
                        src="/msr-1.png"
                        alt="Career at Enaara Group"
                        width={1400}
                        height={900}
                        className="h-full w-[65%] object-cover"
                    />
                </div>
            </div>
        </section>
    );
}
