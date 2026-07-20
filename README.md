# Bloom Therapy — Practice Site

A warm, storybook-styled marketing site for a therapy practice. Built with
**Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**
primitives, scaffolded on the
[OhhWells starter](https://github.com/ohhwells/ohhwells-starter) folder
structure. All design tokens (colour + typography) come directly from the
Lpalo style reference (`DESIGN.md`).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

> Requires Node 18.18+ (built on Node 24 LTS).

## Stack & conventions

- **Design tokens** — Lpalo reference → CSS variables in
  `src/styles/globals.css` → mapped into the Tailwind theme
  (`tailwind.config.ts`). Single source of truth, also documented as data in
  `src/content/brand.ts`.
- **Fonts** — `Alfa Slab One` (display) + `Manrope` (UI/body) via
  `next/font` in `src/lib/fonts.ts`.
- **Content** — every page's copy lives in `src/content/*.ts`, typed by
  `src/types/content.ts`. Edit content without touching components.
- **No photography** — imagery is hand-drawn line-art SVG (`src/components/ui/illustrations.tsx`)
  scattered over the peach canvas, per the storybook aesthetic. No shadows,
  no gradients, flat saturated accent colours only.

## Structure

```
src/
  app/                 # routes: /, /about, /services, /pricing, /contact, /faqs
  components/
    ui/                # shadcn/ui-style primitives + line-art illustrations
    layout/            # Navbar, MobileMenu, Footer, Container, SectionDivider
    sections/          # Hero, Statement, ServiceCards, Testimonial, ContactForm, CtaBand
  content/             # per-page content + brand tokens
  lib/                 # fonts, seo, utils (cn), constants
  styles/              # globals.css (design tokens)
  types/               # content type definitions
```

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero, what-to-expect, services, testimonial, FAQ teaser, booking form |
| `/about` | About — story, philosophy, values, ethos, the team |
| `/services` | Approach — services expanded, how sessions work |
| `/pricing` | Rates & Insurance — session tiers, free-consult highlight, billing FAQ |
| `/contact` | Contact — form + office details |
| `/faqs` | FAQs — grouped accordions |
