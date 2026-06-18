import HeroBanner from "../ui/HeroBanner";

export default function HeroSection() {
    return (
        <HeroBanner
            image="https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWJvdXQlMjB1cyUyMGNvbXBhbnl8ZW58MHx8MHx8fDA%3D"
            title={<> About <span className="text-[4.7vw]!">Enaara</span> <br /> Developers</>}
            description={
                <>
                    Illuminating Value. Defining Form. A real estate development company committed to delivering high quality developments across prime urban locations.
                    <br />
                    Delivering developments across retail, hospitality, commercial, and office sectors in Pakistan's most active urban markets.
                </>
            }
        />
    );
}