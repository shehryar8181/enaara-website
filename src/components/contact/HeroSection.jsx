import HeroBanner from "../ui/HeroBanner";

export default function HeroSection() {
    return (
        <HeroBanner
            image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&auto=format&fit=crop&q=60"
            title={
                <>
                    Contact <span className="text-[4.7vw]!">Enaara</span> <br /> Developers
                </>
            }
            description={
                <>
                    Get in touch with the Enaara Developers team for project inquiries, partnerships, media requests, and general information across our portfolio of urban developments.
                </>
            }
        />
    );
}
