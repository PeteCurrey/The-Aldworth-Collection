# The Aldworth Collection — Website

The full boutique luxury hotel website for The Aldworth Collection, built by Avorria as a case study deliverable.

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

*In production this would also include Sanity CMS, GSAP, Cloudinary, and Mews PMS integration as specified in the brief.*

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, philosophy, properties grid, experience, journal, CTA |
| `/properties` | Properties listing page |
| `/properties/[slug]` | Individual property detail page (6 properties) |
| `/journal` | The Aldworth Journal — editorial content hub |
| `/book` | Direct booking page with form |

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx           # Root layout (Navbar + Footer)
│   ├── page.tsx             # Homepage
│   ├── properties/
│   │   ├── page.tsx         # Properties listing
│   │   └── [slug]/
│   │       └── page.tsx     # Property detail
│   ├── journal/
│   │   └── page.tsx         # Journal listing
│   └── book/
│       └── page.tsx         # Booking page
├── components/
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── PropertyCard.tsx
│   ├── Reveal.tsx
│   └── SectionTag.tsx
└── lib/
    ├── journal.ts           # Article data
    └── properties.ts        # Property data
```

## Design Direction

Warm, atmospheric, cinematic. Deep earth tones — charcoal, forest green, aged gold — paired with full-bleed photography and generous whitespace. Typography is serif-led (Cormorant Garamond) and editorial in feel.
