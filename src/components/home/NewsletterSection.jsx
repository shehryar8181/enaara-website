"use client";

import Button from "../ui/Button";

export default function NewsletterSection() {
    return (
        <section className="mx-auto max-w-[95%] lg:max-w-[90%] py-10 lg:pt-[10vw]">
            <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-[6vw]">
                <h5 className="w-full lg:w-1/2 text-[18px] lg:text-[1.8vw] text-secondary leading-[125%] font-bold">
                    Whether you’re looking to craft a skyline icon, elevate your legacy, or secure high-performance assets, we’re here to lead.
                </h5>

                <div className="w-full lg:w-1/2">
                    <h3 className="mb-4! lg:mb-[2vw]! text-white!">Newsletter</h3>

                    <form className="flex flex-col gap-4 lg:gap-[1.8vw]" onSubmit={(event) => event.preventDefault()}>
                        <label className="flex flex-col gap-2 lg:gap-[0.6vw]">
                            <span className="text-[13px] lg:text-[1.3vw] text-white/55">Your Name *</span>
                            <input
                                type="text"
                                name="name"
                                required
                                className="w-full border-b border-white/35 bg-transparent pb-2 lg:pb-[0.5vw] text-[13px] lg:text-[1.3vw] text-white outline-none placeholder:text-white/35 focus:border-primary"
                            />
                        </label>

                        <label className="flex flex-col gap-2 lg:gap-[0.6vw]">
                            <span className="text-[13px] lg:text-[1.3vw] text-white/55">Your Email *</span>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full border-b border-white/35 bg-transparent pb-2 lg:pb-[0.5vw] text-[13px] lg:text-[1.3vw] text-white outline-none placeholder:text-white/35 focus:border-primary"
                            />
                        </label>

                        <div className="mt-2 lg:mt-[0.5vw]">
                            <Button type="submit" variant="primary">
                                SUBSCRIBE NOW
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
