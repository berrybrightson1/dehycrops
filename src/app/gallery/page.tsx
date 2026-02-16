"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { cardClasses, cn } from "@/lib/utils";
import galleryData from "@/data/gallery.json";

const categoryDescriptions: Record<string, string> = {
  "Solar Systems": "Our solar-powered dehydration units and installations.",
  Processing: "Crop processing facilities and dehydration workflows.",
  Packaging: "Product packaging and export-ready labeling.",
  Exhibitions: "Trade shows, industry events, and exhibitions.",
};

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredImages = selectedCategory
    ? galleryData.images.filter((img) => img.category === selectedCategory)
    : galleryData.images;

  return (
    <>
      <PageHero
        label="Media Gallery"
        title="Explore Our Work"
        description="Solar systems, processing facilities, packaging, and exhibition presence. All images showcase our operations and impact."
      />

      <section className="border-y border-dehy-brown/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm font-medium text-dehy-green">
            <Filter className="h-4 w-4" />
            Filter by category
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                !selectedCategory
                  ? "bg-dehy-green text-dehy-cream"
                  : "bg-dehy-brown/15 text-dehy-green hover:bg-dehy-brown/25"
              }`}
            >
              All
            </button>
            {galleryData.categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-dehy-green text-dehy-cream"
                    : "bg-dehy-brown/15 text-dehy-green hover:bg-dehy-brown/25"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          {selectedCategory && categoryDescriptions[selectedCategory] && (
            <p className="mt-3 text-sm text-dehy-green/70">
              {categoryDescriptions[selectedCategory]}
            </p>
          )}

          <motion.div layout className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img, i) => (
                <motion.button
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.02 }}
                  onClick={() => setLightboxImage(img.src)}
                  className={cn("group relative aspect-square overflow-hidden", cardClasses)}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dehy-green/90 to-transparent p-4">
                    <p className="text-sm font-medium text-dehy-cream">{img.alt}</p>
                    <p className="text-xs text-dehy-cream/80">{img.category}</p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      <AnimatePresence>
        {lightboxImage && (() => {
          const currentIndex = filteredImages.findIndex((img) => img.src === lightboxImage);
          const prevIndex = currentIndex <= 0 ? filteredImages.length - 1 : currentIndex - 1;
          const nextIndex = currentIndex >= filteredImages.length - 1 ? 0 : currentIndex + 1;
          return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-dehy-green/95 backdrop-blur-sm"
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute right-4 top-4 z-10 rounded-full p-2 text-dehy-cream transition-colors hover:bg-dehy-cream/20"
              aria-label="Close"
            >
              <X className="h-8 w-8" />
            </button>
            {filteredImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setLightboxImage(filteredImages[prevIndex].src); }}
                  className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-dehy-cream/80 transition-colors hover:bg-dehy-cream/20 hover:text-dehy-cream"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-10 w-10" />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setLightboxImage(filteredImages[nextIndex].src); }}
                  className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-dehy-cream/80 transition-colors hover:bg-dehy-cream/20 hover:text-dehy-cream"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-10 w-10" />
                </button>
              </>
            )}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-[90vw] rounded-2xl overflow-hidden bg-dehy-brown/20"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxImage}
                alt="Gallery"
                className="max-h-[85vh] w-auto max-w-full object-contain"
              />
            </motion.div>
          </motion.div>
          );
        })()}
      </AnimatePresence>
    </>
  );
}
