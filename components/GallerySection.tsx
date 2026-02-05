
import React from 'react';

const GallerySection: React.FC = () => {
  const images = [
    { src: 'https://picsum.photos/seed/turkesa1/800/600', alt: 'Outdoor Dining' },
    { src: 'https://picsum.photos/seed/turkesa2/800/600', alt: 'Signature Pasta' },
    { src: 'https://picsum.photos/seed/turkesa3/800/600', alt: 'Morning View' },
    { src: 'https://picsum.photos/seed/turkesa4/800/600', alt: 'Fresh Brew' },
    { src: 'https://picsum.photos/seed/turkesa5/800/600', alt: 'Cozy Interiors' },
    { src: 'https://picsum.photos/seed/turkesa6/800/600', alt: 'Traditional Tapa' },
  ];

  return (
    <section id="gallery" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">The Ambiance</h2>
          <div className="w-24 h-1 bg-[#059aa0] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-xl mx-auto">
            Experience the serenity of Tanay through our lens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <div key={i} className="group relative overflow-hidden bg-gray-200 aspect-[4/3]">
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#059aa0]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-lg font-medium tracking-widest uppercase">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
