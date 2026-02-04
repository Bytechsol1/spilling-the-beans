import React from 'react';

const IMAGES = [
  "https://picsum.photos/seed/coffee1/600/600",
  "https://picsum.photos/seed/latte/600/600",
  "https://picsum.photos/seed/cafe/600/800",
  "https://picsum.photos/seed/beans/600/600",
  "https://picsum.photos/seed/pastry/600/600",
  "https://picsum.photos/seed/barista/600/800",
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-coffee-900 font-serif">The Vibe</h2>
          <p className="text-stone-600 mt-2">A peek inside Spilling the Beans</p>
        </div>
        
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {IMAGES.map((src, idx) => (
            <div key={idx} className="break-inside-avoid relative group overflow-hidden rounded-xl cursor-pointer">
              <img 
                src={src} 
                alt={`Gallery ${idx + 1}`} 
                className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif text-lg tracking-widest uppercase border border-white px-4 py-2">
                  View
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};