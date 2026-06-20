import Link from "next/link";

export default function PrivacyPolicyPage() {
    return (
        <main className="bg-black">
            <section className="mx-auto max-w-[95%] py-16 lg:max-w-[90%] lg:py-[10vw]">
                <h1 className="mb-6 font-bold lg:mb-[2vw]">Privacy Policy</h1>
                <p className="max-w-3xl text-secondary!">
                    Enaara Developers is committed to protecting your privacy. This policy outlines how
                    we collect, use, and safeguard information shared through our website and
                    corporate channels.
                </p>
                <Link href="/contact" className="mt-8 inline-block text-primary transition-opacity hover:opacity-80">
                    Contact Us
                </Link>
            </section>
        </main>
    );
}
