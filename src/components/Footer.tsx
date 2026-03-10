import Link from "next/link";
import { properties } from "@/lib/properties";

export default function Footer() {
  return (
    <footer className="border-t border-aged-gold/10 px-6 md:px-12 pt-16 pb-8" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 md:gap-16 mb-14">
          <div>
            <div className="font-cormorant text-lg tracking-[0.3em] uppercase text-cream mb-5">
              The Aldworth Collection
            </div>
            <p className="font-baskerville text-[0.82rem] leading-[1.8] text-stone max-w-xs">
              Seven boutique luxury hotels across the British Isles. Understated
              elegance, deeply felt.
            </p>
          </div>

          <div>
            <h4 className="font-jost text-[0.62rem] tracking-[0.3em] uppercase text-aged-gold mb-6">
              Properties
            </h4>
            <div className="space-y-3">
              {properties.map((p) => (
                <Link
                  key={p.slug}
                  href={`/properties/${p.slug}`}
                  className="block font-jost text-[0.82rem] font-light text-stone hover:text-gold-pale transition-colors"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-jost text-[0.62rem] tracking-[0.3em] uppercase text-aged-gold mb-6">
              Explore
            </h4>
            {["Virtual Tours", "The Journal", "Gift Vouchers", "Corporate Retreats", "Careers"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  className="block font-jost text-[0.82rem] font-light text-stone hover:text-gold-pale transition-colors mb-3"
                >
                  {item}
                </Link>
              )
            )}
          </div>

          <div>
            <h4 className="font-jost text-[0.62rem] tracking-[0.3em] uppercase text-aged-gold mb-6">
              Contact
            </h4>
            <div className="space-y-3">
              <Link
                href="mailto:reservations@aldworthcollection.com"
                className="block font-jost text-[0.82rem] font-light text-stone hover:text-gold-pale transition-colors break-all"
              >
                reservations@aldworthcollection.com
              </Link>
              <Link
                href="tel:+442079460123"
                className="block font-jost text-[0.82rem] font-light text-stone hover:text-gold-pale transition-colors"
              >
                +44 (0)20 7946 0123
              </Link>
              <Link
                href="#"
                className="block font-jost text-[0.82rem] font-light text-stone hover:text-gold-pale transition-colors"
              >
                Press Enquiries
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-aged-gold/7">
          <span className="font-jost text-[0.68rem] text-muted tracking-wider">
            &copy; {new Date().getFullYear()} The Aldworth Collection. All rights
            reserved.
          </span>
          <span className="font-jost text-[0.62rem] text-muted tracking-[0.15em] uppercase">
            Site by{" "}
            <Link
              href="https://www.avorria.co"
              target="_blank"
              className="text-aged-gold hover:text-gold-light transition-colors"
            >
              Avorria
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
