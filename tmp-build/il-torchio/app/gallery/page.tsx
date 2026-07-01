"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=80",
    alt: "Fresh tagliatelle pasta at Il Torchio",
    caption: "Tagliatelle al Ragù",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    alt: "Il Torchio restaurant dining room interior",
    caption: "Il Torchio, Westlake",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80",
    alt: "Classic tiramisù dessert",
    caption: "Tiramisù della Casa",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    alt: "Fresh pasta being rolled by hand",
    caption: "Made by Hand, Every Morning",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1560508180-03f285f67ded?w=800&q=80",
    alt: "Il Torchio cocktail",
    caption: "Il Torchio Negroni",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80",
    alt: "Private dining table setting",
    caption: "Il Torchio, Westlake",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    alt: "Wood-fired flatbread from the kitchen",
    caption: "From the Wood-Fired Station",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80",
    alt: "Wine glasses at Il Torchio",
    caption: "Il Torchio, Westlake",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
    alt: "Sommelier pouring red wine",
    caption: "The Wine Program",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Plated dish at Il Torchio",
    caption: "Il Torchio, Westlake",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800&q=80",
    alt: "Bruschetta appetizer",
    caption: "From the Antipasti",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80",
    alt: "The bar at Il Torchio",
    caption: "The Bar",
    tall: true,
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section
        className="pt-40 pb-16 px-6 text-center"
        style={{ backgroundColor: "var(--surface)" }}
      >
        <p className="section-label mb-4">Il Torchio</p>
        <h1
          className="text-5xl md:text-6xl italic"
          style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
        >
          Gallery
        </h1>
        <div className="w-16 h-px mx-auto mt-6" style={{ backgroundColor: "var(--gold)" }} />
      </section>

      {/* Masonry grid */}
      <section className="py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-0">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="break-inside-avoid mb-4 relative group overflow-hidden cursor-default"
              style={{ display: "block" }}
            >
              <div className={`relative w-full ${img.tall ? "aspect-[3/4]" : "aspect-square"}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                {/* Caption overlay */}
                <div
                  className="absolute inset-0 flex items-end p-5 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  style={{ background: "linear-gradient(to top, rgba(17,17,17,0.85) 0%, transparent 60%)" }}
                >
                  <p
                    className="text-sm italic"
                    style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
                  >
                    {img.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
