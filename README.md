<div align="center">

<img src="docs/images/logo.svg" alt="Zephra AI logo" width="72" height="72" />

# Zephra AI — Homepage

**Marketing that connects every click to business growth.**

The marketing website for **Zephra AI**, an AI performance marketing platform that creates, runs and optimises
campaigns across Google, Meta and LinkedIn — and learns from lead quality and sales outcomes, not just clicks.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-no_framework-1572B6?logo=css3&logoColor=white)
![Themes](https://img.shields.io/badge/themes-dark_%2B_light-00c4a1)

[Live site](https://zephraai.com) · [Book a demo](https://zephraai.com/demo) · [Features](#-features) · [Getting started](#-getting-started) · [Backend API](#-backend-api)

<img src="docs/images/hero-dark.png" alt="Zephra homepage hero in dark theme" width="100%" />

</div>

---

## 📑 Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [The workflow animation](#-the-workflow-animation)
- [Tech stack](#-tech-stack)
- [Getting started](#-getting-started)
- [Configuration](#-configuration)
- [Project structure](#-project-structure)
- [Backend API](#-backend-api)
- [SEO](#-seo)
- [Performance & accessibility](#-performance--accessibility)
- [Editing content](#-editing-content)
- [Deployment](#-deployment)
- [Before publishing](#-before-publishing)

---

## 🔭 Overview

The site explains Zephra's business in one scroll:

1. **What it is** — an AI performance marketing platform (hero + live decision feed).
2. **How it works** — an animated, scroll-driven explainer: *Understand → Act → Learn → Optimise*.
3. **Who it's for** — CMOs, CFOs and founders, each with the outcome and control they care about.
4. **Proof** — selected customer results, clients, a testimonial and the co-founder's marketing experience.
5. **The product** — an interactive six-stage workflow dashboard and scenario explorer.
6. **Control** — how Zephra decides to *act, ask, investigate or wait* within your rules.
7. **Next step** — FAQ, pricing summary and a working **Book a demo** flow.

All copy and sample data come from the Zephra homepage source document. Sample figures are clearly labelled as illustrative in the UI.

---

## ✨ Features

| Area | What you get |
|---|---|
| **Design** | Premium dark **and** light themes (system-aware, saved per visitor, circular theme-switch transition), Inter typography, glass navigation, bento layouts |
| **Navigation** | metadata.io-style mega menus — **Platform · Workflows · Customers · Resources · Company** — with deep links into the page; mobile accordion drawer |
| **Animation** | Scroll-driven workflow explainer, live decision feed, rotating benefits, animated dashboard & charts, sliding tab indicators, SVG path draw-in, count-up results, mask-reveal headings, capability ticker, pointer tilt & spotlight |
| **Pages** | `/` homepage · `/demo` Book-a-demo page |
| **Backend** | Content API, demo-request API with validation, spam trap, rate limiting, storage and a token-protected admin list |
| **SEO** | One H1, semantic sections, canonical URLs, Open Graph/Twitter cards, generated social image, robots.txt, sitemap.xml, JSON-LD |
| **Quality** | Responsive from 320 px to wide desktop, keyboard accessible, `prefers-reduced-motion` support, animations pause off-screen and in hidden tabs |

---

## 🖼 Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/images/hero-light.png" alt="Hero in light theme" /><br/><sub><b>Light theme</b> — hero with live decision feed</sub></td>
    <td width="50%"><img src="docs/images/navbar-platform.png" alt="Platform mega menu" /><br/><sub><b>Mega menu</b> — Platform capabilities & intelligence</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/how-it-works.png" alt="Scroll-driven How Zephra works explainer" /><br/><sub><b>How Zephra works</b> — scroll-driven animated explainer</sub></td>
    <td><img src="docs/images/results.png" alt="Results section" /><br/><sub><b>Results</b> — count-up metrics with comparisons</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/images/leaders.png" alt="Built for CMOs, CFOs and growth leaders" /><br/><sub><b>Built for growth leaders</b> — what CMOs, CFOs and founders each get</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/product-demo.png" alt="Interactive product dashboard" /><br/><sub><b>Product preview</b> — six-stage workflow dashboard</sub></td>
    <td><img src="docs/images/platform.png" alt="Connected intelligence architecture" /><br/><sub><b>Architecture</b> — capabilities connected through Zephra AI</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/scenarios.png" alt="Scenario explorer" /><br/><sub><b>Beyond the click</b> — sample optimisation scenarios</sub></td>
    <td><img src="docs/images/autonomy.png" alt="Autonomy with accountability" /><br/><sub><b>Autonomy</b> — Act · Ask · Investigate · Wait</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/testimonial.png" alt="Customer testimonial" /><br/><sub><b>Testimonial</b> — Koushik Raj, Head of Marketing, Eubrics AI</sub></td>
    <td><img src="docs/images/experience.png" alt="Co-founder experience" /><br/><sub><b>Leadership experience</b> — brands led · $300M+ pipeline</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/demo-page.png" alt="Book a demo page" /><br/><sub><b>/demo</b> — Book-a-demo page with working form</sub></td>
    <td><img src="docs/images/social-card.png" alt="Generated social sharing image" /><br/><sub><b>Social card</b> — generated Open Graph image</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/images/mobile-hero.png" alt="Mobile hero" width="240" />
  &nbsp;&nbsp;
  <img src="docs/images/mobile-menu.png" alt="Mobile menu" width="240" />
  <br/><sub><b>Mobile</b> — hero and accordion menu</sub>
</p>

---

## 🎬 The workflow animation

The **How Zephra works** section tells the whole business story in four steps:

```
 Google Ads ─┐                       ┌─► Leads
 Meta Ads ───┼──►   ZEPHRA AI   ─────┼─► Qualified leads
 LinkedIn ───┘       ▲     ▲         └─► Customers
                     │     └───── sales feedback ◄─┘
          Goals · Customers · Budget
```

| Step | On screen | Message |
|---|---|---|
| **01 · Understand** | Business context flows into Zephra | It learns your business first |
| **02 · Act** | Leads (dots) flow from each channel into the funnel | Campaigns go live |
| **03 · Learn** | Dots turn teal (qualified) / gold (customers); sales feedback flows back | It learns what actually converts |
| **04 · Optimise** | Budget shifts Google 60%→50%, LinkedIn 27%→37% · "Within spend cap" | Money moves to what works, within your limits |

- **Desktop:** scroll-driven — the diagram stays pinned while you scroll through the steps.
- **Mobile:** autoplays with tap and pause controls.
- Labelled *Illustrative animation*; it runs only while visible.

---

## 🧰 Tech stack

- **[Next.js 16](https://nextjs.org)** (App Router, static pre-rendering, route handlers)
- **React 19** — server components by default, client components only where interaction needs them
- **TypeScript** (strict)
- **Plain CSS** — design tokens for both themes in `app/globals.css`; no CSS framework
- **Animation** — CSS, SVG and `requestAnimationFrame`; no animation library
- **Icons** — one inline SVG sprite (zero icon requests)
- **Font** — Inter via `next/font` (self-hosted at build time)

---

## 🚀 Getting started

**Requirements:** Node.js 20+ and npm.

```bash
git clone https://github.com/Koushik-Biswas/Zephra.Ai.git
cd Zephra.Ai
npm install
npm run dev          # http://localhost:3000
```

Production build:

```bash
npm run build
npm start            # http://localhost:3000
```

| Script | Purpose |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript check |

> 💡 Preview a theme without saving it: `/?theme=light` or `/?theme=dark`.

---

## ⚙️ Configuration

Copy `.env.example` to `.env.local`:

```bash
ZEPHRA_ADMIN_TOKEN=change-me-to-a-long-random-string   # required to read demo requests
ZEPHRA_DATA_DIR=./data                                 # where demo requests are stored
```

The canonical domain and SEO copy live in [`lib/site.ts`](lib/site.ts).

---

## 🗂 Project structure

```
Zephra.Ai/
├── app/
│   ├── layout.tsx              # Metadata, fonts, no-flash theme script, ThemeProvider
│   ├── page.tsx                # Homepage sections + JSON-LD
│   ├── demo/page.tsx           # Book-a-demo page
│   ├── api/
│   │   ├── content/route.ts    # GET  /api/content
│   │   └── demo-requests/route.ts  # POST/GET /api/demo-requests
│   ├── globals.css             # All styles (themes, components, motion, responsive)
│   ├── opengraph-image.tsx     # Generated social image
│   ├── robots.ts · sitemap.ts · icon.svg
├── components/
│   ├── Navbar.tsx              # Mega menus + mobile drawer
│   ├── ThemeProvider.tsx · ThemeControls.tsx
│   ├── HeroSection.tsx · HeroTagline.tsx · HeroWorkflow.tsx
│   ├── IntegrationsSection.tsx # Clients, platforms, ticker
│   ├── HowItWorksSection.tsx   # Animated workflow explainer
│   ├── CustomerProof.tsx       # Results + testimonial
│   ├── ProductDashboard.tsx · WorkflowStages.tsx
│   ├── IntelligenceArchitecture.tsx · ScenarioExplorer.tsx
│   ├── ProblemSolution.tsx · AutonomySection.tsx
│   ├── FAQSection.tsx · FinalCTA.tsx · Footer.tsx
│   ├── DemoForm.tsx · PageEffects.tsx · Icons.tsx
├── lib/
│   ├── content.ts              # All copy, sample data and navigation
│   ├── site.ts                 # Domain + SEO settings
│   ├── demo-requests.ts        # Validation, storage, rate limiting
│   └── client.ts · style.ts    # Client hooks and helpers
├── docs/images/                # README screenshots
└── reference/                  # Earlier single-file HTML versions
```

---

## 🔌 Backend API

### `GET /api/content`
Returns all page copy and sample data as JSON. Add `?section=<name>` for one section.

```bash
curl http://localhost:3000/api/content?section=faqs
```

Sections: `site, links, navigation, hero, decisionFeed, howItWorks, capabilities, workflowStages, results, clients, platforms, testimonial, scenarios, challenges, decisions, faqs, demo`.

### `POST /api/demo-requests`
Accepts JSON (used by the form) or a plain form post (works without JavaScript; redirects back to `/demo?sent=1`).

```bash
curl -X POST http://localhost:3000/api/demo-requests \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.com","company":"Example Ltd","channels":["LinkedIn Ads"]}'
```

| Field | Required | Rules |
|---|---|---|
| `name` | ✅ | 2–80 characters |
| `email` | ✅ | Valid email |
| `company` | ✅ | 2–120 characters |
| `website`, `role` | — | Optional |
| `channels` | — | Google Ads · Meta Ads · LinkedIn Ads · Not running ads yet |
| `situation` | — | One of the four "Where can Zephra help you?" options |
| `message` | — | Up to 1,000 characters |

Responses: `201` saved · `422` field errors · `429` rate limited · `413` too large.
Protection: honeypot field, 30 attempts / 5 saved requests per 10 minutes per client, 16 KB body limit.

### `GET /api/demo-requests`
Lists saved requests (newest first). Requires the admin token:

```bash
curl -H "Authorization: Bearer $ZEPHRA_ADMIN_TOKEN" http://localhost:3000/api/demo-requests
```

---

## 🔍 SEO

- Title: *Zephra AI | AI Performance Marketing Platform for Better Growth*
- Canonical domain **`https://zephraai.com`** (note: `zephra.ai` is not Zephra's domain — do not use it)
- One H1, H2 per section, H3 per feature; semantic landmarks and labelled navigation
- Open Graph & Twitter cards with a generated 1200×630 image
- `robots.txt`, `sitemap.xml` (`/` and `/demo`)
- JSON-LD: `Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`, `BreadcrumbList`
- Fully pre-rendered HTML — every word is crawlable

---

## ⚡ Performance & accessibility

- Pages are statically pre-rendered; no external runtime requests
- Animations use transforms and opacity, pause when off-screen or when the tab is hidden
- `prefers-reduced-motion` → still page, everything still usable
- Keyboard support for menus, tabs (arrow keys), FAQ and forms; visible focus states
- Theme applied before first paint (no flash)

---

## ✏️ Editing content

All text, numbers and menu items are in **[`lib/content.ts`](lib/content.ts)** — edit there and the page, mega menus and `/api/content` update together. SEO title, description and domain are in **[`lib/site.ts`](lib/site.ts)**.

---

## ☁️ Deployment

Works on any Node.js host (`npm run build && npm start`) or Vercel.

> ⚠️ Demo requests are saved to a JSON Lines file in `ZEPHRA_DATA_DIR`. Serverless hosts don't keep files between restarts — use a persistent disk, or replace [`lib/demo-requests.ts`](lib/demo-requests.ts) with a database or CRM.

---

## ✅ Before publishing

- [ ] Verify the results figures, baselines and permissions
- [ ] Replace client-name text with approved logos
- [ ] Get the testimonial quote wording approved by Koushik Raj (Eubrics AI) and swap the illustrated portrait for a real photo if desired — see `TESTIMONIAL` in `lib/content.ts`
- [ ] Set a strong `ZEPHRA_ADMIN_TOKEN` and persistent storage
- [ ] Confirm the demo thank-you message matches your follow-up process

---

<div align="center">
<img src="docs/images/logo.svg" alt="" width="28" height="28" /><br/>
<sub>© 2026 Zephra · A Growthsynth product · <a href="mailto:hello@zephraai.com">hello@zephraai.com</a></sub>
</div>
