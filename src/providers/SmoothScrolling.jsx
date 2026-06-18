'use client';

import { Suspense, useEffect, useRef } from 'react';
import { ReactLenis } from 'lenis/react';
import { usePathname, useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function LenisScrollReset({ lenisRef }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        if (lenisRef.current?.lenis) {
            lenisRef.current.lenis.scrollTo(0, { immediate: true });
            ScrollTrigger.refresh();
        }
    }, [pathname, searchParams, lenisRef]);

    return null;
}

export default function SmoothScroll({ children }) {
    const lenisRef = useRef(null);

    return (
        <ReactLenis
            ref={lenisRef}
            root
            options={{
                duration: 1.5,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                direction: 'vertical',
                gestureDirection: 'vertical',
                smoothWave: true,
                syncTouch: true,
            }}
        >
            <Suspense fallback={null}>
                <LenisScrollReset lenisRef={lenisRef} />
            </Suspense>
            {children}
        </ReactLenis>
    );
}
