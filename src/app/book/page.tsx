"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionTag from "@/components/SectionTag";
import { properties } from "@/lib/properties";

export default function BookPage() {
  const [selectedProperty, setSelectedProperty] = useState("");

  return (
    <main className="pt-32 md:pt-40">
      <section className="max-w-5xl mx-auto px-6 md:px-20 mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SectionTag>Reserve a Stay</SectionTag>
          <h1 className="font-cormorant text-[clamp(2.5rem,5vw,4.2rem)] font-light leading-[1.1] text-warm-white mb-6">
            Your escape <em className="italic text-gold-light">awaits</em>
          </h1>
          <p className="font-baskerville text-[0.95rem] leading-[1.85] text-stone max-w-lg">
            Book directly with us and enjoy complimentary upgrades (subject to
            availability), a welcome amenity, and our best rate guarantee.
          </p>
        </motion.div>
      </section>

      {/* Booking Form */}
      <section className="max-w-4xl mx-auto px-6 md:px-20 pb-28 md:pb-40">
        <Reveal>
          <div className="border border-aged-gold/15 p-8 md:p-14 bg-charcoal/30">
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              {/* Property Select */}
              <div>
                <label className="block font-jost text-[0.6rem] tracking-[0.3em] uppercase text-aged-gold mb-3">
                  Property
                </label>
                <select
                  value={selectedProperty}
                  onChange={(e) => setSelectedProperty(e.target.value)}
                  className="w-full bg-deep-charcoal border border-aged-gold/20 text-cream font-jost text-sm px-4 py-3 focus:outline-none focus:border-aged-gold/50 appearance-none cursor-pointer"
                >
                  <option value="">Select a property</option>
                  {properties.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name} — {p.location}
                    </option>
                  ))}
                </select>
              </div>

              {/* Guests */}
              <div>
                <label className="block font-jost text-[0.6rem] tracking-[0.3em] uppercase text-aged-gold mb-3">
                  Guests
                </label>
                <select className="w-full bg-deep-charcoal border border-aged-gold/20 text-cream font-jost text-sm px-4 py-3 focus:outline-none focus:border-aged-gold/50 appearance-none cursor-pointer">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
              </div>

              {/* Check-in */}
              <div>
                <label className="block font-jost text-[0.6rem] tracking-[0.3em] uppercase text-aged-gold mb-3">
                  Check-in
                </label>
                <input
                  type="date"
                  className="w-full bg-deep-charcoal border border-aged-gold/20 text-cream font-jost text-sm px-4 py-3 focus:outline-none focus:border-aged-gold/50"
                />
              </div>

              {/* Check-out */}
              <div>
                <label className="block font-jost text-[0.6rem] tracking-[0.3em] uppercase text-aged-gold mb-3">
                  Check-out
                </label>
                <input
                  type="date"
                  className="w-full bg-deep-charcoal border border-aged-gold/20 text-cream font-jost text-sm px-4 py-3 focus:outline-none focus:border-aged-gold/50"
                />
              </div>
            </div>

            {/* Special requests */}
            <div className="mb-10">
              <label className="block font-jost text-[0.6rem] tracking-[0.3em] uppercase text-aged-gold mb-3">
                Special Requests
              </label>
              <textarea
                rows={4}
                placeholder="Anniversary, dietary requirements, accessibility needs..."
                className="w-full bg-deep-charcoal border border-aged-gold/20 text-cream font-jost text-sm px-4 py-3 focus:outline-none focus:border-aged-gold/50 placeholder:text-muted resize-none"
              />
            </div>

            <button className="w-full font-jost text-[0.72rem] tracking-[0.3em] uppercase bg-aged-gold text-charcoal py-4 hover:bg-gold-light transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(184,151,106,0.2)]">
              Check Availability
            </button>

            <p className="font-baskerville text-[0.75rem] text-stone text-center mt-6 italic">
              In a production environment this would connect to the Mews PMS
              booking engine for real-time availability and pricing.
            </p>
          </div>
        </Reveal>

        {/* Benefits */}
        <Reveal className="mt-16 md:mt-20">
          <h3 className="font-cormorant text-2xl text-warm-white text-center mb-10">
            Why book <em className="italic text-gold-light">direct</em>?
          </h3>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: "Best Rate Guarantee",
                text: "Our direct rates match or beat any third-party site.",
              },
              {
                title: "Complimentary Upgrades",
                text: "Room upgrades subject to availability at check-in.",
              },
              {
                title: "Welcome Amenity",
                text: "A curated welcome gift in your room on arrival.",
              },
            ].map((b, i) => (
              <div key={i} className="text-center">
                <div className="w-10 h-10 border border-aged-gold/20 rotate-45 mx-auto mb-5 flex items-center justify-center">
                  <span className="font-cormorant text-lg text-aged-gold -rotate-45">
                    {i + 1}
                  </span>
                </div>
                <h4 className="font-cormorant text-lg text-warm-white mb-2">
                  {b.title}
                </h4>
                <p className="font-baskerville text-[0.8rem] leading-[1.7] text-stone">
                  {b.text}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  );
}
