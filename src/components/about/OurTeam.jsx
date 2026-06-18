import Image from "next/image";

const TEAM_MEMBERS = [
    { name: "Lorem Ipsum", role: "Chief Executive Officer", image: "/about-section.png" },
    { name: "Lorem Ipsum", role: "Chief Executive Officer", image: "/hotel-2.png" },
    { name: "Lorem Ipsum", role: "Chief Executive Officer", image: "/result.png" },
    { name: "Lorem Ipsum", role: "Chief Executive Officer", image: "/msl-2.png" },
    { name: "Lorem Ipsum", role: "Chief Executive Officer", image: "/msr-1.png" },
];

function TeamCard({ member }) {
    return (
        <article className="w-[19vw] shrink-0">
            <div className="relative h-[20vw] min-h-[240px] w-full overflow-hidden">
                <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 60vw, 17vw"
                />
            </div>
            <h5 className="mt-[0.7vw]! text-white! text-[1.2vw]! font-semibold">{member.name}</h5>
            <p className="mt-[0.3vw]! text-[0.95vw]!">{member.role}</p>
        </article>
    );
}

const MARQUEE_MEMBERS = [...TEAM_MEMBERS, ...TEAM_MEMBERS];

export default function OurTeam() {
    return (
        <section className="pt-[10vw] pb-[5vw] overflow-hidden">
            <div className="mx-auto max-w-[90%]">
                <h2 className="mb-[1.5vw]! leading-[95%]!">
                    People Behind the <br /> <span>Developments</span>
                </h2>

                <p className="max-w-[62vw] text-[1vw]!">
                    At Enaara Developers, people remain central to the company&apos;s long-term vision and
                    development philosophy.
                </p>
                <p className="mt-[1.2vw]! max-w-[62vw] text-[1vw]!">
                    As the company expands its portfolio, it remains committed to creating opportunities for
                    individuals seeking to contribute to purposeful and impactful development projects.
                </p>
            </div>

            <div className="mt-[3.5vw] overflow-hidden pb-[0.5vw]">
                <div className="team-marquee-track flex w-max gap-[2vw] ms-[5%]">
                    {MARQUEE_MEMBERS.map((member, index) => (
                        <TeamCard key={`${member.name}-${index}`} member={member} />
                    ))}
                </div>
            </div>
        </section>
    );
}
