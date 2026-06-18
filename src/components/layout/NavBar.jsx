'use client';

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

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

function NavLink({ item, pathname }) {
    const isActive = isActiveLink(pathname, item.href);

    return (
        <Link
            href={item.href}
            className={`transition-colors duration-300 hover:text-primary ${isActive ? "text-primary" : "text-white"}`}
            aria-current={isActive ? "page" : undefined}
        >
            {item.label}
        </Link>
    );
}

export default function NavBar() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 w-full z-50">
            <div className="container mx-auto max-w-[90%] py-4 lg:py-[1vw]">
                <div className="flex justify-between items-center">
                    <ul className="flex items-center gap-10 lg:gap-[3vw]">
                        {leftLinks.map((item) => (
                            <li key={item.label}>
                                <NavLink item={item} pathname={pathname} />
                            </li>
                        ))}
                    </ul>

                    <Link href="/">
                        <Image src="/gold-logo.png" alt="Enaara" width={100} height={100} className="w-[7vw] lg:w-[7vw]" />
                    </Link>

                    <ul className="flex items-center gap-10 lg:gap-[3vw]">
                        {rightLinks.map((item) => (
                            <li key={item.label}>
                                <NavLink item={item} pathname={pathname} />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
