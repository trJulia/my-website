export default function Art() {
    // Put images in public/images/art and list them here (filenames are examples)
    const gallery = [
    "/images/art/piece-01.jpg",
    "/images/art/piece-02.jpg",
    "/images/art/piece-03.jpg",
    ];
    return (
    <>
    <h1 className="text-3xl font-semibold">Art</h1>
    <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
    {gallery.map((src) => (
    <figure key={src} className="overflow-hidden rounded-xl border">
    <img src={src} alt="" className="w-full h-40 object-cover" />
    </figure>
    ))}
    </div>
    </>
    );
    }