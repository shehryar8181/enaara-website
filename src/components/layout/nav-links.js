export const leftLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
];

export const rightLinks = [
    { label: "Career", href: "/career" },
    { label: "Contact Us", href: "/contact" },
    { label: "News & Events", href: "/news-events" },
];

export function isActiveLink(pathname, href) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
}
