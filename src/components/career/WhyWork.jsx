const WHY_WORK_ITEMS = [
    {
        title: "Purposeful Work",
        description:
            "Every role contributes directly to the planning, execution, and long-term success of real urban developments.",
    },
    {
        title: "Professional Growth",
        description:
            "Enaara invests in professionals who are accountable, collaborative, and committed to excellence.",
    },
    {
        title: "Growing Portfolio",
        description:
            "As the company expands, team members have the opportunity to grow alongside a developing organization.",
    },
    {
        title: "Clear Values",
        description:
            "Credibility, execution, and long-term thinking define how Enaara Developers approaches work and people alike.",
    },
];

const STAGGER_OFFSETS = [
    "mt-[2.5vw]",
    "mt-[5vw]",
    "mt-[3vw]",
    "mt-0",
];

export default function WhyWork() {
    return (
        <section className="mx-auto max-w-[90%] py-[10vw]">
            <h2 className="mb-0 font-bold">
                Why <span>Work</span> With Us ?
            </h2>

            <div className="mt-[5vw] flex items-start gap-[1.2vw]">
                {WHY_WORK_ITEMS.map((item, index) => (
                    <article
                        key={item.title}
                        className={`flex flex-col h-[18vw] justify-between border border-primary/80 p-[2vw] ${STAGGER_OFFSETS[index]}`}
                    >
                        <h4 className="mb-[1vw]! font-medium! text-white!">
                            {item.title}
                        </h4>
                        <p className="text-[0.95vw]! leading-[145%]!">
                            {item.description}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}
