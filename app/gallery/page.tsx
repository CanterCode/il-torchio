"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const galleryImages = [
  {
    src: "/images/bolognese.jpg",
    alt: "Fresh tagliatelle pasta with Bolognese ragù",
    caption: "Tagliatelle al Ragù",
    tall: false,
  },
  {
    src: "/images/restaurant-backdrop.webp",
    alt: "Il Torchio restaurant dining room interior",
    caption: "Il Torchio, Westlake",
    tall: true,
  },
  {
    src: "/images/tiramisu.jpeg",
    alt: "Classic tiramisù dessert",
    caption: "Tiramisù della Casa",
    tall: false,
  },
  {
    src: "/images/branzino.png",
    alt: "Whole roasted Mediterranean sea bass",
    caption: "Branzino al Forno",
    tall: true,
  },
  {
    src: "/images/fancy-cocktail-glass-drink.jpg",
    alt: "Craft cocktail at Il Torchio",
    caption: "Il Torchio Negroni",
    tall: false,
  },
  {
    src: "/images/rest-pic.jpg",
    alt: "Dining room at Il Torchio",
    caption: "Il Torchio, Westlake",
    tall: false,
  },
  {
    src: "/images/locally-sourced.png",
    alt: "Locally sourced Texas produce and ingredients",
    caption: "From Our Farmers",
    tall: false,
  },
  {
    src: "/images/wine.jpg",
    alt: "Wine glasses at Il Torchio",
    caption: "The Wine Program",
    tall: true,
  },
  {
    src: "/images/salmon.jpg",
    alt: "Pan-seared salmon dish at Il Torchio",
    caption: "Salmone in Crosta",
    tall: false,
  },
  {
    src: "/images/restaurant-pic.jpg",
    alt: "Interior view of Il Torchio",
    caption: "The Dining Room",
    tall: false,
  },
  {
    src: "/images/shrimp-scampi.jpg",
    alt: "Shrimp scampi dish at Il Torchio",
    caption: "Gamberi allo Scampi",
    tall: false,
  },
  {
    src: "/images/wine-2.jpg",
    alt: "Bottles from the Il Torchio wine cellar",
    caption: "From Our Cellar",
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
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
