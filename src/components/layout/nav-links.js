export const leftLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
];

export const rightLinks = [
    { label: "Career", href: "/career" },
    { label: "News & Events", href: "/news-events" },
    { label: "Contact Us", href: "/contact" },
];

export function isActiveLink(pathname, href) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
}
