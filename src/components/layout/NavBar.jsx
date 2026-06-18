'use client';

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

function getHeaderSurface(isScrolled, isMenuOpen) {
    if (!isScrolled && !isMenuOpen) {
        return "border-b border-transparent bg-transparent";
    }

    if (isMenuOpen) {
        return "border-b border-white/10 bg-black";
    }

    return "border-b border-primary/30 bg-black/90 backdrop-blur-md";
}

export default function NavBar() {
    const pathname = usePathname();
    const headerRef = useRef(null);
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

    return (
        <nav
            className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${getHeaderSurface(isScrolled, isMenuOpen)}`}
        >
            <div ref={headerRef} className="relative py-4 lg:py-[1vw]">
                <DesktopNav pathname={pathname} />
                <MobileNav
                    pathname={pathname}
                    isOpen={isMenuOpen}
                    onOpenChange={setIsMenuOpen}
                    headerRef={headerRef}
                />
            </div>
        </nav>
    );
}
