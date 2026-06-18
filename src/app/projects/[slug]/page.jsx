import { notFound } from "next/navigation";
import GallerySection from "@/components/projectdetail/GallerySection";
import HeroSection from "@/components/projectdetail/HeroSection";
import HighlightsSection from "@/components/projectdetail/HighlightsSection";
import OverviewSection from "@/components/projectdetail/OverviewSection";
import RelatedProjectsSection from "@/components/projectdetail/RelatedProjectsSection";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/projects";

export function generateStaticParams() {
    return getAllProjectSlugs().map((slug) => ({ slug }));
}

export default async function ProjectDetailPage({ params }) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="bg-black">
            <HeroSection project={project} />
            <OverviewSection project={project} />
            <HighlightsSection project={project} />
            <GallerySection project={project} />
            <RelatedProjectsSection project={project} />
        </main>
    );
}
