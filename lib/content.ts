/* All homepage copy and sample data, taken from the Zephra homepage source document.
   Sample figures are illustrative and labelled as such in the UI. */
import type { IconName } from "@/components/Icons";

export const LINKS = {
  demo: "/demo",
  signup: "https://zephraai.com/?signup=1",
  signin: "https://zephraai.com/?signup=1&tab=signin",
  howItWorks: "https://zephraai.com/how-it-works",
  industries: "https://zephraai.com/industries",
  pricing: "https://zephraai.com/pricing",
  product: "https://zephraai.com/product",
  security: "https://zephraai.com/security",
  about: "https://zephraai.com/about",
  email: "mailto:hello@zephraai.com",
} as const;

export const HEADLINE_PREFIX = "Zephra — the AI marketing platform that";
export const HEADLINE_PHRASES = [
  "drives better marketing ROI.",
  "runs your campaigns end to end.",
  "optimises for leads that convert.",
  "reduces wasted ad spend.",
  "understands your business.",
  "optimises your campaigns 24/7.",
];

/* Six capabilities; `stage` maps each one to its step in the product preview. */
export const CAPABILITIES: { n: string; title: string; text: string; icon: IconName; stage: number }[] = [
  { n: "01", title: "Strategy & audiences", text: "Know who to reach", icon: "target", stage: 0 },
  { n: "02", title: "Messaging & creative", text: "Make every ad relevant", icon: "spark", stage: 1 },
  { n: "03", title: "Campaigns & budgets", text: "Make investment count", icon: "coins", stage: 3 },
  { n: "04", title: "Landing pages", text: "Turn interest into action", icon: "layout", stage: 2 },
  { n: "05", title: "Tracking & analytics", text: "Measure what matters", icon: "chart", stage: 4 },
  { n: "06", title: "Optimisation", text: "Improve what works", icon: "loop", stage: 5 },
];

export type FeedEvent = { kind: "act" | "ask" | "investigate" | "wait"; tag: string; state: string; title: string; text: string; icon: IconName };
export const FEED: FeedEvent[] = [
  { kind: "act", tag: "Act", state: "Done", title: "Kept total spend within the ₹60k cap", text: "Authorised · evidence and permissions allow", icon: "bolt" },
  { kind: "ask", tag: "Ask", state: "Needs approval", title: "Shift a ₹6k test budget toward LinkedIn Ads", text: "Sample cost / opportunity: ₹5,000 on LinkedIn vs ₹10,000 on Google", icon: "ask" },
  { kind: "investigate", tag: "Investigate", state: "Checking", title: "Audience A: 120 enquiries, only 6 attended viewings", text: "Checking lead quality before recommending a change", icon: "search" },
  { kind: "wait", tag: "Wait", state: "Monitoring", title: "Landing page variant B: early data only", text: "Gathering more feedback before drawing conclusions", icon: "clock" },
];

export const HOW_STEPS: { label: string; title: string; text: string; caption: string; icon: IconName }[] = [
  { label: "Step 01 · Understand", title: "It learns your business", icon: "target",
    text: "Share your goals, customers and budget. Zephra plans audiences, channel mix and messaging before creating anything.",
    caption: "Zephra starts with your business context — goals, customers and budget." },
  { label: "Step 02 · Act", title: "It creates and launches", icon: "rocket",
    text: "Ads, creative and landing pages go live across Google, Meta and LinkedIn — within the boundaries you set.",
    caption: "Campaigns go live on Google, Meta and LinkedIn. Enquiries start to arrive." },
  { label: "Step 03 · Learn", title: "It learns from your sales", icon: "funnel",
    text: "Lead quality, CRM signals and sales feedback show which enquiries actually become business — not just which ones were cheap.",
    caption: "Sales feedback reveals which channels bring qualified leads and customers — not just volume." },
  { label: "Step 04 · Optimise", title: "It improves the next decision, 24/7", icon: "loop",
    text: "Budget and effort shift toward what produces customers — within your spend cap, with approval for significant changes.",
    caption: "Budget shifts toward what produces customers — within your spend cap, with approval for big changes." },
];

export type Stage = {
  label: string; title: string; desc: string; status: string;
  metrics: [string, string, string][]; viztitle: string; viztag: string;
  bars: [string, number][]; vals?: string[];
  decision: string; detail: string; rule: string; next: string;
};
export const STAGES: Stage[] = [
  { label: "Strategy", title: "Start with the business goal.", desc: "Generate relevant enquiries from operations and procurement teams.", status: "Planning",
    metrics: [["Monthly budget", "₹60k", "Defined limit"], ["Primary outcome", "RFQs", "Qualified enquiries"], ["Channels", "3", "Evaluate fit"]],
    viztitle: "Campaign plan", viztag: "Proposed", bars: [["Google Search", 72], ["LinkedIn", 46], ["Meta", 30]],
    decision: "Align the campaign to qualified demand.", detail: "Use the business context to choose audiences, channel mix and messaging before creating assets.",
    rule: "Budget limit stays unchanged.", next: "Review the plan before launch." },
  { label: "Creative", title: "Create for the right audience.", desc: "Messaging and creative built around the customer need.", status: "Drafts",
    metrics: [["Concepts", "3", "For review"], ["Audience", "Ops", "Decision makers"], ["Offer", "RFQ", "Consistent CTA"]],
    viztitle: "Creative concepts", viztag: "Draft", bars: [["Reduce downtime", 85], ["Improve reliability", 62], ["Request a quote", 48]],
    decision: "Keep the message aligned.", detail: "Generate concepts tied to buying requirements, not generic awareness claims.",
    rule: "Brand and offer stay consistent.", next: "Review assets before publishing." },
  { label: "Landing page", title: "Connect the ad to the page.", desc: "Create a relevant landing experience for the same offer.", status: "Review",
    metrics: [["Page variant", "B", "Draft"], ["Form fields", "4", "Proposed"], ["CTA", "RFQ", "Matches ad"]],
    viztitle: "Landing-page structure", viztag: "Draft", bars: [["Offer & proof", 85], ["Product fit", 65], ["Enquiry form", 48]],
    decision: "Remove unnecessary friction.", detail: "Match the campaign promise and ask for information useful to qualification.",
    rule: "Publishing needs approval in this example.", next: "Track qualified enquiries after launch." },
  { label: "Launch", title: "Launch with a defined objective.", desc: "Campaigns, assets and measurement aligned before launch.", status: "Review",
    metrics: [["Spend limit", "₹60k", "No increase"], ["Campaigns", "3", "Proposed"], ["Tracking", "Ready", "Verify setup"]],
    viztitle: "Proposed channel allocation", viztag: "Review", bars: [["Google Ads", 60], ["LinkedIn Ads", 27], ["Meta Ads", 13]], vals: ["60%", "27%", "13%"],
    decision: "Check readiness before launch.", detail: "Review settings, assets, landing pages and measurement. Launch only under configured permissions.",
    rule: "Total spend stays within the cap.", next: "Confirm launch and monitor delivery." },
  { label: "Tracking", title: "Measure what matters.", desc: "Connect campaign events with available qualification feedback.", status: "Monitoring",
    metrics: [["Enquiries", "80", "Sample"], ["Qualified", "22", "Sample"], ["Opportunities", "8", "Sample"]],
    viztitle: "Example acquisition funnel", viztag: "Sample counts", bars: [["Enquiries", 100], ["Qualified", 27.5], ["Opportunities", 10]], vals: ["80", "22", "8"],
    decision: "Look beyond the form fill.", detail: "Use customer fit and sales feedback to understand which acquisition signals are meaningful.",
    rule: "Check event delivery and data quality.", next: "Gather more feedback before drawing conclusions." },
  { label: "Optimise", title: "Improve the next decision.", desc: "Identify a potential shift based on cost and lead quality.", status: "Needs review",
    metrics: [["Spend cap", "₹60k", "Unchanged"], ["Test shift", "₹6k", "Proposed"], ["Review", "30d", "Example window"]],
    viztitle: "Sample qualified leads by channel", viztag: "Illustrative", bars: [["Google Ads", 80], ["LinkedIn Ads", 65], ["Meta Ads", 25]],
    decision: "Test a change, not an assumption.", detail: "Propose a limited budget adjustment where the evidence supports testing. Keep monitoring results.",
    rule: "Approval needed for this example.", next: "Review qualification and cost per opportunity." },
];

export type Scenario = {
  tab: string; tag: string; title: string; desc: string; action: string; cols: [string, string, string];
  rows: [string, string, string][]; key: { label: string; note: string; v: [number, number]; f: [string, string]; best: 0 | 1 };
  highlight: [number, number][];
};
export const SCENARIOS: Scenario[] = [
  { tab: "Lead quality", tag: "Real estate · sample scenario", title: "Cheap enquiries aren't always valuable.",
    desc: "One audience produces more enquiries, but another generates more attended viewings. Zephra checks lead quality before recommending a change.",
    action: "Next move: propose a capped budget shift and monitor attended viewings.",
    cols: ["Sample metric", "Audience A", "Audience B"],
    rows: [["Spend", "₹30,000", "₹30,000"], ["Enquiries", "120", "60"], ["Attended viewings", "6", "24"], ["Cost / viewing", "₹5,000", "₹1,250"]],
    key: { label: "Cost / viewing", note: "Lower is better", v: [5000, 1250], f: ["₹5,000", "₹1,250"], best: 1 }, highlight: [[2, 2], [3, 2]] },
  { tab: "Channel budget", tag: "B2B services · sample scenario", title: "The cheapest lead is not the best channel.",
    desc: "Google generates more enquiries, but LinkedIn has more qualified opportunities. A small sample calls for a controlled test, not a sweeping change.",
    action: "Next move: propose a limited reallocation, subject to approval and learning limits.",
    cols: ["Sample metric", "Google", "LinkedIn"],
    rows: [["Spend", "₹40,000", "₹40,000"], ["Enquiries", "80", "40"], ["Opportunities", "4", "8"], ["Cost / opportunity", "₹10,000", "₹5,000"]],
    key: { label: "Cost / opportunity", note: "Lower is better", v: [10000, 5000], f: ["₹10,000", "₹5,000"], best: 1 }, highlight: [[2, 2], [3, 2]] },
  { tab: "Landing pages", tag: "Professional services · sample scenario", title: "The landing page should keep the promise.",
    desc: "A specific consultation offer leads visitors to a generic page. Zephra can prepare a more relevant variant and track qualification after it is published.",
    action: "Next move: test an aligned page, with approval before publishing.",
    cols: ["Element", "Current", "Proposed"],
    rows: [["Offer", "Our services", "Consultation"], ["Form", "9 fields", "4 fields"], ["CTA", "Learn more", "Book a call"], ["Evaluation", "Form fills", "Qualified leads"]],
    key: { label: "Form fields", note: "Fewer is simpler", v: [9, 4], f: ["9", "4"], best: 1 }, highlight: [[1, 2], [3, 2]] },
];

export const CHALLENGES: { title: string; text: string; cta: string; href: string; note?: string; icon: IconName }[] = [
  { title: "Already running ads but not seeing results?", text: "Find wasted spend and what could improve before committing more budget.", cta: "Get a free ad account assessment", href: LINKS.signup, note: "10–15 min · Account connection required · No campaign changes", icon: "search" },
  { title: "No team or marketing expertise?", text: "Share your goals. Let AI help create, launch and manage your campaigns.", cta: "See how Zephra could work for you", href: LINKS.demo, icon: "spark" },
  { title: "Too many tools and people to manage?", text: "Coordinate creative, targeting, landing pages and campaign decisions in one place.", cta: "Explore the platform", href: "#platform", icon: "layers" },
  { title: "Getting leads, but not enough customers?", text: "Use sales feedback to focus acquisition on enquiries worth pursuing.", cta: "See sales-informed optimisation", href: "#intelligence", icon: "filter" },
];

export const DECISIONS: { tag: string; title: string; text: string; icon: IconName; color: string; soft: string }[] = [
  { tag: "01 / Authorised", title: "Act.", text: "Make supported changes when evidence and permissions allow.", icon: "bolt", color: "var(--accent-text)", soft: "var(--accent-soft)" },
  { tag: "02 / Approval", title: "Ask.", text: "Request approval for significant or sensitive changes.", icon: "ask", color: "var(--gold-text)", soft: "var(--gold-soft)" },
  { tag: "03 / Diagnosis", title: "Investigate.", text: "Check campaign, tracking and sales signals when the cause is unclear.", icon: "search", color: "var(--blue-text)", soft: "var(--blue-soft)" },
  { tag: "04 / Monitor", title: "Wait.", text: "Keep monitoring when there isn't enough evidence to act.", icon: "clock", color: "var(--muted)", soft: "var(--surface-3)" },
];

export const FAQS: [string, string][] = [
  ["Can I start without existing campaigns or marketing expertise?", "Yes. Start with your goals, customer context and budget. Zephra helps plan and build campaigns. You review and authorise supported actions."],
  ["Can I keep my existing agency or team?", "Yes. Zephra can work alongside your team or agency with permissions and approvals configured to suit your workflow."],
  ["Do I need a CRM?", "No CRM is needed for the assessment. For sales-informed optimisation, connect available CRM signals or share feedback from your team."],
  ["How is it different from Google or Meta’s AI?", "Zephra coordinates campaign elements across channels and uses available lead-quality and sales feedback alongside ad-platform signals."],
  ["Does it guarantee results?", "No. It optimises based on available evidence. Results depend on the offer, market, budget and sales process."],
  ["Can I explore it before connecting my accounts?", "Yes. A demo requires no ad-account access. A free assessment requires an account connection but does not change campaigns."],
];

/* Selected reported results (verify figures, baselines and permissions before publication). */
export const RESULTS = {
  eyebrow: "Real marketing results",
  title: "Better marketing. Measurable impact.",
  items: [
    { value: 60, prefix: "+", suffix: "%", lead: "", label: "Qualified high-value leads" },
    { value: 30, prefix: "", suffix: "%", lead: "Up to", label: "Lower cost per opportunity" },
    { value: 70, prefix: "", suffix: "%", lead: "", label: "Relevant leads generated" },
  ],
  note: "Selected reported campaign results. +60% measured over 30 days; 70% relevance among the first 100 leads within 25 days. Individual outcomes vary.",
};

/* Client names supplied by Zephra (replace text treatments with approved logos before publishing). */
export const CLIENTS = ["Klüber Lubrication", "OKS"];
export const PLATFORMS = ["Google Ads", "Meta Ads", "LinkedIn Ads"];

/* Testimonial. The quote wording is placeholder copy — have it approved by the person quoted before publishing. */
export const TESTIMONIAL = {
  name: "Koushik Raj",
  role: "Head of Marketing",
  company: "Eubrics AI",
  quote: "Zephra helped us focus on the enquiries that actually turn into business. We can see which campaigns bring qualified leads — and we stay in control of every significant change.",
  photo: "/images/people/koushik-raj.svg",
  highlights: ["Lead quality", "Sales-informed optimisation", "Approval controls"],
};

/* Executive audience section — every claim maps to the Zephra homepage source content. */
export const LEADERS = {
  eyebrow: "For CMOs, CFOs and growth leaders",
  title: "Built for the leaders who own growth.",
  lead: "Whether you own the pipeline or sign off the budget, Zephra shows what marketing spend turns into — and keeps every significant change within the boundaries you set.",
  roles: [
    { id: "cmo", role: "CMO · Head of Marketing", title: "Marketing that answers to the pipeline.", icon: "target" as IconName,
      metric: { lead: "", prefix: "+", value: 60, suffix: "%" }, metricLabel: "qualified high-value leads",
      points: ["Campaigns judged on lead quality and sales outcomes, not clicks", "Strategy, creative, landing pages and optimisation in one place", "Works alongside your team or agency"] },
    { id: "cfo", role: "CFO · Finance leader", title: "Every rupee accountable.", icon: "coins" as IconName,
      metric: { lead: "Up to", prefix: "", value: 30, suffix: "%" }, metricLabel: "lower cost per opportunity",
      points: ["Spending limits and change boundaries you set", "Approval rules for significant or sensitive changes", "Fixed monthly subscription · Ad spend is separate"] },
    { id: "ceo", role: "Founder · Business head", title: "Growth without building a marketing team.", icon: "rocket" as IconName,
      metric: { lead: "", prefix: "", value: 70, suffix: "%" }, metricLabel: "relevant leads generated",
      points: ["Start with your goals, customer context and budget", "Working for your business 24/7 — you stay in control", "A demo requires no ad-account access"] },
  ],
  note: "Figures are selected reported campaign results. Individual outcomes vary.",
};

/* Co-founder experience (supplied by Zephra). */
export const EXPERIENCE = {
  eyebrow: "Leadership experience",
  title: "Brands our co-founder has led marketing for",
  brands: ["Bosch", "Klüber Lubrication", "Centena Group", "ScreenCheck"],
  stat: { prefix: "$", value: 300, suffix: "M+" },
  statText: "in opportunity pipeline generated across prior marketing roles.",
};

export const DEMO = {
  title: "Book a demo",
  lead: "See how Zephra could work for your business.",
  assurance: "30-minute demo · No ad-account access required to book",
  points: [
    "A demo requires no ad-account access.",
    "Start with your goals, customer context and budget.",
    "Zephra can work alongside your team or agency with permissions and approvals configured to suit your workflow.",
    "No CRM is needed to get started — connect available CRM signals or share feedback from your team later.",
  ],
};

/* ── Navigation (metadata.io-style groups; every item points at real content) ── */
export type NavItem = { label: string; text: string; href: string; icon: IconName; stage?: number; how?: number; sc?: number };
export type NavGroup = {
  id: string; label: string;
  columns: { title: string; items: NavItem[] }[];
  feature: { tag: string; title: string; text: string; href: string; cta: string };
};

export const NAV: NavGroup[] = [
  {
    id: "platform", label: "Platform",
    columns: [
      { title: "Capabilities", items: CAPABILITIES.map((c) => ({ label: c.title, text: c.text, href: "/#product-demo", icon: c.icon, stage: c.stage })) },
      { title: "Intelligence", items: [
        { label: "Connected by intelligence", text: "Understand · Decide · Act · Learn", href: "/#platform", icon: "layers" },
        { label: "Sales-informed optimisation", text: "Lead quality · CRM signals · Sales outcomes", href: "/#intelligence", icon: "funnel" },
        { label: "Autonomy with accountability", text: "Act, ask, investigate or wait", href: "/#control", icon: "bolt" },
        { label: "Trust and security", text: "Spending limits, approvals and permissions", href: LINKS.security, icon: "shield" },
      ] },
    ],
    feature: { tag: "Interactive concept · sample data", title: "See Zephra in action", text: "Strategy → execution → learning, in one example workflow.", href: "/#product-demo", cta: "Open the product preview" },
  },
  {
    id: "workflows", label: "Workflows",
    columns: [
      { title: "How Zephra works", items: HOW_STEPS.map((s, j) => ({ label: s.title, text: s.label.replace(/^Step \d+ · /, ""), href: "/#how", icon: s.icon, how: j })) },
      { title: "Start from your situation", items: CHALLENGES.map((c) => ({ label: c.title, text: c.cta, href: c.href.startsWith("#") ? `/${c.href}` : c.href, icon: c.icon })) },
    ],
    feature: { tag: "Free · 10–15 min", title: "Ad account assessment", text: "Find wasted spend and what could improve before committing more budget. No campaign changes.", href: LINKS.signup, cta: "Get a free assessment" },
  },
  {
    id: "customers", label: "Customers",
    columns: [
      { title: "Results", items: [
        { label: "+60% qualified high-value leads", text: "Measured over 30 days", href: "/#results", icon: "chart" },
        { label: "Up to 30% lower cost per opportunity", text: "Selected reported result", href: "/#results", icon: "coins" },
        { label: "70% relevant leads", text: "First 100 leads · within 25 days", href: "/#results", icon: "target" },
        { label: "$300M+ opportunity pipeline", text: "Co-founder's prior marketing roles", href: "/#experience", icon: "layers" },
      ] },
      { title: "Clients & scenarios", items: [
        { label: "Built for CMOs & CFOs", text: "What growth leaders get from Zephra", href: "/#leaders", icon: "shield" },
        { label: "Koushik Raj · Eubrics AI", text: "Customer testimonial", href: "/#proof", icon: "ask" },
        ...SCENARIOS.map((s, j) => ({ label: s.tag.replace(" · sample scenario", ""), text: s.title, href: "/#intelligence", icon: "search" as IconName, sc: j })),
      ] },
    ],
    feature: { tag: "Our clients", title: "Klüber Lubrication · OKS", text: "Better marketing. Measurable impact.", href: "/#results", cta: "See the results" },
  },
  {
    id: "resources", label: "Resources",
    columns: [
      { title: "Learn", items: [
        { label: "How Zephra works", text: "From strategy to learning", href: LINKS.howItWorks, icon: "loop" },
        { label: "Product capabilities", text: "Everything Zephra coordinates", href: LINKS.product, icon: "layout" },
        { label: "Industry use cases", text: "Enquiries, quotes, consultations, appointments", href: LINKS.industries, icon: "target" },
      ] },
      { title: "Get started", items: [
        { label: "Is Zephra right for you?", text: "Answers to common questions", href: "/#faq", icon: "ask" },
        { label: "Pricing", text: "Fixed monthly subscription · Ad spend is separate", href: LINKS.pricing, icon: "coins" },
        { label: "Free ad account assessment", text: "10–15 min · No campaign changes", href: LINKS.signup, icon: "search" },
      ] },
    ],
    feature: { tag: "30-minute demo", title: "Book a demo", text: "See how Zephra could work for your business. No ad-account access required to book.", href: LINKS.demo, cta: "Book a demo" },
  },
  {
    id: "company", label: "Company",
    columns: [
      { title: "Zephra", items: [
        { label: "About Zephra", text: "A Growthsynth product", href: LINKS.about, icon: "spark" },
        { label: "Security", text: "Your marketing. Your rules. Your accounts.", href: LINKS.security, icon: "shield" },
        { label: "Contact", text: "hello@zephraai.com", href: LINKS.email, icon: "arrow-ur" },
      ] },
    ],
    feature: { tag: "Make growth work better", title: "AI marketing for businesses that want better results with less effort.", text: "Working for your business 24/7. You stay in control.", href: LINKS.demo, cta: "Talk to us" },
  },
];
