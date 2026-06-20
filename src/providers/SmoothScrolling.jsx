'use client';

import { Suspense, useEffect, useRef } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { usePathname, useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePreloader } from '@/providers/PreloaderProvider';

gsap.registerPlugin(ScrollTrigger);

function PreloaderScrollGate() {
    const { isPreloaderActive } = usePreloader();
    const lenis = useLenis();

    useEffect(() => {
        if (isPreloaderActive) {
            ScrollTrigger.disable();
            lenis?.stop();
            return;
        }

        lenis?.start();
        ScrollTrigger.enable();
        ScrollTrigger.refresh();
    }, [isPreloaderActive, lenis]);

    return null;
}

function ScrollTriggerSync() {
    useLenis(() => {
        ScrollTrigger.update();
    });

    return null;
}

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
                syncTouch: false,
            }}
        >
            <Suspense fallback={null}>
                <LenisScrollReset lenisRef={lenisRef} />
                <ScrollTriggerSync />
                <PreloaderScrollGate />
            </Suspense>
            {children}
        </ReactLenis>
    );
}
