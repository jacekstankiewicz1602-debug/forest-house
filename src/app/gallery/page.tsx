"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import Image from "next/image";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    { id: 1, title: "Canopy Light", desc: "Morning light filtering through the ancient pine branches.", aspect: "aspect-square", src: "https://plus.unsplash.com/premium_photo-1683910702994-b412b9a76a12?q=80&w=1500&auto=format" },
    { id: 2, title: "River Stones", desc: "Crystal clear water flowing over smooth river rocks.", aspect: "aspect-video", src: "https://images.unsplash.com/photo-1767948156141-42785b949ed6?q=80&w=1500&auto=format" },
    { id: 3, title: "Deep Valley", desc: "The surrounding ravine as seen from the edge of the property.", aspect: "aspect-[3/4]", src: "https://images.unsplash.com/photo-1760601743743-99f3baf930f1?q=80&w=1500&auto=format" },
    { id: 4, title: "Midnight Sky", desc: "The constellations visible from the master suite balcony.", aspect: "aspect-square", src: "https://images.unsplash.com/photo-1758622067809-76c656bba0d7?q=80&w=1500&auto=format" },
    { id: 5, title: "Autumn Leaves", desc: "The vibrant colors of the changing seasons on the reserve.", aspect: "aspect-video", src: "https://plus.unsplash.com/premium_photo-1709679575394-fe05f1f14004?q=80&w=1500&auto=format" },
    { id: 6, title: "Fog Layers", desc: "Morning mist settling deep in the valley below the estate.", aspect: "aspect-[4/3]", src: "https://images.unsplash.com/photo-1728649072511-bd946044a63b?q=80&w=1500&auto=format" },
  ];

  return (
    <div className="flex flex-col min-h-screen pt-32 px-6 max-w-7xl mx-auto w-full">
      <section className="mb-20 text-center">
        <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">Visual Interpretations</h1>
        <p className="text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
          At Forest Haven, we believe the true beauty of nature must be experienced firsthand. 
          Here is a glimpse of the sanctuary and its untamed surroundings.
        </p>
      </section>

      {/* Masonry-style Grid */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 mb-32">
        {images.map((img, index) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            className={`relative rounded-sm overflow-hidden glass-card group cursor-pointer w-full inline-block ${img.aspect}`}
            onClick={() => setSelectedImage(img.id)}
          >
            <Image 
              src={img.src}
              alt={img.title}
              fill
              className="object-cover transform group-hover:scale-110 transition-transform duration-1000"
              unoptimized
            />

            {/* Hover Content */}
            <div className="absolute inset-0 z-20 bg-forest-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
              <ZoomIn className="text-gold-400 mb-4" size={32} />
              <h3 className="font-serif text-xl text-white mb-2">{img.title}</h3>
              <p className="text-white/60 text-sm font-light uppercase tracking-widest border-t border-white/10 pt-2">View Full Size</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/95 backdrop-blur-xl p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-50"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            
            {images.filter(img => img.id === selectedImage).map(img => (
              <motion.div 
                key={img.id}
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="max-w-4xl w-full flex flex-col items-center text-center mt-12"
                onClick={(e) => e.stopPropagation()}
              >
                <div className={`w-full ${img.aspect} max-h-[70vh] bg-forest-900 rounded-sm mb-8 relative overflow-hidden shadow-2xl border border-white/10`}>
                  <Image 
                    src={img.src}
                    alt={img.title}
                    fill
                    className="object-cover"
                    priority
                    unoptimized
                  />
                </div>
                <h2 className="font-serif text-3xl text-white mb-4">{img.title}</h2>
                <p className="text-white/60 font-light text-lg max-w-2xl">{img.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
