"use client";

import Link from "next/link";
import { InstagramIcon, FacebookIcon } from "@/components/SocialIcons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/reservations", label: "Reservations" },
  { href: "/private-dining", label: "Private Dining" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const hours = [
  { day: "Monday", hours: "Closed" },
  { day: "Tuesday – Thursday", hours: "5:00 – 10:00 PM" },
  { day: "Friday – Saturday", hours: "5:00 – 11:00 PM" },
  { day: "Sunday", hours: "5:00 – 9:00 PM" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0d0d0d", borderTop: "1px solid var(--gold)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Col 1 — Brand */}
          <div>
            <p
              className="text-3xl italic mb-2"
              style={{ fontFamily: "var(--font-playfair)", color: "var(--gold)" }}
            >
              Il Torchio
            </p>
            <p className="text-sm italic mb-4" style={{ color: "var(--cream-muted)" }}>
              Handmade. Sourced. Italian.
            </p>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--cream-muted)" }}>
              Handmade pasta. Locally sourced ingredients. Italian soul.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/iltorchiowestlake"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Il Torchio on Instagram"
                className="transition-colors p-3 -m-3"
                style={{ color: "var(--cream-muted)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream-muted)")}
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Il Torchio on Facebook"
                className="transition-colors p-3 -m-3"
                style={{ color: "var(--cream-muted)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream-muted)")}
              >
                <FacebookIcon size={20} />
              </a>
            </div>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-6"
              style={{ color: "var(--gold)", fontFamily: "var(--font-inter)" }}
            >
              Navigate
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 text-sm transition-colors"
                    style={{ color: "var(--cream-muted)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream-muted)")}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact & Hours */}
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-6"
              style={{ color: "var(--gold)", fontFamily: "var(--font-inter)" }}
            >
              Visit Us
            </p>
            <div className="space-y-3 mb-6">
              <p className="text-sm" style={{ color: "var(--cream-muted)" }}>
                600 Solana Blvd<br />
                Westlake, TX 76262
              </p>
              <p className="text-sm" style={{ color: "var(--cream-muted)" }}>
                <a href="tel:+18175550147" className="hover:text-cream transition-colors">
                  (817) 555-0147
                </a>
              </p>
              <p className="text-sm" style={{ color: "var(--cream-muted)" }}>
                <a href="mailto:inquiries@iltorchio.com" className="hover:text-cream transition-colors">
                  inquiries@iltorchio.com
                </a>
              </p>
            </div>
            <ul className="space-y-2">
              {hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 text-xs" style={{ color: "var(--cream-muted)" }}>
                  <span>{h.day}</span>
                  <span style={{ color: h.hours === "Closed" ? "var(--cream-muted)" : "var(--cream)" }}>
                    {h.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs" style={{ color: "var(--cream-muted)" }}>
            © 2025 Il Torchio. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "var(--cream-muted)" }}>
            Westlake, Texas
          </p>
        </div>
      </div>
    </footer>
  );
}
