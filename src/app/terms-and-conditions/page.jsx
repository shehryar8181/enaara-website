import Link from "next/link";

const sections = [
    {
        title: "1. Introduction",
        content: [
            "Welcome to the Enaara Developers website. These Terms and Conditions govern your access to and use of our website, including all content, project information, and corporate communications made available through this platform.",
            "By accessing or using this website, you acknowledge that you have read, understood, and agree to be bound by these terms. If you do not agree, please discontinue use of the website immediately.",
        ],
    },
    {
        title: "2. Use of the Website",
        content: [
            "You may use this website for lawful purposes only. You agree not to misuse the website, attempt to gain unauthorized access to any part of the site, or interfere with its normal operation.",
            "All project details, imagery, pricing references, and availability information displayed on this website are provided for general informational purposes and may be updated without prior notice.",
        ],
    },
    {
        title: "3. Intellectual Property",
        content: [
            "All content on this website — including text, graphics, logos, images, videos, and design elements — is the property of Enaara Developers or its licensors and is protected by applicable intellectual property laws.",
            "You may not reproduce, distribute, modify, or create derivative works from any content on this website without prior written consent from Enaara Developers.",
        ],
    },
    {
        title: "4. Disclaimers",
        content: [
            "While we strive to keep information on this website accurate and up to date, Enaara Developers makes no warranties or representations regarding the completeness, reliability, or accuracy of any content.",
            "The website and its content are provided on an \"as is\" and \"as available\" basis. We do not guarantee uninterrupted or error-free access to the website.",
        ],
    },
    {
        title: "5. Limitation of Liability",
        content: [
            "To the fullest extent permitted by law, Enaara Developers shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of, or inability to use, this website.",
            "Nothing in these terms excludes or limits liability where such exclusion or limitation is not permitted under applicable law.",
        ],
    },
    {
        title: "6. Third-Party Links",
        content: [
            "This website may contain links to third-party websites or services. These links are provided for convenience only and do not imply endorsement or responsibility for the content or practices of those third parties.",
            "We encourage you to review the terms and privacy policies of any third-party websites you visit.",
        ],
    },
    {
        title: "7. Changes to These Terms",
        content: [
            "Enaara Developers reserves the right to update or modify these Terms and Conditions at any time. Changes will be effective upon posting to this page with an updated revision date.",
            "Your continued use of the website after any changes constitutes acceptance of the revised terms.",
        ],
    },
    {
        title: "8. Governing Law",
        content: [
            "These Terms and Conditions shall be governed by and construed in accordance with the laws of the United Arab Emirates. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the courts of the UAE.",
        ],
    },
];

export default function TermsAndConditionsPage() {
    return (
        <main className="bg-black">
            <section className="mx-auto max-w-[95%] py-16 lg:max-w-[90%] lg:py-[10vw]">
                <h1 className="mb-6 font-bold lg:mb-[2vw]">Terms &amp; Conditions</h1>
                <p className="mb-10 max-w-3xl text-secondary! lg:mb-[3vw]">
                    By using the Enaara Developers website, you agree to these terms governing access
                    to our content, project information, and corporate communications.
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
