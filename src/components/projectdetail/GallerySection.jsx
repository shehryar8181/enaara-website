import Image from "next/image";

const GALLERY_ROWS = [
    { count: 2, height: "h-[30vw]" },
    { count: 3, height: "h-[30vw]" },
    { count: 2, height: "h-[30vw]" },
    { count: 1, height: "h-[40vw]" },
];

function GalleryImage({ src, alt, className }) {
    return (
        <div className={`relative overflow-hidden ${className}`}>
            <Image
                src={src}
                alt={alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
            />
        </div>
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
        <section className="bg-black pt-[10vw]">
            <div className="mx-auto flex max-w-[90%] flex-col gap-[0.8vw]">
                {GALLERY_ROWS.map((row, rowIndex) => {
                    const images = gallery.slice(imageIndex, imageIndex + row.count);
                    imageIndex += row.count;

                    return (
                        <div
                            key={rowIndex}
                            className={`grid gap-[0.8vw] ${row.count === 1 ? "grid-cols-1" : row.count === 2 ? "grid-cols-2" : "grid-cols-3"}`}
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
