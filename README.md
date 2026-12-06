# Zephra — homepage (Next.js App Router + React + TypeScript + CSS)

```bash
npm install
npm run dev                  # http://localhost:3000 (development)
npm run build && npm start   # production — measure speed here
```

## Structure
- `app/layout.tsx` — SEO metadata (title, description, canonical, Open Graph, Twitter, robots), Inter via next/font, no-flash theme script, `ThemeProvider`.
- `app/page.tsx` — section order + JSON-LD (Organization, WebSite, SoftwareApplication, FAQPage).
- `app/robots.ts`, `app/sitemap.ts`, `app/opengraph-image.tsx`, `app/icon.svg` — crawl + share assets.
- `app/globals.css` — all styles: dark/light tokens, components, responsive, motion, reduced-motion.
- `lib/site.ts` — canonical domain and SEO copy (one place). `lib/content.ts` — all page copy and sample data.
- `components/` — Navbar, ThemeProvider, HeroSection (+ HeroTagline, HeroWorkflow), IntegrationsSection,
  HowItWorksSection, CustomerProof (Results, Testimonial), ProductDashboard (+ WorkflowStages),
  IntelligenceArchitecture, ScenarioExplorer, ProblemSolution, AutonomySection, FAQSection, FinalCTA, Footer, PageEffects.
  Server components by default; `"use client"` only where interaction needs it.

## Backend
- `GET /api/content` — all page copy and sample data (from the Zephra homepage source document) as JSON; `?section=faqs` for one section.
- `/demo` — Book-a-demo page. Its form posts to `POST /api/demo-requests` (JSON, or a plain form POST without JavaScript):
  validation, honeypot spam trap, rate limits (30 attempts / 5 saved per 10 min per client), stored as JSON Lines in `ZEPHRA_DATA_DIR`.
- `GET /api/demo-requests` with `Authorization: Bearer $ZEPHRA_ADMIN_TOKEN` lists submissions. Copy `.env.example` to `.env.local`.
- Production: file storage needs a persistent disk — on serverless hosts swap `lib/demo-requests.ts` for a database or CRM.
- `lib/content.ts` also holds the navbar groups (Platform · Workflows · Customers · Resources · Company).

## Notes
- Canonical domain is `https://zephraai.com` (zephra.ai is a parked domain owned by someone else — do not use it).
- Motion is CSS + SVG + requestAnimationFrame (no animation library): continuous animations pause off screen and
  when the tab is hidden; everything respects `prefers-reduced-motion`.
- Preview a theme without saving: `/?theme=light` or `/?theme=dark`.
- Before publishing: verify the results figures, replace client-name text with approved logos, add the approved
  Klüber Lubrication testimonial (placeholders are marked in the code).
