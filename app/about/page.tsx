"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { Wheat, MapPin, BookOpen } from "lucide-react";


export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-end justify-start overflow-hidden" style={{ height: "60vh", minHeight: "400px" }}>
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
          alt="Il Torchio restaurant dining room"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(17,17,17,0.9) 30%, rgba(0,0,0,0.4) 100%)" }} />
        <div className="relative z-10 px-6 lg:px-16 pb-16 max-w-4xl">
          <p className="section-label mb-4">About Il Torchio</p>
          <h1
            className="text-5xl md:text-6xl lg:text-7xl italic"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          >
            A Story Worth Tasting
          </h1>
        </div>
      </section>

      {/* The Name */}
      <section className="py-20 lg:py-28 px-6" style={{ backgroundColor: "var(--surface)" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-3xl mx-auto"
        >
          <div className="w-16 h-px mb-8" style={{ backgroundColor: "var(--gold)" }} />
          <h2
            className="text-3xl md:text-4xl mb-6"
            style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
          >
            Il Torchio
          </h2>
          <div className="space-y-5 text-base leading-relaxed" style={{ color: "var(--cream-muted)" }}>
            <p>
              In Italian, <em>il torchio</em> means &ldquo;the wine press&rdquo; — the ancient wooden torchio that stood in the courtyard of the Ferretti family&rsquo;s farmhouse outside Modena for over a century. It pressed the grapes from their small vineyard every autumn, and the family gathered around it to celebrate another harvest.
            </p>
            <p>
              For Marco Ferretti, it became the symbol of everything this restaurant stands for: patience, tradition, and the understanding that the best things take time.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Marco's Story */}
      <section className="py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="relative w-full aspect-[4/3] max-h-[420px] overflow-hidden lg:aspect-[3/4] lg:max-h-none"
            >
              <Image
                src="/images/marco.png"
                alt="Chef Marco Ferretti, Owner and Executive Chef of Il Torchio"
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
              className="lg:pt-4"
            >
              <p className="section-label mb-4">The Chef</p>
              <h2
                className="text-3xl md:text-4xl mb-8"
                style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
              >
                Marco Ferretti
              </h2>
              <div className="space-y-5 text-base leading-relaxed" style={{ color: "var(--cream-muted)" }}>
                <p>
                  Marco Ferretti was born in 1976 in Modena, in Italy&rsquo;s Emilia-Romagna — the region that gave the world Parmigiano Reggiano, prosciutto di Parma, aged balsamic vinegar, and the art of fresh pasta. His grandparents ran a small trattoria in the countryside, and Marco grew up rolling tortellini beside his grandmother at dawn and learning to choose wines with his grandfather, a small-scale producer who believed that a good bottle was an act of hospitality.
                </p>
                <p>
                  After formal training at the Institut Paul Bocuse in Lyon and years working in Modena — including a formative period in the kitchen of one of Italy&rsquo;s most celebrated restaurants — Marco opened his own restaurant in 2003. He named it after his family&rsquo;s wine press. Within two years, it was earning the kind of quiet recognition that matters most to a chef: full tables, returning guests, and the knowledge that people were driving from other cities to eat there.
                </p>
                <p>
                  In 2012, Marco married a woman from Fort Worth he&rsquo;d met during her semester abroad. They moved to Dallas-Fort Worth in 2015, and Marco spent several years consulting, traveling, and quietly searching for the right location. Westlake — unhurried, refined, and genuinely committed to quality of life — felt right. Il Torchio opened in 2019, and the family gathered around it, just like they always had.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Cards */}
      <section className="py-20 lg:py-28 px-6" style={{ backgroundColor: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="section-label mb-3">How We Work</p>
            <h2
              className="text-3xl md:text-4xl"
              style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
            >
              Our Kitchen Philosophy
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Wheat size={32} />,
                title: "Made from Scratch",
                body: "Every pasta rolled by hand. Every sauce started from nothing. Every cannoli shell fried to order. We don't use shortcuts.",
              },
              {
                icon: <MapPin size={32} />,
                title: "Sourced with Intention",
                body: "Beef from 44 Farms in Cameron, TX. Heritage pork from Yonder Way Farm in Brenham. Produce from local Texas farmers and DFW markets. Our 00 flour comes from Mulino Marino in Piemonte.",
              },
              {
                icon: <BookOpen size={32} />,
                title: "Rooted in Tradition",
                body: "Our recipes don't change because they don't need to. We adapt to the season and to what our farmers bring us. The foundation is always the same.",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="p-8 border"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-alt)" }}
              >
                <div className="mb-5" style={{ color: "var(--gold)" }}>
                  {card.icon}
                </div>
                <h3
                  className="text-xl mb-4"
                  style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
                >
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--cream-muted)" }}>
                  {card.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Space */}
      <section className="py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="section-label mb-4">The Room</p>
              <h2
                className="text-3xl md:text-4xl mb-6"
                style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
              >
                The Space
              </h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: "var(--cream-muted)" }}>
                <p>
                  Il Torchio was designed with the same instinct that guides the kitchen: nothing unnecessary, everything considered. Warm lighting. Handmade ceramics from Deruta. A 40-seat main dining room that feels intimate regardless of how full it is.
                </p>
                <p>
                  A 12-seat bar runs along the south wall with a full view of the wood-fired station — the best seat for watching the kitchen move. In the back, a private dining room for up to 20 guests hosts the evenings that need a room of their own.
                </p>
                <p>
                  It&rsquo;s a place that feels like you&rsquo;re somewhere else entirely.
                </p>
              </div>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative w-full aspect-[4/3] max-h-[420px] overflow-hidden lg:max-h-none"
            >
              <Image
                src="/images/restaurant-backdrop.webp"
                alt="Il Torchio restaurant dining room interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
