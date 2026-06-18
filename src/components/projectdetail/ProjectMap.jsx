"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

const DARK_TILE_URL =
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

export default function ProjectMap({ coordinates }) {
    const mapContainerRef = useRef(null);
    const mapRef = useRef(null);

    useEffect(() => {
        if (!mapContainerRef.current || mapRef.current) {
            return;
        }

        let cancelled = false;

        import("leaflet").then(({ default: L }) => {
            if (cancelled || !mapContainerRef.current) {
                return;
            }

            const markerIcon = L.divIcon({
                className: "",
                html: `<svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 2px 8px rgba(0,0,0,0.5));">
        <path d="M16 1C8.82 1 3 6.82 3 14c0 9.75 13 24.5 13 24.5S29 23.75 29 14C29 6.82 23.18 1 16 1Z" fill="#E8C262" stroke="#fff" stroke-width="2"/>
        <circle cx="16" cy="14" r="5" fill="#fff"/>
    </svg>`,
                iconSize: [32, 40],
                iconAnchor: [16, 40],
            });

            const [lat, lng] = coordinates;

            const map = L.map(mapContainerRef.current, {
                center: [lat, lng],
                zoom: 16,
                scrollWheelZoom: false,
                dragging: true,
                zoomControl: true,
                attributionControl: false,
            });

            L.tileLayer(DARK_TILE_URL, {
                maxZoom: 19,
                subdomains: "abcd",
            }).addTo(map);

            L.marker([lat, lng], { icon: markerIcon }).addTo(map);

            mapRef.current = map;
        });

        return () => {
            cancelled = true;
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, [coordinates]);

    return (
        <div
            ref={mapContainerRef}
            className="absolute inset-0 z-0 h-full w-full [&_.leaflet-pane]:z-0"
            aria-hidden="true"
        />
    );
}
