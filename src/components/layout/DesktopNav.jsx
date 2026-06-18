import Image from "next/image";
import Link from "next/link";
import { isActiveLink, leftLinks, rightLinks } from "./nav-links";

function NavLink({ item, pathname }) {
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

export default function DesktopNav({ pathname }) {
    return (
        <div className="hidden items-center justify-between lg:flex container mx-auto max-w-[90%]">
            <ul className="flex flex-1 items-center gap-[3vw]">
                {leftLinks.map((item) => (
                    <li key={item.label}>
                        <NavLink item={item} pathname={pathname} />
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
                        <NavLink item={item} pathname={pathname} />
                    </li>
                ))}
            </ul>
        </div>
    );
}
