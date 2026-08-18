# Heros

A cinematic, scroll-driven landing page built with Next.js. As you scroll, three separate image-sequence animations play back on canvas, one after another, like a HUD boot-up sequence — with HUD overlays, floating dialogue cards, and live telemetry readouts.

## Features

- **Three scroll-scrubbed frame animations** — each section renders its own sequence of JPEG frames to a `<canvas>`, stepped through based on scroll position
- **HUD-style UI** — corner frames, telemetry readouts, and a scan-line progress bar in every section
- **Floating dialogue cards** — quotes that fade in/out as you scroll through each section
- **Systems / stats section** between the animated sections
- **Smooth scrolling** via a dedicated scroll provider

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- React + TypeScript
- Tailwind CSS
- Geist font family

## Getting Started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Project Structure

```
src/
  app/                    # App Router entry (layout, page, global styles)
  components/
    sections/             # Hero, CinematicReveal, SystemsNominal, FinalProtocol, Footer
    ui/                   # Navbar, HudFrame, EyebrowBadge, AnimatedSection
    providers/            # SmoothScrollProvider
  lib/
    hero.ts               # Frame count, frame path helper, dialogue data for section 1
    cinematic.ts          # Frame count, frame path helper, beat data for section 2
    finale.ts             # Frame count, frame path helper, beat data for section 3
public/
  frames/                 # Frame sequence for section 1 (Hero)
  frames2/                # Frame sequence for section 2 (CinematicReveal)
  frames3/                # Frame sequence for section 3 (FinalProtocol / Legacy)
```

## Editing Content

- **Section 1 text & quotes** — [`src/components/sections/Hero.tsx`](src/components/sections/Hero.tsx), [`src/lib/hero.ts`](src/lib/hero.ts)
- **Section 2 text & quotes** — [`src/components/sections/CinematicReveal.tsx`](src/components/sections/CinematicReveal.tsx), [`src/lib/cinematic.ts`](src/lib/cinematic.ts)
- **Section 3 text & quotes** — [`src/components/sections/FinalProtocol.tsx`](src/components/sections/FinalProtocol.tsx), [`src/lib/finale.ts`](src/lib/finale.ts)
- **Animation frames** — replace files in `public/frames`, `public/frames2`, or `public/frames3` (named `frame_0001.jpg`, `frame_0002.jpg`, …), then update the matching `FRAME_COUNT` constant in the corresponding `src/lib/*.ts` file if the number of frames changes
- **Favicon** — [`src/app/favicon.ico`](src/app/favicon.ico)

## Deploy

The easiest way to deploy is [Vercel](https://vercel.com/new), the platform from the creators of Next.js. See the [Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying) for details.
