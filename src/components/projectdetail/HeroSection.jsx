import HeroBanner from "../ui/HeroBanner";

export default function HeroSection({ project }) {
    return (
        <HeroBanner
            image={project.heroImage}
            title={
                <>
                    {project.title[0]}{project.title[1]}
                </>
            }
            description={project.heroDescription}
        />
    );
}
