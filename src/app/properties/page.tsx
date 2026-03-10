"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionTag from "@/components/SectionTag";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/properties";

export default function PropertiesPage() {
  return (
    <main className="pt-32 md:pt-40">
      {/* Header */}
      <section className="max-w-5xl mx-auto px-6 md:px-20 mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SectionTag>Our Properties</SectionTag>
          <h1 className="font-cormorant text-[clamp(2.5rem,5vw,4.2rem)] font-light leading-[1.1] text-warm-white mb-6">
            Seven destinations,
            <br />
            <em className="italic text-gold-light">infinite moments</em>
          </h1>
          <p className="font-baskerville text-[0.95rem] leading-[1.85] text-stone max-w-lg">
            Each property in the collection is a distinct world — shaped by its
            landscape, steeped in its history, and designed to offer something
            beyond the standard five-star experience.
          </p>
        </motion.div>
      </section>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0.5 mb-24 md:mb-36">
        {properties.map((p, i) => (
          <PropertyCard
            key={p.slug}
            slug={p.slug}
            name={p.name}
            location={p.location}
            description={p.description}
            image={p.image}
            index={i}
          />
        ))}
      </div>

      {/* CTA */}
      <Reveal className="max-w-3xl mx-auto px-6 md:px-20 text-center pb-28 md:pb-40">
        <h2 className="font-cormorant text-[clamp(1.8rem,3vw,2.6rem)] font-light text-warm-white mb-6">
          Not sure which property is <em className="italic text-gold-light">right for you</em>?
        </h2>
        <p className="font-baskerville text-[0.9rem] leading-[1.8] text-stone max-w-md mx-auto mb-8">
          Our reservations team can guide you to the perfect Aldworth experience
          based on the occasion, the season, and your preferences.
        </p>
        <a
          href="tel:+442079460123"
          className="inline-block font-jost text-[0.72rem] tracking-[0.3em] uppercase bg-aged-gold text-charcoal px-10 py-4 hover:bg-gold-light transition-all hover:-translate-y-0.5"
        >
          Speak to Reservations
        </a>
      </Reveal>
    </main>
  );
}
