"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/SocialIcons";


const hours = [
  { day: "Monday", hours: "Closed" },
  { day: "Tuesday – Thursday", hours: "5:00 PM – 10:00 PM" },
  { day: "Friday – Saturday", hours: "5:00 PM – 11:00 PM" },
  { day: "Sunday", hours: "5:00 PM – 9:00 PM" },
];

const openings = [
  {
    title: "Line Cook",
    type: "Full-time",
    description: "Join our kitchen team. Passion for technique and Italian cuisine essential.",
  },
  {
    title: "Server",
    type: "Full-time & Part-time",
    description: "Exceptional guests deserve exceptional service. Experience in fine dining preferred.",
  },
  {
    title: "Sommelier",
    type: "Full-time",
    description: "Develop and guide our wine program alongside the team.",
  },
  {
    title: "Host / Hostess",
    type: "Part-time",
    description: "The first impression of every evening. Warmth and composure required.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section
        className="pt-40 pb-16 px-6 text-center"
        style={{ backgroundColor: "var(--surface)" }}
      >
        <p className="section-label mb-4">Westlake, Texas</p>
        <h1
          className="text-5xl md:text-6xl italic"
          style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
        >
          Contact
        </h1>
        <div className="w-16 h-px mx-auto mt-6" style={{ backgroundColor: "var(--gold)" }} />
      </section>

      {/* Contact + Map */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p
                className="text-3xl italic mb-2"
                style={{ fontFamily: "var(--font-playfair)", color: "var(--gold)" }}
              >
                Il Torchio
              </p>
              <p className="text-sm italic mb-8" style={{ color: "var(--cream-muted)" }}>
                Handmade. Sourced. Italian.
              </p>

              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin size={16} style={{ color: "var(--gold)" }} className="mt-1 shrink-0" />
                  <p className="text-sm leading-relaxed" style={{ color: "var(--cream-muted)" }}>
                    600 Solana Blvd<br />Westlake, TX 76262
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone size={16} style={{ color: "var(--gold)" }} className="shrink-0" />
                  <a href="tel:+18175550147" className="text-sm transition-colors" style={{ color: "var(--cream-muted)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream-muted)")}
                  >
                    (817) 555-0147
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Mail size={16} style={{ color: "var(--gold)" }} className="shrink-0" />
                  <div className="space-y-1">
                    <div>
                      <span className="text-xs mr-2" style={{ color: "var(--cream-muted)" }}>General:</span>
                      <a href="mailto:inquiries@iltorchio.com" className="text-sm" style={{ color: "var(--cream-muted)" }}>
                        inquiries@iltorchio.com
                      </a>
                    </div>
                    <div>
                      <span className="text-xs mr-2" style={{ color: "var(--cream-muted)" }}>Reservations:</span>
                      <a href="mailto:reservations@iltorchio.com" className="text-sm" style={{ color: "var(--cream-muted)" }}>
                        reservations@iltorchio.com
                      </a>
                    </div>
                    <div>
                      <span className="text-xs mr-2" style={{ color: "var(--cream-muted)" }}>Private Events:</span>
                      <a href="mailto:events@iltorchio.com" className="text-sm" style={{ color: "var(--cream-muted)" }}>
                        events@iltorchio.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={14} style={{ color: "var(--gold)" }} />
                  <p className="section-label">Hours</p>
                </div>
                <ul className="space-y-2">
                  {hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-6 text-sm">
                      <span style={{ color: "var(--cream-muted)" }}>{h.day}</span>
                      <span style={{ color: h.hours === "Closed" ? "var(--cream-muted)" : "var(--cream)" }}>
                        {h.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social */}
              <div className="flex gap-4 mb-8">
                <a href="https://instagram.com/iltorchiowestlake" target="_blank" rel="noopener noreferrer" aria-label="Il Torchio on Instagram"
                  className="transition-colors p-3 -m-3" style={{ color: "var(--cream-muted)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream-muted)")}
                >
                  <InstagramIcon size={20} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Il Torchio on Facebook"
                  className="transition-colors p-3 -m-3" style={{ color: "var(--cream-muted)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream-muted)")}
                >
                  <FacebookIcon size={20} />
                </a>
              </div>

              <div className="w-full h-px my-6" style={{ backgroundColor: "var(--border)" }} />
              <p className="text-xs italic" style={{ color: "var(--cream-muted)" }}>
                Valet parking available Thursday–Saturday
              </p>
            </motion.div>

            {/* Decorative Map Card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative overflow-hidden flex items-center justify-center"
              style={{
                backgroundColor: "#161a20",
                border: "1px solid var(--border)",
                minHeight: "420px",
              }}
              aria-hidden="true"
            >
              {/* SVG street grid decoration */}
              <svg
                className="absolute inset-0 w-full h-full opacity-20"
                viewBox="0 0 400 400"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Horizontal streets */}
                {[60, 120, 180, 240, 300, 360].map((y) => (
                  <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} stroke="#c9a55a" strokeWidth="0.5" />
                ))}
                {/* Vertical streets */}
                {[50, 110, 180, 250, 320, 380].map((x) => (
                  <line key={`v${x}`} x1={x} y1="0" x2={x} y2="400" stroke="#c9a55a" strokeWidth="0.5" />
                ))}
                {/* Diagonal road */}
                <line x1="0" y1="200" x2="400" y2="120" stroke="#c9a55a" strokeWidth="1" />
                <line x1="0" y1="260" x2="400" y2="180" stroke="#c9a55a" strokeWidth="0.5" />
              </svg>

              {/* Center content */}
              <div className="relative z-10 text-center px-8 py-10">
                <div className="flex justify-center mb-4">
                  <MapPin size={36} style={{ color: "var(--gold)" }} />
                </div>
                <p
                  className="text-2xl italic mb-2"
                  style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
                >
                  Il Torchio
                </p>
                <p className="text-sm mb-1" style={{ color: "var(--cream-muted)" }}>
                  600 Solana Blvd
                </p>
                <p className="text-sm mb-6" style={{ color: "var(--cream-muted)" }}>
                  Westlake, TX 76262
                </p>
                <div className="w-12 h-px mx-auto" style={{ backgroundColor: "var(--gold)" }} />
                <p className="text-xs mt-5 italic" style={{ color: "var(--cream-muted)" }}>
                  Solana Business Park · Westlake, Texas
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="py-20 lg:py-28 px-6" style={{ backgroundColor: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="w-full h-px mb-16" style={{ backgroundColor: "var(--border)" }} />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl mb-12"
          >
            <p className="section-label mb-3">Join the Team</p>
            <h2
              className="text-3xl md:text-4xl mb-5"
              style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
            >
              Work With Us
            </h2>
            <p className="text-base leading-relaxed" style={{ color: "var(--cream-muted)" }}>
              Il Torchio is always looking for passionate, detail-oriented people who share our commitment to hospitality. Whether you&rsquo;re front of house, back of house, or in the cellar — if you believe that a great meal can change someone&rsquo;s night, we&rsquo;d love to hear from you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {openings.map((opening, i) => (
              <motion.div
                key={opening.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 border flex flex-col"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-alt)" }}
              >
                <div className="flex-1">
                  <h3
                    className="text-lg mb-2"
                    style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
                  >
                    {opening.title}
                  </h3>
                  <span
                    className="inline-block text-xs px-2 py-1 mb-3 tracking-wide"
                    style={{
                      backgroundColor: "rgba(201,165,90,0.12)",
                      color: "var(--gold)",
                      border: "1px solid rgba(201,165,90,0.3)",
                    }}
                  >
                    {opening.type}
                  </span>
                  <p className="text-xs mb-1" style={{ color: "var(--cream-muted)" }}>
                    Westlake, TX
                  </p>
                  <p className="text-sm mt-3 leading-relaxed" style={{ color: "var(--cream-muted)" }}>
                    {opening.description}
                  </p>
                </div>
                <a
                  href="mailto:careers@iltorchio.com"
                  className="inline-flex items-center gap-2 mt-5 py-2 text-xs tracking-widest uppercase transition-colors"
                  style={{ color: "var(--gold)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold-light)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold)")}
                >
                  Send Your Resume
                  <Send size={12} />
                </a>
              </motion.div>
            ))}
          </div>

          <p className="text-sm italic" style={{ color: "var(--cream-muted)" }}>
            Don&rsquo;t see your role listed? We&rsquo;re always open to meeting exceptional hospitality professionals. Reach out at{" "}
            <a href="mailto:careers@iltorchio.com" style={{ color: "var(--gold)" }}>
              careers@iltorchio.com
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
