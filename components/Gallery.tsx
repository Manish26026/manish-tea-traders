import React from "react";

const images = [
  {
    url: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=800&auto=format&fit=crop",
    title: "Fresh Tea Leaves",
    alt: "Close up of fresh tea leaves"
  },
  {
    url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop",
    title: "Tea Tasting",
    alt: "Cups of tea showing different liquor strength and colour"
  },
  {
    url: "https://images.unsplash.com/photo-1596710629135-51789dc84594?q=80&w=800&auto=format&fit=crop",
    title: "Warehouse Stock",
    alt: "Sacks of tea in warehouse ready for dispatch"
  },
  {
    url: "https://images.unsplash.com/photo-1564890369478-c5af469afff8?q=80&w=800&auto=format&fit=crop",
    title: "Premium Orthodox",
    alt: "Dried orthodox tea leaves texture"
  },
  {
    url: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop",
    title: "Granular CTC",
    alt: "High quality CTC tea granules"
  },
  {
    url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=800&auto=format&fit=crop",
    title: "Daily Dispatch",
    alt: "Tea production and packaging process"
  }
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-tea-600 font-semibold tracking-wide uppercase text-sm">Our Gallery</span>
          <h2 className="text-3xl font-serif font-bold text-tea-900 sm:text-4xl mt-2">
            A Glimpse of Our Quality
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            From fresh leaves in the garden to the final cup, we ensure quality at every step.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-xl shadow-lg aspect-[4/3] cursor-pointer">
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <h3 className="text-white text-xl font-bold font-serif border-b-2 border-tea-400 pb-1">
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;