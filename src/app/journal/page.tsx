"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionTag from "@/components/SectionTag";
import { articles } from "@/lib/journal";

export default function JournalPage() {
  return (
    <main className="pt-32 md:pt-40">
      <section className="max-w-5xl mx-auto px-6 md:px-20 mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SectionTag>The Aldworth Journal</SectionTag>
          <h1 className="font-cormorant text-[clamp(2.5rem,5vw,4.2rem)] font-light leading-[1.1] text-warm-white mb-6">
            Stories from <em className="italic text-gold-light">our world</em>
          </h1>
          <p className="font-baskerville text-[0.95rem] leading-[1.85] text-stone max-w-lg">
            Local guides, behind-the-scenes features, and seasonal inspiration
            from across the collection.
          </p>
        </motion.div>
      </section>

      {/* Featured article */}
      <Reveal className="mb-16 md:mb-24">
        <Link href={`/journal/${articles[0].slug}`} className="group block relative aspect-[21/9] overflow-hidden">
          <Image
            src={articles[0].image}
            alt={articles[0].title}
            fill
            className="object-cover group-hover:scale-[1.04] transition-transform duration-[1s]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/90 via-deep-charcoal/20 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-8 md:p-16">
            <div className="flex items-center gap-4 mb-3">
              <span className="font-jost text-[0.58rem] tracking-[0.3em] uppercase text-aged-gold">
                {articles[0].category}
              </span>
              <span className="w-px h-3 bg-aged-gold/30" />
              <span className="font-jost text-[0.58rem] tracking-[0.2em] uppercase text-stone">
                {articles[0].date}
              </span>
            </div>
            <h2 className="font-cormorant text-[clamp(1.6rem,3vw,2.8rem)] font-light text-warm-white leading-[1.2] max-w-xl group-hover:text-gold-light transition-colors">
              {articles[0].title}
            </h2>
          </div>
        </Link>
      </Reveal>

      {/* Article grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 pb-28 md:pb-40">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          {articles.slice(1).map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.08}>
              <Link href={`/journal/${a.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden mb-6">
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    className="object-cover group-hover:scale-[1.06] transition-transform duration-700"
                  />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-jost text-[0.55rem] tracking-[0.3em] uppercase text-aged-gold">
                    {a.category}
                  </span>
                  <span className="w-px h-2.5 bg-aged-gold/30" />
                  <span className="font-jost text-[0.55rem] tracking-[0.2em] uppercase text-stone">
                    {a.readTime}
                  </span>
                </div>
                <h3 className="font-cormorant text-[1.3rem] text-warm-white leading-[1.3] mb-3 group-hover:text-gold-light transition-colors">
                  {a.title}
                </h3>
                <p className="font-baskerville text-[0.8rem] leading-[1.7] text-stone line-clamp-2">
                  {a.excerpt}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
