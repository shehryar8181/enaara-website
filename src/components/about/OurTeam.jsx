import Image from "next/image";
import ScrollRevealText from "../ui/ScrollRevealText";

const TEAM_MEMBERS = [
    { name: "Lorem Ipsum", role: "Chief Executive Officer", image: "/about-section.png" },
    { name: "Lorem Ipsum", role: "Chief Executive Officer", image: "/hotel-2.png" },
    { name: "Lorem Ipsum", role: "Chief Executive Officer", image: "/result.png" },
    { name: "Lorem Ipsum", role: "Chief Executive Officer", image: "/msl-2.png" },
    { name: "Lorem Ipsum", role: "Chief Executive Officer", image: "/msr-1.png" },
];

function TeamCard({ member }) {
    return (
        <article className="w-56 shrink-0 sm:w-64 lg:w-[19vw]">
            <div className="relative h-64 w-full overflow-hidden sm:h-72 lg:h-[20vw] lg:min-h-[240px]">
                <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 17vw"
                />
            </div>
            <h5 className="mt-3! text-base! font-semibold text-white! lg:mt-[0.7vw]! lg:text-[1.2vw]!">
                {member.name}
            </h5>
            <p className="mt-1! text-sm! lg:mt-[0.3vw]! lg:text-[0.95vw]!">{member.role}</p>
        </article>
    );
}

const MARQUEE_MEMBERS = [...TEAM_MEMBERS, ...TEAM_MEMBERS];

export default function OurTeam() {
    return (
        <section className="overflow-hidden pt-10 pb-10 lg:pt-[10vw] lg:pb-[5vw]">
            <div className="mx-auto max-w-[95%] lg:max-w-[90%]">
                <h2 className="mb-4! leading-[95%]! lg:mb-[1.5vw]!">
                    <ScrollRevealText text="People Behind the" as="span" className="block" />
                    <ScrollRevealText
                        text="Developments"
                        as="span"
                        className="block"
                        highlightWords={["Developments"]}
                    />
                </h2>

                <ScrollRevealText
                    as="p"
                    text="At Enaara Developers, people remain central to the company's long-term vision and development philosophy."
                    className="lg:max-w-[62vw] lg:text-[1vw]!"
                />
                <ScrollRevealText
                    as="p"
                    text="As the company expands its portfolio, it remains committed to creating opportunities for individuals seeking to contribute to purposeful and impactful development projects."
                    className="mt-4! lg:mt-[1.2vw]! lg:max-w-[62vw] lg:text-[1vw]!"
                />
            </div>

            <div className="mt-8 overflow-hidden pb-2 lg:mt-[3.5vw] lg:pb-[0.5vw]">
                <div className="team-marquee-track ms-[5%] flex w-max gap-4 lg:gap-[2vw]">
                    {MARQUEE_MEMBERS.map((member, index) => (
                        <TeamCard key={`${member.name}-${index}`} member={member} />
                    ))}
                </div>
            </div>
        </section>
    );
}
