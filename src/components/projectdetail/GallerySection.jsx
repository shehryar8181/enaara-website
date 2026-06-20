import ParallaxImage from "../ui/ParallaxImage";

const GALLERY_ROWS = [
    { count: 2, height: "h-48 lg:h-[30vw]" },
    { count: 3, height: "h-48 lg:h-[30vw]" },
    { count: 2, height: "h-48 lg:h-[30vw]" },
    { count: 1, height: "h-56 lg:h-[40vw]" },
];

function getGridClass(count) {
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-1 sm:grid-cols-2";
    return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
}

function GalleryImage({ src, alt, className }) {
    return (
        <ParallaxImage
            src={src}
            alt={alt}
            className={`w-full ${className}`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
    );
}

export default function GallerySection({ project }) {
    const { gallery } = project;

    if (!gallery?.length) {
        return null;
    }

    const alt = project.title.join(" ");
    let imageIndex = 0;

    return (
        <section className="bg-black pt-10 lg:pt-[10vw]">
            <div className="mx-auto flex max-w-[95%] flex-col gap-2 lg:max-w-[90%] lg:gap-[0.8vw]">
                {GALLERY_ROWS.map((row, rowIndex) => {
                    const images = gallery.slice(imageIndex, imageIndex + row.count);
                    imageIndex += row.count;

                    return (
                        <div
                            key={rowIndex}
                            className={`grid gap-2 lg:gap-[0.8vw] ${getGridClass(row.count)}`}
                        >
                            {images.map((src, index) => (
                                <GalleryImage
                                    key={`${rowIndex}-${index}`}
                                    src={src}
                                    alt={`${alt} gallery ${imageIndex - images.length + index + 1}`}
                                    className={row.height}
                                />
                            ))}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
