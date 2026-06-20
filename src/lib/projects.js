export const PROJECTS = [
    {
        slug: "madison-square-rawalpindi",
        title: ["Madison", "Square Mall Rawalpindi"],
        description:
            "A fully operational retail destination in the heart of Saddar, Rawalpindi, designed for accessibility, convenience, and high-density commercial activity.",
        heroDescription:
            "A fully operational retail destination in the heart of Saddar, Rawalpindi, designed for accessibility, convenience, and high-density commercial activity.",
        image: "/msr-1.png",
        heroImage: "/msr-1.png",
        overlayImage: "/msr-2.png",
        overviewImage: "/msr-1.png",
        overview: [
            "A retail destination built for Rawalpindi's most commercially active urban district. Madison Square Mall Rawalpindi is a fully operational retail shopping destination designed to support convenience-driven urban retail in Saddar, one of Rawalpindi's densest and most commercially engaged areas.",
            "The development brings together fashion, lifestyle, food, and everyday shopping within an organized, accessible, and purpose-designed retail environment. With a focus on structured tenant mix and consistent footfall management, Madison Square Mall Rawalpindi delivers a reliable and high-activity retail experience.",
        ],
        highlights: {
            address:
                "29 Kashmir Rd, opposite GPO Faisal Shopping Mall, Saddar, Rawalpindi, 46000, Pakistan",
            coordinates: [33.5953242, 73.0503645],
            items: [
                {
                    label: "Development Type",
                    value: "Retail – Operational",
                },
                {
                    label: "Location",
                    value: "Saddar, Rawalpindi",
                },
                {
                    label: "Status",
                    value: "Fully Operational",
                },
                {
                    label: "Sectors",
                    value: "Fashion, Food, Lifestyle, Everyday Retail",
                },
            ],
        },
        gallery: [
            "/msr-1.png",
            "/msr-2.png",
            "/msr-1.png",
            "/msr-2.png",
            "/about-section.png",
            "/msr-1.png",
            "/msr-2.png",
            "/msr-1.png",
        ],
    },
    {
        slug: "madison-square-lahore",
        title: ["Madison", "Square Mall Lahore"],
        description:
            "A landmark retail development positioned within one of Lahore's most active commercial corridors.",
        heroDescription:
            "A thoughtfully planned retail environment delivering long-term commercial value in one of Lahore's prime urban markets.",
        image: "/msl-1.png",
        heroImage: "/msl-1.png",
        overlayImage: "/msl-2.png",
        overviewImage: "/msl-1.png",
        overview: [
            "A retail destination built for Lahore's most commercially active urban corridors. Madison Square Mall Lahore is designed to support convenience-driven urban retail within one of the city's densest and most commercially engaged districts.",
            "The development brings together fashion, lifestyle, food, and everyday shopping within an organized, accessible, and purpose-designed retail environment. With a focus on structured tenant mix and consistent footfall management, Madison Square Mall Lahore delivers a reliable and high-activity retail experience.",
        ],
        highlights: {
            address: "Main Boulevard, Gulberg III, Lahore, Pakistan",
            coordinates: [31.5105, 74.3448],
            items: [
                {
                    label: "Development Type",
                    value: "Retail – Commercial",
                },
                {
                    label: "Location",
                    value: "Gulberg III, Lahore",
                },
                {
                    label: "Status",
                    value: "In Development",
                },
                {
                    label: "Sectors",
                    value: "Fashion, Food, Lifestyle, Everyday Retail",
                },
            ],
        },
        gallery: [
            "/msl-1.png",
            "/msl-2.png",
            "/msl-1.png",
            "/msl-2.png",
            "/about-section.png",
            "/msl-1.png",
            "/msl-2.png",
            "/msl-1.png",
        ],
    },
    {
        slug: "madison-square-offices",
        title: ["Madison", "Square Offices"],
        description:
            "A modern office development built to support professional environments and elevated commercial use.",
        heroDescription:
            "Experience-driven office environments designed to support modern urban lifestyles and purposeful commercial growth.",
        image: "/hotel-1.png",
        heroImage: "/hotel-1.png",
        overlayImage: "/hotel-2.png",
        overviewImage: "/hotel-1.png",
        overview: [
            "A professional destination built for modern urban commercial districts. Madison Square Offices is designed to support elevated workplace environments with functional planning, accessibility, and long-term operational value.",
            "The development brings together flexible office spaces, structured circulation, and purpose-designed commercial environments. With a focus on quality execution and tenant-ready delivery, Madison Square Offices supports reliable and high-performance professional use.",
        ],
        highlights: {
            address:
                "29 Kashmir Rd, opposite GPO Faisal Shopping Mall, Saddar, Rawalpindi, 46000, Pakistan",
            coordinates: [33.5953242, 73.0503645],
            items: [
                {
                    label: "Development Type",
                    value: "Office – Commercial",
                },
                {
                    label: "Location",
                    value: "Saddar, Rawalpindi",
                },
                {
                    label: "Status",
                    value: "Fully Operational",
                },
                {
                    label: "Sectors",
                    value: "Corporate, Professional Services, Commercial",
                },
            ],
        },
        gallery: [
            "/hotel-1.png",
            "/hotel-2.png",
            "/hotel-1.png",
            "/hotel-2.png",
            "/result.png",
            "/hotel-1.png",
            "/hotel-2.png",
            "/hotel-1.png",
        ],
    },
];

export function getProjectBySlug(slug) {
    return PROJECTS.find((project) => project.slug === slug);
}

export function getAllProjectSlugs() {
    return PROJECTS.map((project) => project.slug);
}

export function getRelatedProjects(slug) {
    return PROJECTS.filter((project) => project.slug !== slug);
}
