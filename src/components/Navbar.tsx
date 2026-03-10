"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { label: "Properties", href: "/properties" },
  { label: "Experience", href: "/#experience" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-[100] flex items-center justify-between px-6 md:px-12 transition-all duration-500 ${
          scrolled
            ? "py-4 bg-deep-charcoal/92 backdrop-blur-xl"
            : "py-6 md:py-7"
        }`}
      >
        <Link
          href="/"
          className="font-cormorant text-[1rem] md:text-[1.1rem] tracking-[0.4em] uppercase text-cream"
        >
          The Aldworth{" "}
          <span className="text-aged-gold">Collection</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="font-jost text-[0.72rem] tracking-[0.2em] uppercase text-gold-pale hover:text-aged-gold transition-colors relative group"
            >
              {l.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-aged-gold group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <Link
            href="/book"
            className="font-jost text-[0.65rem] tracking-[0.25em] uppercase bg-aged-gold text-charcoal px-5 md:px-7 py-2.5 hover:bg-gold-light transition-all hover:-translate-y-px"
          >
            Reserve a Stay
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 w-6"
            aria-label="Menu"
          >
            <span
              className={`w-full h-px bg-cream transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
              }`}
            />
            <span
              className={`w-full h-px bg-cream transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[99] bg-deep-charcoal/98 backdrop-blur-xl flex items-center justify-center md:hidden">
          <div className="flex flex-col items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="font-cormorant text-2xl text-gold-pale hover:text-aged-gold transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
