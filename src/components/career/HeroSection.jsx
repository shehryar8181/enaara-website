import HeroBanner from "../ui/HeroBanner";

export default function HeroSection() {
    return (
        <HeroBanner
            image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNhcmVlcnxlbnwwfHwwfHx8MA%3D%3D"
            title={
                <>
                    Career At <span className="text-[4.7vw]!">Enaara</span> <br />
                    Developers
                </>
            }
            description={
                <>
                    Join a team of professionals who bring expertise, accountability, and vision to every development across Pakistan&apos;s most active urban markets.
                </>
            }
        />
    );
}
