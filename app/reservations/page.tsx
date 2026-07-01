"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { Phone, Mail, Clock, MapPin, ExternalLink } from "lucide-react";


const hours = [
  { day: "Monday", hours: "Closed" },
  { day: "Tuesday", hours: "5:00 PM – 10:00 PM" },
  { day: "Wednesday", hours: "5:00 PM – 10:00 PM" },
  { day: "Thursday", hours: "5:00 PM – 10:00 PM" },
  { day: "Friday", hours: "5:00 PM – 11:00 PM" },
  { day: "Saturday", hours: "5:00 PM – 11:00 PM" },
  { day: "Sunday", hours: "5:00 PM – 9:00 PM" },
];

export default function ReservationsPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-40 pb-20 px-6 text-center"
        style={{ backgroundColor: "var(--surface)" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">Il Torchio · Westlake, Texas</p>
          <h1
            className="text-5xl md:text-6xl italic mb-5"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          >
            Join Us for Dinner
          </h1>
          <p className="text-base max-w-md mx-auto" style={{ color: "var(--cream-muted)" }}>
            Dinner service Tuesday through Sunday. Bar opens 30 minutes before service.
          </p>
          <div className="w-16 h-px mx-auto mt-8" style={{ backgroundColor: "var(--gold)" }} />
        </motion.div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* OpenTable Widget */}
            <div className="lg:col-span-2">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {/* Mocked OpenTable widget */}
                <div
                  className="p-8 md:p-10 mb-10"
                  style={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                    borderRadius: "2px",
                  }}
                >
                  {/* OpenTable branding */}
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "var(--cream-muted)" }}>
                        Reserve via
                      </p>
                      <p
                        className="text-2xl font-bold"
                        style={{ color: "#da3743", fontFamily: "var(--font-inter)" }}
                      >
                        OpenTable
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm" style={{ color: "var(--cream)" }}>Il Torchio</p>
                      <p className="text-xs" style={{ color: "var(--cream-muted)" }}>Westlake, TX</p>
                    </div>
                  </div>

                  {/* Mock selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {[
                      { label: "Date", value: "Select date" },
                      { label: "Time", value: "7:00 PM" },
                      { label: "Party size", value: "2 guests" },
                    ].map((field) => (
                      <div key={field.label}>
                        <label className="block text-xs mb-2 tracking-wide" style={{ color: "var(--cream-muted)" }}>
                          {field.label}
                        </label>
                        <div
                          className="px-4 py-3 text-sm"
                          style={{
                            backgroundColor: "#242424",
                            border: "1px solid #3a3a3a",
                            color: "var(--cream)",
                          }}
                        >
                          {field.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href="https://www.opentable.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-200"
                    style={{
                      backgroundColor: "#da3743",
                      color: "#fff",
                      fontFamily: "var(--font-inter)",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#c02d38")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#da3743")}
                  >
                    Reserve on OpenTable
                    <ExternalLink size={14} />
                  </a>

                  <p className="text-xs text-center mt-4" style={{ color: "var(--cream-muted)" }}>
                    You&rsquo;ll be redirected to OpenTable to complete your booking.
                  </p>
                </div>

                {/* Additional contact */}
                <div
                  className="p-8 space-y-5"
                  style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
                >
                  <div className="flex items-start gap-4">
                    <Phone size={18} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm mb-1" style={{ color: "var(--cream)" }}>
                        Prefer to call? We&rsquo;re happy to take your reservation by phone.
                      </p>
                      <a href="tel:+18175550147" className="text-base font-medium transition-colors" style={{ color: "var(--gold)" }}>
                        (817) 555-0147
                      </a>
                    </div>
                  </div>
                  <div className="w-full h-px" style={{ backgroundColor: "var(--border)" }} />
                  <div className="flex items-start gap-4">
                    <Mail size={18} style={{ color: "var(--gold)" }} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm mb-1" style={{ color: "var(--cream)" }}>
                        For parties of 7 or more, please contact us directly.
                      </p>
                      <a href="mailto:reservations@iltorchio.com" className="text-sm transition-colors" style={{ color: "var(--gold)" }}>
                        reservations@iltorchio.com
                      </a>
                    </div>
                  </div>
                  <div className="w-full h-px" style={{ backgroundColor: "var(--border)" }} />
                  <p className="text-sm italic" style={{ color: "var(--cream-muted)" }}>
                    Same-day reservations after 3 PM — please call us directly.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <motion.aside
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Hours */}
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <Clock size={16} style={{ color: "var(--gold)" }} />
                  <p className="section-label">Hours</p>
                </div>
                <ul className="space-y-3">
                  {hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4 text-sm">
                      <span style={{ color: "var(--cream-muted)" }}>{h.day}</span>
                      <span style={{ color: h.hours === "Closed" ? "var(--cream-muted)" : "var(--cream)" }}>
                        {h.hours}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs mt-4 italic" style={{ color: "var(--cream-muted)" }}>
                  Bar opens 30 minutes before dinner service. Kitchen closes 45 minutes before close.
                </p>
              </div>

              <div className="w-full h-px" style={{ backgroundColor: "var(--border)" }} />

              {/* Address */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin size={16} style={{ color: "var(--gold)" }} />
                  <p className="section-label">Location</p>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--cream-muted)" }}>
                  600 Solana Blvd<br />
                  Westlake, TX 76262
                </p>
              </div>

              <div className="w-full h-px" style={{ backgroundColor: "var(--border)" }} />

              {/* Walk-ins */}
              <div
                className="p-5"
                style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <p className="text-sm leading-relaxed" style={{ color: "var(--cream-muted)" }}>
                  Walk-in guests are welcome Tuesday through Thursday. We always hold a number of tables for spontaneous evenings — though we recommend calling ahead on Thursdays.
                </p>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </>
  );
}
