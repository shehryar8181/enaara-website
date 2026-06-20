"use client";

import Button from "../ui/Button";

const CONTACT_INFO = {
    address: [
        "Enaara Corporate Suites",
        "4th Floor, Corporate Zone, Block K, Main Boulevard,",
        "Gulberg III, Lahore, 54660, Pakistan",
    ],
    phones: ["+92 345 789 0123", "+92 345 789 0456"],
    emails: ["Info@Enaara.Com", "Invest@Enaara.Com"],
    hours: [
        "Monday – Friday: 9:00 AM – 6:00 PM",
        "Saturday – Sunday: 10:00 AM – 4:00 PM",
    ],
};

const inputClassName =
    "w-full border-b border-white/35 bg-transparent pb-2 text-base text-white outline-none placeholder:text-white/35 focus:border-primary lg:pb-[0.5vw] lg:text-[1.1vw]";

function InfoCard({ title, children, className = "" }) {
    return (
        <div
            className={`rounded-lg border border-white/15 bg-white/5 p-4 lg:rounded-[0.4vw] lg:p-[1.5vw] ${className}`}
        >
            <p className="mb-3! font-medium! text-white! lg:mb-[0.8vw]!">
                {title}
            </p>
            <div className="flex flex-col gap-1 text-sm text-secondary/80! lg:gap-[0.4vw] lg:text-[1vw]">
                {children}
            </div>
        </div>
    );
}

export default function GetInTouchSection() {
    return (
        <section className="mx-auto max-w-[95%] py-10 lg:max-w-[90%] lg:py-[10vw]">
            <div className="flex flex-col items-start gap-10 lg:flex-row lg:gap-[5vw]">
                <div className="w-full lg:w-1/2">
                    <h2 className="mb-4! font-bold lg:mb-[1.5vw]!">Get In Touch</h2>

                    <p className="max-w-full lg:max-w-[90%]">
                        Our team is available to assist with corporate inquiries, development-related information, and partnership opportunities.
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[3vw] lg:gap-[1vw]">
                        <InfoCard title="Office Address" className="sm:col-span-2">
                            <address className="not-italic leading-[145%]!">
                                {CONTACT_INFO.address.map((line) => (
                                    <span key={line} className="block text-secondary/80!">
                                        {line}
                                    </span>
                                ))}
                            </address>
                        </InfoCard>

                        <InfoCard title="Phone">
                            {CONTACT_INFO.phones.map((phone) => (
                                <a
                                    key={phone}
                                    href={`tel:${phone.replace(/\s/g, "")}`}
                                    className="transition-colors hover:text-primary"
                                >
                                    {phone}
                                </a>
                            ))}
                        </InfoCard>

                        <InfoCard title="Email">
                            {CONTACT_INFO.emails.map((email) => (
                                <a
                                    key={email}
                                    href={`mailto:${email}`}
                                    className="transition-colors hover:text-primary"
                                >
                                    {email}
                                </a>
                            ))}
                        </InfoCard>

                        <InfoCard title="Business Hours" className="sm:col-span-2">
                            {CONTACT_INFO.hours.map((line) => (
                                <p key={line} className="text-secondary/80!">
                                    {line}
                                </p>
                            ))}
                        </InfoCard>
                    </div>
                </div>

                <div className="w-full lg:w-1/2">
                    <form
                        className="flex flex-col gap-4 lg:gap-[1.8vw]"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        <label className="flex flex-col gap-2 lg:gap-[0.6vw]">
                            <span className="text-sm text-white/55 lg:text-[1.1vw]">Full Name</span>
                            <input
                                type="text"
                                name="fullName"
                                required
                                className={inputClassName}
                            />
                        </label>

                        <label className="flex flex-col gap-2 lg:gap-[0.6vw]">
                            <span className="text-sm text-white/55 lg:text-[1.1vw]">Email Address</span>
                            <input
                                type="email"
                                name="email"
                                required
                                className={inputClassName}
                            />
                        </label>

                        <label className="flex flex-col gap-2 lg:gap-[0.6vw]">
                            <span className="text-sm text-white/55 lg:text-[1.1vw]">Phone Number</span>
                            <input
                                type="tel"
                                name="phone"
                                className={inputClassName}
                            />
                        </label>

                        <label className="flex flex-col gap-2 lg:gap-[0.6vw]">
                            <span className="text-sm text-white/55 lg:text-[1.1vw]">Inquiry Type</span>
                            <input
                                type="text"
                                name="inquiryType"
                                className={inputClassName}
                            />
                        </label>

                        <label className="flex flex-col gap-2 lg:gap-[0.6vw]">
                            <span className="text-sm text-white/55 lg:text-[1.1vw]">Message</span>
                            <textarea
                                name="message"
                                rows={3}
                                required
                                className={`${inputClassName} resize-none`}
                            />
                        </label>

                        <div className="mt-2 lg:mt-[0.5vw]">
                            <Button type="submit" variant="primary">
                                SUBMIT NOW
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
