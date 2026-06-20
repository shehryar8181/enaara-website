"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const PreloaderContext = createContext({
    isPreloaderActive: true,
    isPreloaderComplete: false,
    completePreloader: () => {},
});

export function usePreloader() {
    return useContext(PreloaderContext);
}

function PreloaderScrollLock() {
    const { isPreloaderActive } = usePreloader();

    useEffect(() => {
        const html = document.documentElement;

        if (isPreloaderActive) {
            html.classList.add("preloader-active");
            html.style.overflow = "hidden";
            document.body.style.overflow = "hidden";
        } else {
            html.classList.remove("preloader-active");
            html.style.overflow = "";
            document.body.style.overflow = "";
        }

        return () => {
            html.classList.remove("preloader-active");
            html.style.overflow = "";
            document.body.style.overflow = "";
        };
    }, [isPreloaderActive]);

    return null;
}

export default function PreloaderProvider({ children }) {
    const [isPreloaderComplete, setIsPreloaderComplete] = useState(false);

    const value = useMemo(
        () => ({
            isPreloaderActive: !isPreloaderComplete,
            isPreloaderComplete,
            completePreloader: () => setIsPreloaderComplete(true),
        }),
        [isPreloaderComplete],
    );

    return (
        <PreloaderContext.Provider value={value}>
            <PreloaderScrollLock />
            {children}
        </PreloaderContext.Provider>
    );
}
