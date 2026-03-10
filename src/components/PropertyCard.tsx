"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface PropertyCardProps {
  slug: string;
  name: string;
  location: string;
  description: string;
  image: string;
  index: number;
}

export default function PropertyCard({
  slug,
  name,
  location,
  description,
  image,
  index,
}: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/properties/${slug}`} className="group block relative aspect-[3/4] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/85 via-transparent to-transparent group-hover:from-deep-charcoal/90 transition-all duration-500" />

        <div className="absolute bottom-0 inset-x-0 p-8 md:p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <div className="font-jost text-[0.58rem] tracking-[0.35em] uppercase text-aged-gold mb-2.5">
            {location}
          </div>
          <h3 className="font-cormorant text-[clamp(1.4rem,2.2vw,2rem)] font-light text-warm-white mb-3">
            {name}
          </h3>
          <p className="font-baskerville text-[0.78rem] leading-[1.7] text-gold-pale opacity-0 max-h-0 overflow-hidden group-hover:opacity-80 group-hover:max-h-24 transition-all duration-500">
            {description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
