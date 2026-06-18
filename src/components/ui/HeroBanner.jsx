export default function HeroBanner({
    image,
    title,
    description,
}) {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${image}')` }}
                aria-hidden="true"
            />

            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(180deg, #000000 0%, rgba(0, 0, 0, 0.55) 50.48%, #000000 100%)",
                }}
                aria-hidden="true"
            />

            <div className="relative z-10 flex h-full flex-col justify-end pb-[3vw] mx-auto max-w-[90%]">
                <div className="max-w-[40vw]">
                    <h1 className="text-[4.7vw]! mb-[1vw]">{title}</h1>
                </div>

                {description && (
                    <div className="max-w-[40vw]">
                        <p className="text-[1.3vw]!">{description}</p>
                    </div>
                )}
            </div>
        </section>
    );
}
