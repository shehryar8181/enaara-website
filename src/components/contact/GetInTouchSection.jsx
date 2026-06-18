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
    "w-full border-b border-white/35 bg-transparent pb-[0.5vw] text-[1.1vw] text-white outline-none placeholder:text-white/35 focus:border-primary";

function InfoCard({ title, children, className = "" }) {
    return (
        <div
            className={`rounded-[0.4vw] border border-white/15 bg-white/5 p-[1.5vw] ${className}`}
        >
            <p className="mb-[0.8vw]! font-medium! text-white!">
                {title}
            </p>
            <div className="flex flex-col gap-[0.4vw] text-secondary/80!">
                {children}
            </div>
        </div>
    );
}

export default function GetInTouchSection() {
    return (
        <section className="mx-auto max-w-[90%] py-[10vw]">
            <div className="flex items-start gap-[5vw]">
                <div className="w-1/2">
                    <h2 className="mb-[1.5vw]! font-bold">Get In Touch</h2>

                    <p className="max-w-[90%]">
                        Our team is available to assist with corporate inquiries, development-related information, and partnership opportunities.
                    </p>

                    <div className="mt-[3vw] grid grid-cols-2 gap-[1vw]">
                        <InfoCard title="Office Address" className="col-span-2">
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

                        <InfoCard title="Business Hours" className="col-span-2">
                            {CONTACT_INFO.hours.map((line) => (
                                <p key={line} className="text-secondary/80!">{line}</p>
                            ))}
                        </InfoCard>
                    </div>
                </div>

                <div className="w-1/2">
                    <form
                        className="flex flex-col gap-[1.8vw]"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        <label className="flex flex-col gap-[0.6vw]">
                            <span className="text-[1.1vw] text-white/55">Full Name</span>
                            <input
                                type="text"
                                name="fullName"
                                required
                                className={inputClassName}
                            />
                        </label>

                        <label className="flex flex-col gap-[0.6vw]">
                            <span className="text-[1.1vw] text-white/55">Email Address</span>
                            <input
                                type="email"
                                name="email"
                                required
                                className={inputClassName}
                            />
                        </label>

                        <label className="flex flex-col gap-[0.6vw]">
                            <span className="text-[1.1vw] text-white/55">Phone Number</span>
                            <input
                                type="tel"
                                name="phone"
                                className={inputClassName}
                            />
                        </label>

                        <label className="flex flex-col gap-[0.6vw]">
                            <span className="text-[1.1vw] text-white/55">Inquiry Type</span>
                            <input
                                type="text"
                                name="inquiryType"
                                className={inputClassName}
                            />
                        </label>

                        <label className="flex flex-col gap-[0.6vw]">
                            <span className="text-[1.1vw] text-white/55">Message</span>
                            <textarea
                                name="message"
                                rows={3}
                                required
                                className={`${inputClassName} resize-none`}
                            />
                        </label>

                        <div className="mt-[0.5vw]">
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
