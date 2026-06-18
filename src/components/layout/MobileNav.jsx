'use client';

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect } from "react";
import { isActiveLink, leftLinks, rightLinks } from "./nav-links";

const STAR_ICON = (
    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M17.0747 12.9201L17.0804 17.0609L12.9397 17.0655L10.0155 20L7.07986 17.0758L2.93911 17.0804L2.93451 12.9351L0 10.0109L2.92416 7.08101L2.91842 2.94026L7.06491 2.93451L9.98908 0L12.919 2.92417L17.0597 2.91957L17.0655 7.06491L20 9.99023L17.0747 12.9201Z" fill="currentColor" />
    </svg>
);

export default function MobileNav({ pathname, isOpen, onOpenChange, headerHeight }) {
    const close = useCallback(() => onOpenChange(false), [onOpenChange]);
    const toggle = useCallback(() => onOpenChange((open) => !open), [onOpenChange]);

    useEffect(() => { onOpenChange(false); }, [pathname, onOpenChange]);
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isOpen]);

    const renderLink = (item, index) => {
        const active = isActiveLink(pathname, item.href);
        return (
            <li key={item.label}>
                <div className="overflow-hidden h-fit mb-8">
                    <Link
                        href={item.href}
                        onClick={close}
                        className={`group flex items-baseline me-2 transition-all duration-700 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-15 opacity-0"}`}
                        style={{ transitionDelay: isOpen ? `${120 + index * 70}ms` : "0ms" }}
                        aria-current={active ? "page" : undefined}
                    >
                        <span className="flex flex-1 items-center justify-between gap-4">
                            <span className={`text-2xl leading-none font-light tracking-wide transition-colors duration-300 group-hover:text-primary sm:text-3xl ${active ? "text-primary" : "text-white"}`}>
                                {item.label}
                            </span>
                            <span className={`h-2 w-2 shrink-0 rotate-45 border border-primary transition-all duration-300 ${active ? "bg-primary" : "bg-transparent group-hover:bg-primary"}`} aria-hidden="true" />
                        </span>
                    </Link>
                </div>
            </li>
        );
    };

    return (
        <>
            <div className="flex items-center justify-between lg:hidden container mx-auto max-w-[95%] lg:max-w-[90%]">
                <Link href="/" onClick={close} className="relative z-50 shrink-0">
                    <Image src="/gold-logo.png" alt="Enaara" width={80} height={80} className="transition-transform duration-300" priority />
                </Link>
                <button
                    type="button"
                    onClick={toggle}
                    aria-expanded={isOpen}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    className={`relative z-50 flex items-center gap-3 border px-4 py-2.5 transition-all duration-300 ${isOpen ? "border-primary text-primary" : "border-white/25 text-white hover:border-primary/50"}`}
                >
                    <span className="text-[10px] font-medium uppercase tracking-[0.25em]">{isOpen ? "Close" : "Menu"}</span>
                    <span className="relative block h-3.5 w-5">
                        <span className={`absolute left-0 block h-px w-full bg-current transition-all duration-300 ${isOpen ? "top-1.5 rotate-45" : "top-0"}`} />
                        <span className={`absolute left-0 top-1.5 block h-px w-full bg-current transition-all duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`} />
                        <span className={`absolute left-0 block h-px w-full bg-current transition-all duration-300 ${isOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
                    </span>
                </button>
            </div>

            <div
                className={`fixed inset-x-0 bottom-0 z-40 bg-black/70 transition-opacity duration-500 lg:hidden ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
                style={{ top: headerHeight }}
                onClick={close}
                aria-hidden="true"
            />

            <div
                className={`absolute left-0 right-0 top-full z-50 grid overflow-hidden bg-black transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${isOpen ? "grid-rows-[1fr]" : "pointer-events-none grid-rows-[0fr]"}`}
                aria-hidden={!isOpen}
            >
                <div className="min-h-0 overflow-y-auto" style={{ maxHeight: headerHeight ? `calc(100dvh - ${headerHeight}px)` : "85dvh" }}>
                    <div className="container mx-auto max-w-[90%] py-6 sm:py-8">
                        <div
                            className={`mb-6 flex items-center gap-4 transition-all duration-500 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                            style={{ transitionDelay: isOpen ? "100ms" : "0ms" }}
                        >
                            <span className="h-px flex-1 bg-primary" aria-hidden="true" />
                            <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/50">Navigation</p>
                            <span className="h-px flex-1 bg-primary" aria-hidden="true" />
                        </div>

                        <div className="grid gap-x-10 sm:grid-cols-2">
                            <ul>{leftLinks.map((item, i) => renderLink(item, i))}</ul>
                            <ul>{rightLinks.map((item, i) => renderLink(item, i + leftLinks.length))}</ul>
                        </div>

                        <div
                            className={`mt-6 border-t border-primary pt-6 transition-all duration-500 sm:pt-8 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                            style={{ transitionDelay: isOpen ? "400ms" : "0ms" }}
                        >
                            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                                <p className="text-[13px]!">Illuminating Urban Legacy — prime real estate across Pakistan.</p>
                                <Link href="/contact" onClick={close} className="inline-flex items-center gap-3 bg-primary px-6 py-3 text-sm font-medium tracking-wide text-black transition-opacity duration-300 hover:opacity-90">
                                    Get in Touch {STAR_ICON}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
