import { motion, AnimatePresence } from "motion/react";
import { collections } from "../data/photos";
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Collection, Photo } from "../types";

export default function Gallery() {
  const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const openCollection = (collection: Collection) => {
    setSelectedCollection(collection);
    document.body.style.overflow = "hidden";
  };

  const closeCollection = () => {
    setSelectedCollection(null);
    setActivePhotoIndex(null);
    document.body.style.overflow = "auto";
  };

  const nextPhoto = () => {
    if (selectedCollection && activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex + 1) % selectedCollection.photos.length);
    }
  };

  const prevPhoto = () => {
    if (selectedCollection && activePhotoIndex !== null) {
      setActivePhotoIndex((activePhotoIndex - 1 + selectedCollection.photos.length) % selectedCollection.photos.length);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedCollection) return;
      if (e.key === "Escape") closeCollection();
      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "ArrowLeft") prevPhoto();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCollection, activePhotoIndex]);

  return (
    <section id="portfolio" className="py-32 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 mb-4 block">Collections</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-none mb-6">
              THE PORTFOLIO
            </h2>
            <p className="text-sm md:text-lg text-white/50 font-light leading-relaxed tracking-wide">
              A curated selection of aviation photography, ranging from high-speed tactical maneuvers to the elegant silhouettes of commercial airliners.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-white/40">
            <span>Filter:</span>
            <button className="text-white border-b border-white/40 pb-1">All</button>
            <button className="hover:text-white transition-colors">Military</button>
            <button className="hover:text-white transition-colors">Commercial</button>
            <button className="hover:text-white transition-colors">Vintage</button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => openCollection(collection)}
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-white/5">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  src={collection.coverImage}
                  alt={collection.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm">
                    <ArrowRight size={24} className="text-white" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold tracking-tight uppercase group-hover:text-white/80 transition-colors">
                    {collection.title}
                  </h3>
                  <span className="text-[10px] uppercase tracking-widest text-white/30">
                    {collection.photos.length} Photos
                  </span>
                </div>
                <p className="text-xs text-white/40 font-light leading-relaxed tracking-wide line-clamp-2">
                  {collection.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Collection Detail Modal */}
      <AnimatePresence>
        {selectedCollection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black overflow-y-auto no-scrollbar"
          >
            <div className="min-h-screen p-6 md:p-20">
              <button
                onClick={closeCollection}
                className="fixed top-10 right-10 text-white/50 hover:text-white transition-colors z-[110]"
              >
                <X size={32} />
              </button>

              <div className="max-w-7xl mx-auto">
                <header className="mb-20 max-w-3xl">
                  <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 mb-4 block">Collection</span>
                  <h2 className="text-4xl md:text-7xl font-bold tracking-tighter leading-none mb-8 uppercase">
                    {selectedCollection.title}
                  </h2>
                  <p className="text-sm md:text-xl text-white/60 font-light leading-relaxed tracking-wide">
                    {selectedCollection.description}
                  </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {selectedCollection.photos.map((photo, idx) => (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="group cursor-pointer"
                      onClick={() => setActivePhotoIndex(idx)}
                    >
                      <div className="relative aspect-video overflow-hidden mb-4 bg-white/5">
                        <img
                          src={photo.url}
                          alt={photo.title}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold tracking-widest uppercase text-white/70 group-hover:text-white transition-colors">
                          {photo.title}
                        </h4>
                        <span className="text-[10px] text-white/30 uppercase tracking-widest">
                          {photo.category}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Lightbox Overlay */}
            <AnimatePresence>
              {activePhotoIndex !== null && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[120] bg-black/98 flex flex-col items-center justify-center p-4 md:p-10"
                >
                  <button
                    onClick={() => setActivePhotoIndex(null)}
                    className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-[130]"
                  >
                    <X size={32} />
                  </button>

                  <button
                    onClick={prevPhoto}
                    className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors z-[130]"
                  >
                    <ChevronLeft size={48} />
                  </button>
                  <button
                    onClick={nextPhoto}
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors z-[130]"
                  >
                    <ChevronRight size={48} />
                  </button>

                  <div className="relative w-full h-full flex flex-col items-center justify-center gap-8">
                    <motion.div
                      key={activePhotoIndex}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="relative max-w-5xl max-h-[70vh] w-full h-full flex items-center justify-center"
                    >
                      <img
                        src={selectedCollection.photos[activePhotoIndex].url}
                        alt={selectedCollection.photos[activePhotoIndex].title}
                        className="max-w-full max-h-full object-contain shadow-2xl"
                        referrerPolicy="no-referrer"
                      />
                    </motion.div>

                    <div className="text-center max-w-2xl">
                      <h3 className="text-2xl font-bold tracking-tight mb-2 uppercase">
                        {selectedCollection.photos[activePhotoIndex].title}
                      </h3>
                      <p className="text-sm text-white/50 font-light leading-relaxed tracking-wide">
                        {selectedCollection.photos[activePhotoIndex].description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
