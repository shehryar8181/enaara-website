import HeroBanner from "../ui/HeroBanner";

export default function HeroSection() {
    return (
        <HeroBanner
            image="/msr-1.png"
            title={
                <>
                    Our <span className="text-[4.7vw]!">Developemtns</span>
                </>
            }
            description={
                <>
                    A growing portfolio of prime urban developments across retail, hospitality, commercial, and office sectors in Pakistan.
                </>
            }
        />
    );
}
