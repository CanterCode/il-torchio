"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { Users, ChefHat, Wine, Monitor, Car, Mail, Phone } from "lucide-react";


export default function PrivateDiningPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center justify-center overflow-hidden" style={{ height: "80vh", minHeight: "500px" }}>
        <Image
          src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1920&q=80"
          alt="Elegantly set private dining table at Il Torchio"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.62)" }} />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-3xl"
        >
          <p className="section-label mb-5">Private Dining</p>
          <h1
            className="text-4xl md:text-6xl lg:text-7xl italic leading-tight"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          >
            An Extraordinary Evening,<br />Made Entirely for You
          </h1>
        </motion.div>
      </section>

      {/* Overview */}
      <section className="py-20 lg:py-28 px-6" style={{ backgroundColor: "var(--surface)" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="w-16 h-px mb-8" style={{ backgroundColor: "var(--gold)" }} />
          <p className="text-lg leading-relaxed" style={{ color: "var(--cream-muted)" }}>
            The private dining room at Il Torchio seats up to 20 guests and is available for full buyouts Tuesday through Sunday. Corporate dinners, rehearsal dinners, milestone celebrations, intimate proposals — we&rsquo;ve done them all, and we bring the same standard of cooking and service to every table.
          </p>
        </motion.div>
      </section>

      {/* What's Included */}
      <section className="py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="section-label mb-3">The Details</p>
            <h2
              className="text-3xl md:text-4xl"
              style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
            >
              What&rsquo;s Included
            </h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: <Users size={28} />, title: "Dedicated Service Team", body: "Your own server and support staff for the entire evening, focused solely on your table." },
              { icon: <ChefHat size={28} />, title: "Custom Menu", body: "Chef Marco creates a personalized menu with you — dietary needs, preferences, and moments considered." },
              { icon: <Wine size={28} />, title: "Full Bar Program", body: "Complete access to our wine list, cocktail program, and reserve selections. Sommelier available upon request." },
              { icon: <Monitor size={28} />, title: "AV Capability", body: "Integrated screen, HDMI connectivity, and ambient music control for presentations or entertainment." },
              { icon: <Car size={28} />, title: "Complimentary Valet", body: "Valet parking is provided at no charge for all private dining guests." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-7 border w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              >
                <div className="mb-4" style={{ color: "var(--gold)" }}>
                  {item.icon}
                </div>
                <h3
                  className="text-lg mb-3"
                  style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--cream-muted)" }}>
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Buyouts */}
      <section className="py-20 lg:py-24 px-6" style={{ backgroundColor: "var(--surface)" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="w-16 h-px mb-8" style={{ backgroundColor: "var(--gold)" }} />
          <p className="section-label mb-3">Full Buyouts</p>
          <h2
            className="text-3xl md:text-4xl mb-6"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          >
            The Whole Restaurant
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--cream-muted)" }}>
            Il Torchio is available for full restaurant buyouts on Monday evenings — our regular day off — and on select Sunday afternoons. The full space accommodates 52 guests across the main dining room, bar, and private room. Ideal for corporate events, large family celebrations, and occasions where the setting should feel entirely yours.
          </p>
        </motion.div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 lg:py-28 px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2
            className="text-3xl md:text-4xl mb-5"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          >
            Ready to Plan Your Event?
          </h2>
          <p className="text-base mb-10 leading-relaxed" style={{ color: "var(--cream-muted)" }}>
            Our events team is available to discuss your vision, walk you through menu options, and confirm availability. Reach out — we&rsquo;d love to hear from you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            <a
              href="mailto:events@iltorchio.com"
              className="flex items-center justify-center gap-3 px-6 py-5 border transition-all duration-200 group"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--gold)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
            >
              <Mail size={18} style={{ color: "var(--gold)" }} />
              <div className="text-left">
                <p className="text-xs tracking-wide mb-1" style={{ color: "var(--cream-muted)" }}>Email</p>
                <p className="text-sm" style={{ color: "var(--cream)" }}>events@iltorchio.com</p>
              </div>
            </a>
            <a
              href="tel:+18175550147"
              className="flex items-center justify-center gap-3 px-6 py-5 border transition-all duration-200"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--gold)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
            >
              <Phone size={18} style={{ color: "var(--gold)" }} />
              <div className="text-left">
                <p className="text-xs tracking-wide mb-1" style={{ color: "var(--cream-muted)" }}>Call</p>
                <p className="text-sm" style={{ color: "var(--cream)" }}>(817) 555-0147</p>
              </div>
            </a>
          </div>
          <p className="text-xs italic" style={{ color: "var(--cream-muted)" }}>
            We typically respond within one business day.
          </p>
        </motion.div>
      </section>
    </>
  );
}
