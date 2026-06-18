import Image from "next/image";
import Link from "next/link";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Career", href: "/career" },
    { label: "News & Events", href: "/news-events" },
];

const projectLinks = [
    { label: "Madison Square Rawalpindi", href: "/projects/madison-square-rawalpindi" },
    { label: "Madison Square Lahore", href: "/projects/madison-square-lahore" },
    { label: "Madison Square Offices", href: "/projects/madison-square-offices" },
];

const contactDetails = [
    { label: "Info@Enaara.Com", href: "mailto:Info@Enaara.Com" },
    { label: "Example@Enaara.Com", href: "mailto:Example@Enaara.Com" },
    { label: "+92 345 789", href: "tel:+92345789" },
];

const legalLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Term & Conditions", href: "/terms-and-conditions" },
];

const linkClassName =
    "group inline-flex items-center gap-[0.2vw] text-[1vw] text-secondary! transition-all duration-300 hover:text-primary!";

function FooterLink({ item }) {
    const content = (
        <>
            <span className="h-[0.4vw] w-[0.4vw] min-h-[5px] min-w-[5px] shrink-0 rounded-full bg-primary opacity-0 scale-0 transition-transform duration-300 group-hover:opacity-100 group-hover:scale-100" />
            <span className="transition-transform duration-300 group-hover:translate-x-[0.2vw]">
                {item.label}
            </span>
        </>
    );

    if (item.href.startsWith("mailto:") || item.href.startsWith("tel:")) {
        return (
            <a href={item.href} className={linkClassName}>
                {content}
            </a>
        );
    }

    return (
        <Link href={item.href} className={linkClassName}>
            {content}
        </Link>
    );
}

function FooterColumn({ title, items }) {
    return (
        <div>
            <h5 className="mb-[1.2vw]! text-[1.3vw] font-medium text-white! pl-[0.4vw]">{title}</h5>
            <ul className="flex flex-col gap-[0.9vw]">
                {items.map((item) => (
                    <li key={item.label}>
                        <FooterLink item={item} />
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="bg-black pt-[4vw]">
            <div className="py-[8vw] text-center border-b border-t border-primary">
                <h1 className="text-[6vw]! leading-none font-extrabold! uppercase">
                    Illuminating <br /> Urban Legacy
                </h1>
            </div>

            {/* <div className="mx-auto max-w-[95%] border-t border-primary" /> */}

            <div className="mx-auto flex items-start justify-between max-w-[90%] gap-[2vw] py-[8vw]">
                <div>
                    <Image
                        src="/gold-logo.png"
                        alt="Enaara"
                        width={220}
                        height={80}
                        className="mb-[1.2vw] w-[11vw] min-w-[120px]"
                    />
                    <p className="max-w-[20vw] text-secondary!">
                        We Leverage Market Insight To Secure Prime Real Estate, Ensuring Resilient Growth And Performance For Our Partners.
                    </p>
                </div>

                <FooterColumn title="Quick Links" items={quickLinks} />
                <FooterColumn title="Project Links" items={projectLinks} />
                <FooterColumn title="Contact Details" items={contactDetails} />
                <FooterColumn title="Legal Info" items={legalLinks} />
            </div>
        </footer>
    );
}
