import Image from "next/image";
import Link from "next/link";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Career", href: "/career" },
    { label: "News & Events", href: "/news-events" },
    { label: "Contact Us", href: "/contact" },
];

const projectLinks = [
    { label: "Madison Square Rawalpindi", href: "/projects/madison-square-rawalpindi" },
    { label: "Madison Square Lahore", href: "/projects/madison-square-lahore" },
    { label: "Madison Square Central", href: "/projects/madison-square-central" },
    { label: "The Enaara Hotels", href: "/projects/enaara-hotel" },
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
    "group inline-flex items-center gap-1 text-sm text-secondary! transition-all duration-300 hover:text-primary! lg:gap-[0.2vw] lg:text-[1vw]";

function FooterLink({ item }) {
    const content = (
        <>
            <span className="h-[0.4vw] w-[0.4vw] min-h-[5px] min-w-[5px] shrink-0 rounded-full bg-primary opacity-0 scale-0 transition-transform duration-300 group-hover:opacity-100 group-hover:scale-100" />
            <span className="transition-transform duration-300 group-hover:translate-x-1 lg:group-hover:translate-x-[0.2vw]">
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
            <h5 className="mb-4! text-sm font-medium text-white! lg:mb-[1.2vw]! lg:pl-[0.4vw] lg:text-[1.3vw]">
                {title}
            </h5>
            <ul className="flex flex-col gap-3 lg:gap-[0.9vw]">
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
        <footer className="bg-black pt-8 lg:pt-[4vw]">
            <div className="border-b border-t border-primary py-12 text-center lg:py-[8vw]">
                <h1 className="text-4xl! leading-none font-extrabold! uppercase sm:text-4xl! lg:text-[7vw]!">
                    Illuminating <br /> Urban Legacy
                </h1>
            </div>

            <div className="mx-auto flex max-w-[90%] flex-col gap-10 py-12 lg:flex-row lg:items-start lg:justify-between lg:gap-[2vw] lg:py-[8vw]">
                <div className="w-full lg:w-auto">
                    <Link href="/" className="inline-block">
                        <Image
                            src="/gold-logo.png"
                            alt="Enaara"
                            width={220}
                            height={80}
                            className="mb-4 w-32 lg:mb-[1.2vw] lg:w-[11vw] lg:min-w-[120px]"
                        />
                    </Link>
                    <p className="max-w-full text-secondary! lg:max-w-[20vw]">
                        We Leverage Market Insight To Secure Prime Real Estate, Ensuring Resilient Growth And Performance For Our Partners.
                    </p>
                </div>

                <div className="grid w-full grid-cols-2 gap-8 lg:contents">
                    <FooterColumn title="Quick Links" items={quickLinks} />
                    <FooterColumn title="Project Links" items={projectLinks} />
                    <FooterColumn title="Contact Details" items={contactDetails} />
                    <FooterColumn title="Legal Info" items={legalLinks} />
                </div>
            </div>
        </footer>
    );
}
