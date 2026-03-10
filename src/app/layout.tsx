import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "The Aldworth Collection — Boutique Luxury Hotels",
  description:
    "Seven boutique luxury hotels across the English countryside, Scottish Highlands, and Central London. Understated elegance, deeply felt.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-deep-charcoal text-cream font-jost noise">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
