"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { use } from "react";
import Reveal from "@/components/Reveal";
import SectionTag from "@/components/SectionTag";
import { properties } from "@/lib/properties";

export default function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const property = properties.find((p) => p.slug === slug);

  if (!property) return notFound();

  const otherProperties = properties.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
        >
          <Image
            src={property.image}
            alt={property.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-deep-charcoal/30 to-transparent" />
        </motion.div>

        <div className="relative z-10 px-6 md:px-20 pb-14 md:pb-20 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <div className="font-jost text-[0.6rem] tracking-[0.4em] uppercase text-aged-gold mb-4">
              {property.location}
            </div>
            <h1 className="font-cormorant text-[clamp(2.5rem,6vw,4.5rem)] font-light leading-[1.05] text-warm-white mb-4">
              {property.name}
            </h1>
            <p className="font-baskerville text-[1rem] leading-[1.8] text-gold-pale max-w-lg">
              {property.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="max-w-5xl mx-auto px-6 md:px-20 py-24 md:py-36">
        <div className="grid md:grid-cols-[2fr_1fr] gap-16 items-start">
          <Reveal>
            <SectionTag>The Property</SectionTag>
            <h2 className="font-cormorant text-[clamp(1.8rem,3vw,2.6rem)] font-light text-warm-white mb-8 leading-[1.2]">
              {property.description}
            </h2>
            <p className="font-baskerville text-[0.92rem] leading-[1.85] text-stone mb-8">
              {property.longDescription}
            </p>
            <Link
              href="/book"
              className="inline-block font-jost text-[0.72rem] tracking-[0.3em] uppercase bg-aged-gold text-charcoal px-10 py-4 hover:bg-gold-light transition-all hover:-translate-y-0.5"
            >
              Check Availability
            </Link>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-6 md:pt-16">
              <div>
                <div className="font-jost text-[0.6rem] tracking-[0.3em] uppercase text-aged-gold mb-3">
                  From
                </div>
                <div className="font-cormorant text-3xl text-warm-white">
                  £{property.priceFrom}
                  <span className="text-lg text-stone ml-1">/night</span>
                </div>
              </div>
              <div className="h-px bg-aged-gold/10" />
              <div>
                <div className="font-jost text-[0.6rem] tracking-[0.3em] uppercase text-aged-gold mb-4">
                  Features
                </div>
                <div className="space-y-2.5">
                  {property.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-3 font-jost text-[0.82rem] text-stone"
                    >
                      <span className="w-1 h-1 bg-aged-gold/50 rotate-45" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="grid grid-cols-3 gap-0.5">
        {property.gallery.map((img, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={img}
                alt={`${property.name} gallery ${i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </Reveal>
        ))}
      </section>

      {/* Other properties */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 py-24 md:py-36">
        <Reveal className="text-center mb-14">
          <SectionTag center>Explore More</SectionTag>
          <h2 className="font-cormorant text-[clamp(1.8rem,3vw,2.6rem)] font-light text-warm-white">
            Other properties in <em className="italic text-gold-light">the collection</em>
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-0.5">
          {otherProperties.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link
                href={`/properties/${p.slug}`}
                className="group block relative aspect-[3/4] overflow-hidden"
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-[1.06] transition-transform duration-[1s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/80 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-8">
                  <div className="font-jost text-[0.55rem] tracking-[0.35em] uppercase text-aged-gold mb-2">
                    {p.location}
                  </div>
                  <h3 className="font-cormorant text-xl text-warm-white">
                    {p.name}
                  </h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
