"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionTag from "@/components/SectionTag";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/properties";
import { articles } from "@/lib/journal";

const experiences = [
  {
    num: "01",
    title: "Immersive Virtual Tours",
    text: "Step inside before you arrive. Explore every suite, garden path, and hidden reading nook at your own pace.",
  },
  {
    num: "02",
    title: "Seasonal Storytelling",
    text: "Our imagery shifts with the seasons — autumn fog over the Cotswolds, summer light on Highland lochs — because each visit is unique.",
  },
  {
    num: "03",
    title: "Effortless Direct Booking",
    text: "Dynamic pricing, transparent availability, and a seamless reservation flow. Book with confidence, directly with us.",
  },
  {
    num: "04",
    title: "The Aldworth Journal",
    text: "Local guides, behind-the-scenes stories, and editorial features that extend the experience far beyond your stay.",
  },
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      {/* ═══════ HERO ═══════ */}
      <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85"
            alt="The Aldworth Collection"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-deep-charcoal/30 to-deep-charcoal/10" />
        </motion.div>

        <div className="relative z-10 px-6 md:px-20 pb-16 md:pb-24 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex items-center gap-4 mb-7"
          >
            <span className="w-10 h-px bg-aged-gold" />
            <span className="font-jost text-[0.68rem] tracking-[0.45em] uppercase text-aged-gold">
              Seven Properties — One Philosophy
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 1 }}
            className="font-cormorant text-[clamp(3rem,7vw,5.5rem)] font-light leading-[1.05] text-warm-white mb-8"
          >
            Where every stay
            <br />
            becomes a <em className="italic text-gold-light">story</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.8 }}
            className="font-baskerville text-[clamp(0.88rem,1.4vw,1.05rem)] leading-[1.8] text-gold-pale max-w-lg"
          >
            Boutique luxury hotels across the English countryside, Scottish
            Highlands, and Central London — each one a world unto itself.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 right-8 md:right-20 hidden md:flex flex-col items-center gap-3"
        >
          <span className="font-jost text-[0.55rem] tracking-[0.3em] uppercase text-stone [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="w-px h-12 bg-gradient-to-b from-aged-gold to-transparent animate-scroll-pulse" />
        </motion.div>
      </section>

      {/* ═══════ PHILOSOPHY ═══════ */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 py-28 md:py-40">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <Reveal className="relative">
            <div className="relative overflow-hidden aspect-[3/4]">
              <Image
                src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80"
                alt="Aldworth Suite"
                fill
                className="object-cover hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-44 h-44 border border-aged-gold/25" />
          </Reveal>

          <Reveal delay={0.15} className="md:pl-8">
            <SectionTag>Our Philosophy</SectionTag>
            <h2 className="font-cormorant text-[clamp(2rem,3.5vw,3.2rem)] font-light leading-[1.15] text-warm-white mb-8">
              Understated elegance,
              <br />
              <em className="italic text-gold-light">deeply felt</em>
            </h2>
            <p className="font-baskerville text-[0.92rem] leading-[1.85] text-stone mb-6">
              Founded by siblings Charlotte and Edward Aldworth, each property
              reflects the character and history of its location — from
              stone-walled manors in the Cotswolds to a Georgian townhouse
              overlooking Hyde Park.
            </p>
            <p className="font-baskerville text-[0.92rem] leading-[1.85] text-stone mb-10">
              We believe luxury isn&apos;t about excess. It&apos;s about the
              weight of the linen, the crackle of the fireplace, the view from
              the terrace at golden hour. Every detail is considered, nothing is
              contrived.
            </p>
            <Link
              href="/properties"
              className="inline-flex items-center gap-3 font-jost text-[0.72rem] tracking-[0.25em] uppercase text-aged-gold hover:gap-5 transition-all group"
            >
              Discover our properties
              <svg
                width="20"
                height="12"
                viewBox="0 0 20 12"
                fill="none"
                className="group-hover:translate-x-1 transition-transform"
              >
                <path
                  d="M14 1l5 5m0 0l-5 5m5-5H0"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ═══════ DIVIDER ═══════ */}
      <div className="flex items-center gap-5 px-6 md:px-20">
        <div className="flex-1 h-px gold-divider" />
        <div className="w-2 h-2 border border-aged-gold rotate-45 opacity-50" />
        <div className="flex-1 h-px gold-divider" />
      </div>

      {/* ═══════ PROPERTIES ═══════ */}
      <section className="py-24 md:py-36" id="properties">
        <Reveal className="text-center px-6 md:px-20 mb-16 md:mb-20">
          <SectionTag center>Our Properties</SectionTag>
          <h2 className="font-cormorant text-[clamp(2rem,3.5vw,3.2rem)] font-light text-warm-white max-w-xl mx-auto mb-5">
            Seven destinations,
            <br />
            <em className="italic text-gold-light">infinite moments</em>
          </h2>
          <p className="font-baskerville text-[0.92rem] leading-[1.85] text-stone max-w-md mx-auto">
            From the misty Highlands to the heart of Mayfair, each property is a
            distinct world designed to enchant.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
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
      </section>

      {/* ═══════ EXPERIENCE ═══════ */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 py-24 md:py-36" id="experience">
        <Reveal>
          <SectionTag>The Experience</SectionTag>
          <h2 className="font-cormorant text-[clamp(2rem,3.5vw,3.2rem)] font-light text-warm-white">
            Crafted for those who
            <br />
            <em className="italic text-gold-light">seek rather than search</em>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-10 md:gap-14 mt-16 md:mt-20">
          {experiences.map((exp, i) => (
            <Reveal key={exp.num} delay={i * 0.08}>
              <div className="group p-10 md:p-12 border border-aged-gold/10 bg-charcoal/40 hover:border-aged-gold/25 hover:bg-charcoal/70 transition-all relative overflow-hidden">
                <div className="absolute top-0 left-0 w-14 h-px bg-aged-gold group-hover:w-full transition-all duration-500" />
                <div className="font-cormorant text-[2.8rem] font-light text-aged-gold/12 mb-5">
                  {exp.num}
                </div>
                <h3 className="font-cormorant text-[1.5rem] text-warm-white mb-4">
                  {exp.title}
                </h3>
                <p className="font-baskerville text-[0.82rem] leading-[1.8] text-stone">
                  {exp.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══════ FULL-WIDTH IMAGE ═══════ */}
      <Reveal>
        <div className="relative w-full aspect-[21/9] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&q=80"
            alt="Aldworth Property Interior"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-deep-charcoal/15" />
        </div>
      </Reveal>

      {/* ═══════ TESTIMONIAL ═══════ */}
      <section className="py-28 md:py-40 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(184,151,106,0.06),transparent_60%)]" />
        <Reveal className="relative z-10 max-w-3xl mx-auto px-6 md:px-20 text-center">
          <span className="font-cormorant text-7xl text-aged-gold/25 leading-none block mb-8">
            &ldquo;
          </span>
          <p className="font-cormorant text-[clamp(1.3rem,2.5vw,2rem)] font-light italic leading-[1.6] text-gold-pale mb-10">
            We don&apos;t simply offer rooms. We offer the feeling of arriving
            somewhere that was waiting for you — where the fire is already lit, the
            curtains already drawn, and the evening is entirely yours.
          </p>
          <div className="font-jost text-[0.72rem] tracking-[0.3em] uppercase text-aged-gold mb-1">
            Charlotte Aldworth
          </div>
          <div className="font-baskerville text-sm italic text-stone">
            Co-Founder &amp; Creative Director
          </div>
        </Reveal>
      </section>

      {/* ═══════ JOURNAL ═══════ */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 py-24 md:py-36" id="journal">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-16 gap-6">
          <div>
            <SectionTag>The Aldworth Journal</SectionTag>
            <h2 className="font-cormorant text-[clamp(2rem,3.5vw,3.2rem)] font-light text-warm-white">
              Stories from <em className="italic text-gold-light">our world</em>
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-3 font-jost text-[0.72rem] tracking-[0.25em] uppercase text-aged-gold hover:gap-5 transition-all shrink-0"
          >
            View all articles
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
              <path d="M14 1l5 5m0 0l-5 5m5-5H0" stroke="currentColor" strokeWidth="1" />
            </svg>
          </Link>
        </Reveal>

        <div className="grid md:grid-cols-[1.2fr_1fr_1fr] gap-6 md:gap-8">
          {articles.slice(0, 3).map((a, i) => (
            <Reveal
              key={a.slug}
              delay={i * 0.08}
              className={`group cursor-pointer ${i === 0 ? "md:row-span-2" : ""}`}
            >
              <Link href={`/journal/${a.slug}`} className="block">
                <div className={`relative overflow-hidden ${i === 0 ? "aspect-auto h-full min-h-[400px]" : "aspect-[4/3]"}`}>
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    className="object-cover group-hover:scale-[1.05] transition-transform duration-700"
                  />
                  {i === 0 && (
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/90 via-transparent to-transparent" />
                  )}
                  {i === 0 && (
                    <div className="absolute bottom-0 inset-x-0 p-8 md:p-10">
                      <div className="font-jost text-[0.58rem] tracking-[0.3em] uppercase text-aged-gold mb-2.5">
                        {a.date}
                      </div>
                      <h3 className="font-cormorant text-[1.3rem] text-warm-white leading-[1.35] group-hover:text-gold-light transition-colors">
                        {a.title}
                      </h3>
                    </div>
                  )}
                </div>
                {i > 0 && (
                  <div className="pt-6">
                    <div className="font-jost text-[0.58rem] tracking-[0.3em] uppercase text-aged-gold mb-2.5">
                      {a.date}
                    </div>
                    <h3 className="font-cormorant text-[1.2rem] text-warm-white leading-[1.35] group-hover:text-gold-light transition-colors">
                      {a.title}
                    </h3>
                  </div>
                )}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="relative py-32 md:py-44 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80"
            alt="Reserve your stay"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal via-forest/60 to-deep-charcoal" />
        </div>
        <Reveal className="relative z-10 text-center px-6 md:px-20">
          <SectionTag center>Begin Your Stay</SectionTag>
          <h2 className="font-cormorant text-[clamp(2rem,4vw,3.5rem)] font-light text-warm-white mb-6">
            Feel the crackle of the fireplace
            <br />
            <em className="italic text-gold-light">before you arrive</em>
          </h2>
          <p className="font-baskerville text-[0.92rem] leading-[1.8] text-stone max-w-md mx-auto mb-10">
            Explore our properties, check seasonal availability, and reserve
            your escape — directly with us.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/book"
              className="inline-block font-jost text-[0.72rem] tracking-[0.3em] uppercase bg-aged-gold text-charcoal px-12 py-4 hover:bg-gold-light transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(184,151,106,0.2)]"
            >
              Book Direct
            </Link>
            <Link
              href="/properties"
              className="inline-block font-jost text-[0.72rem] tracking-[0.3em] uppercase text-aged-gold border border-aged-gold px-12 py-[15px] hover:bg-aged-gold/10 transition-all hover:-translate-y-0.5"
            >
              Explore Properties
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
