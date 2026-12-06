/* Content API: the homepage copy and sample data (from the Zephra homepage source document) as JSON.
   GET /api/content            → everything
   GET /api/content?section=x  → one section (e.g. ?section=faqs) */
import * as C from "@/lib/content";
import { SITE } from "@/lib/site";

const CONTENT = {
  site: SITE,
  links: C.LINKS,
  navigation: C.NAV,
  hero: { prefix: C.HEADLINE_PREFIX, phrases: C.HEADLINE_PHRASES },
  decisionFeed: C.FEED,
  howItWorks: C.HOW_STEPS,
  capabilities: C.CAPABILITIES,
  workflowStages: C.STAGES,
  results: C.RESULTS,
  clients: C.CLIENTS,
  platforms: C.PLATFORMS,
  testimonial: C.TESTIMONIAL,
  experience: C.EXPERIENCE,
  leaders: C.LEADERS,
  scenarios: C.SCENARIOS,
  challenges: C.CHALLENGES,
  decisions: C.DECISIONS,
  faqs: C.FAQS.map(([question, answer]) => ({ question, answer })),
  demo: C.DEMO,
};

type Section = keyof typeof CONTENT;

export async function GET(request: Request) {
  const section = new URL(request.url).searchParams.get("section");
  if (!section) return Response.json(CONTENT);
  if (!(section in CONTENT)) {
    return Response.json({ error: `Unknown section. Use one of: ${Object.keys(CONTENT).join(", ")}` }, { status: 404 });
  }
  return Response.json({ [section]: CONTENT[section as Section] });
}
