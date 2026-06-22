import Link from "next/link";

export default function TermsAndConditionsPage() {
    return (
        <main className="bg-black">
            <section className="mx-auto max-w-[95%] py-16 lg:max-w-[90%] lg:py-[10vw]">
                <h1 className="mb-6 font-bold lg:mb-[2vw]">Terms &amp; Conditions</h1>
                <p className="max-w-3xl text-secondary!">
                    By using the Enaara Developers website, you agree to these terms governing access
                    to our content, project information, and corporate communications.
                </p>
                <Link href="/contact" className="mt-8 inline-block text-primary transition-opacity hover:opacity-80">
                    Contact Us
                </Link>
            </section>
        </main>
    );
}
