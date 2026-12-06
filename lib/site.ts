/* Single source of truth for SEO-relevant site facts.
   Canonical domain: https://zephraai.com — the live site declares this canonical, and the
   operational links (demo, sign-in, pricing) and contact email all use it.
   Note: zephra.ai is NOT Zephra's domain (it redirects to a domain-marketplace listing), so it must not be used. */

export const SITE = {
  url: "https://zephraai.com",
  name: "Zephra AI",
  shortName: "Zephra",
  parent: "Growthsynth",
  email: "hello@zephraai.com",
  locale: "en_IN",
  title: "Zephra AI | AI Performance Marketing Platform for Better Growth",
  description:
    "Connect advertising campaigns with lead quality and sales outcomes. Zephra AI helps B2B businesses plan, manage and optimise performance marketing across Google, Meta and LinkedIn.",
} as const;
