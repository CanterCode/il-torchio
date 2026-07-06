"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { ChevronDown, UtensilsCrossed } from "lucide-react";


const featuredDishes = [
  {
    name: "Tagliatelle al Ragù",
    description: "48-hour Bolognese, 44 Farms beef, Mulino Marino pasta",
    image: "/images/bolognese.jpg",
    alt: "Fresh tagliatelle pasta with Bolognese ragù",
  },
  {
    name: "Branzino al Forno",
    description: "Whole roasted sea bass, capers, olives, fingerling potatoes",
    image: "/images/branzino.png",
    alt: "Whole roasted Mediterranean sea bass",
  },
  {
    name: "Tiramisù della Casa",
    description: "House-made ladyfingers, Illy espresso, mascarpone — daily",
    image: "/images/tiramisu.jpeg",
    alt: "Classic tiramisù dessert",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/images/restaurant-backdrop.webp"
          alt="Il Torchio restaurant interior — warm candlelit dining room"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.55)" }} />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-label mb-6"
          >
            Westlake, Texas
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-5xl md:text-7xl lg:text-8xl italic leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          >
            Where Every Dish<br />Tells a Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl mb-10 mx-auto max-w-md"
            style={{ color: "var(--cream-muted)" }}
          >
            Handcrafted Italian cuisine rooted in tradition, raised in Texas.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/reservations"
              className="px-8 py-3 text-sm tracking-widest uppercase transition-all duration-200 border"
              style={{ fontFamily: "var(--font-inter)", color: "var(--gold)", borderColor: "var(--gold)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "var(--gold)";
                (e.currentTarget as HTMLElement).style.color = "#111";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                (e.currentTarget as HTMLElement).style.color = "var(--gold)";
              }}
            >
              Reserve a Table
            </Link>
            <Link
              href="/menu"
              className="px-8 py-3 text-sm tracking-widest uppercase transition-all duration-200"
              style={{
                fontFamily: "var(--font-inter)",
                color: "var(--cream)",
                backgroundColor: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(242,234,216,0.3)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "var(--cream)";
                (e.currentTarget as HTMLElement).style.color = "#111";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.1)";
                (e.currentTarget as HTMLElement).style.color = "var(--cream)";
              }}
            >
              View Menu
            </Link>
          </motion.div>
        </div>
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            style={{ color: "var(--gold)" }}
          >
            <ChevronDown size={28} />
          </motion.div>
        </motion.div>
      </section>

      {/* Pull Quote */}
      <section style={{ backgroundColor: "var(--surface)" }} className="py-20 lg:py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-px mx-auto mb-10" style={{ backgroundColor: "var(--gold)" }} />
          <motion.blockquote
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-2xl md:text-3xl lg:text-4xl italic leading-relaxed mb-8"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          >
            &ldquo;We don&rsquo;t use shortcuts. We use 00 flour from Piemonte, farms we know by name, and recipes that have been in the family for generations.&rdquo;
          </motion.blockquote>
          <p className="text-sm tracking-wide" style={{ color: "var(--cream-muted)", fontFamily: "var(--font-inter)" }}>
            — Marco Ferretti, Owner &amp; Executive Chef
          </p>
          <div className="w-16 h-px mx-auto mt-10" style={{ backgroundColor: "var(--gold)" }} />
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-14"
          >
            <h2
              className="text-3xl md:text-4xl"
              style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
            >
              A Few Things We&rsquo;re Known For
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, i) => (
              <motion.article
                key={dish.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.12 }}
                className="group"
              >
                <div className="relative aspect-square overflow-hidden mb-5">
                  <Image
                    src={dish.image}
                    alt={dish.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h3
                  className="text-xl mb-2 pb-1 inline-block border-b transition-colors duration-200"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    color: "var(--cream)",
                    borderBottomColor: "transparent",
                  }}
                >
                  {dish.name}
                </h3>
                <p className="text-sm" style={{ color: "var(--cream-muted)" }}>
                  {dish.description}
                </p>
              </motion.article>
            ))}
          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/menu"
              className="inline-block py-3 text-sm tracking-widest uppercase transition-colors"
              style={{ color: "var(--gold)" }}
            >
              Explore the Full Menu →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section style={{ backgroundColor: "var(--surface)" }} className="py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="relative w-full aspect-[4/3] max-h-[420px] overflow-hidden lg:aspect-[4/5] lg:max-h-none"
            >
              <Image
                src="/images/locally-sourced.png"
                alt="Locally sourced Texas produce and ingredients used at Il Torchio"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <p className="section-label mb-4">Our Philosophy</p>
              <h2
                className="text-3xl md:text-4xl mb-6"
                style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
              >
                From the Farm to Your Fork
              </h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: "var(--cream-muted)" }}>
                <p>
                  We source our beef from 44 Farms in Cameron, Texas — grass-fed, dry-aged, and raised with care. Our Heritage pork comes from Yonder Way Farm in Brenham. Produce arrives from DFW farmers markets and local Texas growers we&rsquo;ve built relationships with over years.
                </p>
                <p>
                  Our 00 flour is imported from Mulino Marino in Piemonte — the same stone-milled grain that has defined northern Italian pasta for generations. Every pasta is rolled by hand each morning. Every sauce begins with nothing but good ingredients and time.
                </p>
                <p>
                  Every dessert is made in-house. Every cannoli shell is fried to order. We don&rsquo;t take shortcuts, because shortcuts don&rsquo;t make memories.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Private Dining CTA */}
      <section style={{ backgroundColor: "var(--surface-alt)" }} className="py-20 lg:py-28 px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="flex justify-center mb-6" style={{ color: "var(--gold)" }}>
            <UtensilsCrossed size={36} />
          </div>
          <h2
            className="text-3xl md:text-4xl mb-5"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          >
            An Evening Made Just for You
          </h2>
          <p className="text-base mb-8 leading-relaxed" style={{ color: "var(--cream-muted)" }}>
            Our private dining room seats up to 20 guests and is available for full buyouts, rehearsal dinners, corporate events, milestone celebrations, and intimate evenings that deserve their own space.
          </p>
          <Link
            href="/private-dining"
            className="inline-block px-8 py-3 text-sm tracking-widest uppercase transition-all duration-200 border"
            style={{ fontFamily: "var(--font-inter)", color: "var(--gold)", borderColor: "var(--gold)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "var(--gold)";
              (e.currentTarget as HTMLElement).style.color = "#111";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
              (e.currentTarget as HTMLElement).style.color = "var(--gold)";
            }}
          >
            Inquire About Private Dining
          </Link>
        </motion.div>
      </section>

      {/* Reservations CTA */}
      <section className="relative py-28 lg:py-36 px-6 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
          alt="Candlelit table setting at Il Torchio"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.68)" }} />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative z-10 max-w-xl mx-auto text-center"
        >
          <h2
            className="text-3xl md:text-4xl italic mb-5"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          >
            Reservations are recommended
          </h2>
          <p className="text-base mb-8" style={{ color: "var(--cream-muted)" }}>
            We hold tables for walk-in guests Tuesday through Thursday. For weekends, please book in advance.
          </p>
          <Link
            href="/reservations"
            className="inline-block px-8 py-3 text-sm tracking-widest uppercase transition-all duration-200 mb-5 border"
            style={{ fontFamily: "var(--font-inter)", color: "var(--gold)", borderColor: "var(--gold)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "var(--gold)";
              (e.currentTarget as HTMLElement).style.color = "#111";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
              (e.currentTarget as HTMLElement).style.color = "var(--gold)";
            }}
          >
            Make a Reservation
          </Link>
          <p className="text-sm block" style={{ color: "var(--cream-muted)" }}>
            Or call us at{" "}
            <a href="tel:+18175550147" style={{ color: "var(--cream)" }}>
              (817) 555-0147
            </a>
          </p>
        </motion.div>
      </section>
    </>
  );
}
