import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import IntegrationsSection from "@/components/IntegrationsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import { ExperienceSection, ResultsSection, TestimonialSection } from "@/components/CustomerProof";
import LeadersSection from "@/components/LeadersSection";
import ProductDashboard from "@/components/ProductDashboard";
import IntelligenceArchitecture from "@/components/IntelligenceArchitecture";
import ScenarioExplorer from "@/components/ScenarioExplorer";
import ProblemSolution from "@/components/ProblemSolution";
import AutonomySection from "@/components/AutonomySection";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { MobileCta, PageEffects } from "@/components/PageEffects";
import { FAQS } from "@/lib/content";
import { SITE } from "@/lib/site";

/* Structured data. Everything described here is visible on the page (required for valid structured data). */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      alternateName: SITE.shortName,
      url: `${SITE.url}/`,
      logo: `${SITE.url}/icon.svg`,
      email: SITE.email,
      parentOrganization: { "@type": "Organization", name: SITE.parent },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE.url}/#software`,
      name: SITE.name,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "AI performance marketing platform",
      operatingSystem: "Web",
      url: `${SITE.url}/`,
      description: SITE.description,
      featureList: [
        "AI campaign management across Google Ads, Meta Ads and LinkedIn Ads",
        "Lead quality optimisation using CRM signals and sales feedback",
        "Strategy, audiences, messaging and creative",
        "Campaigns, budgets and landing pages",
        "Tracking, analytics and continuous optimisation",
        "Spending limits, approval rules and account permissions",
      ],
      audience: { "@type": "BusinessAudience", audienceType: "CMOs, CFOs, heads of marketing and founders of B2B businesses" },
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <IntegrationsSection />
        <HowItWorksSection />
        <ResultsSection />
        <LeadersSection />
        <ProductDashboard />
        <IntelligenceArchitecture />
        <ScenarioExplorer />
        <ProblemSolution />
        <AutonomySection />
        <TestimonialSection />
        <ExperienceSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCta />
      <PageEffects />
    </>
  );
}
