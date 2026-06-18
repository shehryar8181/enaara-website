'use client';

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const leftLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
];

const rightLinks = [
    { label: "Career", href: "/career" },
    { label: "Contact Us", href: "/contact" },
    { label: "News & Events", href: "/news-events" },
];

function isActiveLink(pathname, href) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopNavLink({ item, pathname }) {
    const isActive = isActiveLink(pathname, item.href);

    return (
        <Link
            href={item.href}
            className="group relative inline-flex items-center gap-[0.35vw] py-1"
            aria-current={isActive ? "page" : undefined}
        >
            <span
                className={`h-[0.35vw] w-[0.35vw] min-h-[4px] min-w-[4px] shrink-0 rounded-full bg-primary transition-all duration-300 ${isActive ? "scale-100 opacity-100" : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100"}`}
                aria-hidden="true"
            />
            <span
                className={`text-[1vw] tracking-wide transition-all duration-300 group-hover:translate-x-[0.15vw] group-hover:text-primary ${isActive ? "text-primary" : "text-white"}`}
            >
                {item.label}
            </span>
            <span
                className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-primary transition-transform duration-300 ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                aria-hidden="true"
            />
        </Link>
    );
}

function MobileNavLink({ item, index, pathname, onNavigate, isMenuOpen }) {
    const isActive = isActiveLink(pathname, item.href);
    const indexLabel = String(index + 1).padStart(2, "0");

    return (
        <Link
            href={item.href}
            onClick={onNavigate}
            className={`group flex items-baseline gap-4 border-b border-white/10 py-5 transition-all duration-700 ease-out sm:py-6 ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
            style={{ transitionDelay: isMenuOpen ? `${120 + index * 70}ms` : "0ms" }}
            aria-current={isActive ? "page" : undefined}
        >
            <span className="text-xs font-medium tracking-[0.25em] text-primary sm:text-sm">
                {indexLabel}
            </span>
            <span className="flex flex-1 items-center justify-between gap-4">
                <span
                    className={`text-2xl font-light tracking-wide transition-colors duration-300 group-hover:text-primary sm:text-3xl ${isActive ? "text-primary" : "text-white"}`}
                >
                    {item.label}
                </span>
                <span
                    className={`h-2 w-2 shrink-0 rotate-45 border border-primary transition-all duration-300 ${isActive ? "bg-primary" : "bg-transparent group-hover:bg-primary"}`}
                    aria-hidden="true"
                />
            </span>
        </Link>
    );
}

function MenuToggle({ isOpen, onToggle }) {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className={`relative z-50 flex items-center gap-3 border px-4 py-2.5 transition-all duration-300 ${isOpen ? "border-primary text-primary" : "border-white/25 text-white hover:border-primary/50"}`}
        >
            <span className="text-[10px] font-medium uppercase tracking-[0.25em]">
                {isOpen ? "Close" : "Menu"}
            </span>
            <span className="relative block h-3.5 w-5">
                <span
                    className={`absolute left-0 block h-px w-full bg-current transition-all duration-300 ${isOpen ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                    className={`absolute left-0 top-1.5 block h-px w-full bg-current transition-all duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}
                />
                <span
                    className={`absolute left-0 block h-px w-full bg-current transition-all duration-300 ${isOpen ? "top-1.5 -rotate-45" : "top-3"}`}
                />
            </span>
        </button>
    );
}

export default function NavBar() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const handleScroll = useCallback(() => {
        setIsScrolled(window.scrollY > 24);
    }, []);

    useEffect(() => {
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [handleScroll]);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMenuOpen]);

    const closeMenu = () => setIsMenuOpen(false);
    const toggleMenu = () => setIsMenuOpen((open) => !open);

    const headerSurface =
        isScrolled || isMenuOpen
            ? "border-b border-primary/30 bg-black/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent";

    return (
        <nav
            className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${headerSurface}`}
        >
            <div className="container mx-auto max-w-[90%] py-4 lg:py-[1vw]">
                {/* Desktop */}
                <div className="hidden items-center justify-between lg:flex">
                    <ul className="flex flex-1 items-center gap-[3vw]">
                        {leftLinks.map((item) => (
                            <li key={item.label}>
                                <DesktopNavLink item={item} pathname={pathname} />
                            </li>
                        ))}
                    </ul>

                    <Link href="/" className="group shrink-0 px-[2vw]">
                        <Image
                            src="/gold-logo.png"
                            alt="Enaara"
                            width={100}
                            height={100}
                            className="w-[7vw] min-w-[72px] transition-transform duration-500 group-hover:scale-105"
                            priority
                        />
                    </Link>

                    <ul className="flex flex-1 items-center justify-end gap-[3vw]">
                        {rightLinks.map((item) => (
                            <li key={item.label}>
                                <DesktopNavLink item={item} pathname={pathname} />
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Mobile header */}
                <div className="flex items-center justify-between lg:hidden">
                    <Link href="/" onClick={closeMenu} className="relative z-50 shrink-0">
                        <Image
                            src="/gold-logo.png"
                            alt="Enaara"
                            width={80}
                            height={80}
                            className="transition-transform duration-300"
                            priority
                        />
                    </Link>

                    <MenuToggle isOpen={isMenuOpen} onToggle={toggleMenu} />
                </div>
            </div>

            {/* Mobile menu */}
            <div
                className={`fixed inset-0 z-40 lg:hidden ${isMenuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
                aria-hidden={!isMenuOpen}
            >
                {/* <div
                    className={`absolute inset-0 bg-black transition-opacity duration-500 ${isMenuOpen ? "opacity-100" : "opacity-0"}`}
                    onClick={closeMenu}
                    aria-hidden="true"
                /> */}

                <div
                    className={`absolute inset-x-0 top-0 h-svh flex flex-col bg-black transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isMenuOpen ? "translate-y-0" : "-translate-y-full"}`}
                >
                    <div
                        className="pointer-events-none absolute inset-0 opacity-40"
                        style={{
                            background:
                                "linear-gradient(180deg, rgba(232, 194, 98, 0.08) 0%, transparent 35%, rgba(0, 0, 0, 0.95) 100%)",
                        }}
                        aria-hidden="true"
                    />

                    <div className="relative flex flex-1 flex-col pt-28 sm:pt-32">
                        <div className="mx-auto flex w-full max-w-[90%] flex-1 flex-col justify-center">
                            <div
                                className={`mb-8 flex items-center gap-4 transition-all duration-700 ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                                style={{ transitionDelay: isMenuOpen ? "80ms" : "0ms" }}
                            >
                                <span className="h-px flex-1 bg-primary/50" aria-hidden="true" />
                                <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-primary">
                                    Navigation
                                </p>
                                <span className="h-px flex-1 bg-primary/50" aria-hidden="true" />
                            </div>

                            <div className="grid gap-x-10 sm:grid-cols-2">
                                <ul>
                                    {leftLinks.map((item, index) => (
                                        <li key={item.label}>
                                            <MobileNavLink
                                                item={item}
                                                index={index}
                                                pathname={pathname}
                                                onNavigate={closeMenu}
                                                isMenuOpen={isMenuOpen}
                                            />
                                        </li>
                                    ))}
                                </ul>
                                <ul>
                                    {rightLinks.map((item, index) => (
                                        <li key={item.label}>
                                            <MobileNavLink
                                                item={item}
                                                index={index + leftLinks.length}
                                                pathname={pathname}
                                                onNavigate={closeMenu}
                                                isMenuOpen={isMenuOpen}
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div
                            className={`mx-auto w-full max-w-[90%] border-t border-primary/40 py-8 transition-all duration-700 ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                            style={{ transitionDelay: isMenuOpen ? "500ms" : "0ms" }}
                        >
                            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                                <p className="max-w-xs text-sm leading-relaxed text-secondary">
                                    Illuminating Urban Legacy — prime real estate across Pakistan.
                                </p>
                                <Link
                                    href="/contact"
                                    onClick={closeMenu}
                                    className="inline-flex items-center gap-3 border border-primary bg-primary px-6 py-3 text-sm font-medium tracking-wide text-black transition-opacity duration-300 hover:opacity-90"
                                >
                                    Get in Touch
                                    <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M17.0747 12.9201L17.0804 17.0609L12.9397 17.0655L10.0155 20L7.07986 17.0758L2.93911 17.0804L2.93451 12.9351L0 10.0109L2.92416 7.08101L2.91842 2.94026L7.06491 2.93451L9.98908 0L12.919 2.92417L17.0597 2.91957L17.0655 7.06491L20 9.99023L17.0747 12.9201Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
