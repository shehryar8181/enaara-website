import Link from "next/link";

const sections = [
    {
        title: "1. Introduction",
        content: [
            "Enaara Developers is committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and safeguard personal information when you visit our website, contact us, or interact with our corporate channels.",
            "This policy applies to all visitors and users of the Enaara Developers website. By using our website, you consent to the practices described in this document.",
        ],
    },
    {
        title: "2. Information We Collect",
        content: [
            "We may collect personal information that you voluntarily provide to us, such as your name, email address, phone number, and any message content submitted through our contact or inquiry forms.",
            "We may also collect non-personal information automatically, including your IP address, browser type, device information, pages visited, and time spent on the website through cookies and similar technologies.",
        ],
    },
    {
        title: "3. How We Use Your Information",
        content: [
            "We use the information we collect to respond to your inquiries, provide information about our projects and services, improve our website experience, and communicate relevant updates where you have opted in to receive them.",
            "We may also use aggregated, anonymized data for internal analytics and to understand how visitors interact with our website.",
        ],
    },
    {
        title: "4. Sharing of Information",
        content: [
            "Enaara Developers does not sell your personal information to third parties. We may share information with trusted service providers who assist us in operating our website, conducting business, or servicing you, provided they agree to keep this information confidential.",
            "We may also disclose information when required by law, regulation, or legal process, or to protect the rights, property, or safety of Enaara Developers, our users, or others.",
        ],
    },
    {
        title: "5. Cookies and Tracking",
        content: [
            "Our website may use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand user preferences. You can control cookie settings through your browser preferences.",
            "Disabling cookies may affect certain features or functionality of the website.",
        ],
    },
    {
        title: "6. Data Security",
        content: [
            "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
            "However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security of your data.",
        ],
    },
    {
        title: "7. Data Retention",
        content: [
            "We retain personal information only for as long as necessary to fulfill the purposes for which it was collected, including to satisfy legal, accounting, or reporting requirements.",
            "When information is no longer required, we will securely delete or anonymize it in accordance with our data retention policies.",
        ],
    },
    {
        title: "8. Your Rights",
        content: [
            "Depending on applicable law, you may have the right to access, correct, update, or request deletion of your personal information. You may also have the right to object to or restrict certain processing of your data.",
            "To exercise any of these rights, please contact us using the details provided below. We will respond to your request within a reasonable timeframe.",
        ],
    },
    {
        title: "9. Changes to This Policy",
        content: [
            "We may update this Privacy Policy from time to time to reflect changes in our practices or applicable regulations. Any updates will be posted on this page with a revised date.",
            "We encourage you to review this policy periodically to stay informed about how we protect your information.",
        ],
    },
];

export default function PrivacyPolicyPage() {
    return (
        <main className="bg-black">
            <section className="mx-auto max-w-[95%] py-16 lg:max-w-[90%] lg:py-[10vw]">
                <h1 className="mb-6 font-bold lg:mb-[2vw]">Privacy Policy</h1>
                <p className="mb-10 max-w-3xl text-secondary! lg:mb-[3vw]">
                    Enaara Developers is committed to protecting your privacy. This policy outlines how
                    we collect, use, and safeguard information shared through our website and
                    corporate channels.
                </p>

                <div className="flex max-w-3xl flex-col gap-10 lg:gap-[3vw]">
                    {sections.map((section) => (
                        <div key={section.title}>
                            <h2 className="mb-4 text-lg font-medium text-foreground lg:mb-[1vw] lg:text-[1.4vw]">
                                {section.title}
                            </h2>
                            <div className="flex flex-col gap-4 lg:gap-[1vw]">
                                {section.content.map((paragraph) => (
                                    <p
                                        key={paragraph}
                                        className="text-sm leading-relaxed text-secondary! lg:text-[1vw]"
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <p className="mt-10 text-sm text-secondary/60! lg:mt-[3vw] lg:text-[0.9vw]">
                    Last updated: June 2026
                </p>

                <Link
                    href="/contact"
                    className="mt-8 inline-block text-primary transition-opacity hover:opacity-80"
                >
                    Contact Us
                </Link>
            </section>
        </main>
    );
}
