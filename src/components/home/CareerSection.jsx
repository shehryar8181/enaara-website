import Image from "next/image";
import Button from "../ui/Button";

export default function CareerSection() {
    return (
        <section className="pt-30 pb-16 lg:pt-[10vw] lg:pb-[8vw]">
            <div className="relative">
                <div className="relative flex h-76 w-full items-stretch sm:h-92 lg:h-[39vw] lg:justify-end">
                    <Image
                        src="/msr-1.png"
                        alt="Career at Enaara Group"
                        width={1400}
                        height={900}
                        className="h-full w-full object-cover lg:w-[65%]"
                    />
                </div>

                <div className="relative z-10 mx-auto mt-0 flex w-full flex-col gap-4 bg-primary p-6 lg:absolute lg:bottom-[-20%] lg:left-[5%] lg:mt-0 lg:w-[50%] lg:gap-[1.5vw] lg:justify-center lg:p-[3.5vw]">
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
                        <Button variant="secondary">APPLY NOW</Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
