import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoForm from "@/components/DemoForm";
import { Icon } from "@/components/Icons";
import { PageEffects } from "@/components/PageEffects";
import { DEMO, PLATFORMS } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a demo | Zephra AI",
  description: "Book a 30-minute Zephra AI demo. See how AI performance marketing connects your Google, Meta and LinkedIn campaigns to lead quality and sales outcomes. No ad-account access required.",
  alternates: { canonical: "/demo" },
  openGraph: { url: "/demo", title: "Book a demo | Zephra AI", description: "See how Zephra could work for your business. 30-minute demo · No ad-account access required to book." },
};

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
    { "@type": "ListItem", position: 2, name: "Book a demo", item: `${SITE.url}/demo` },
  ],
};

export default function DemoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section className="hero demo-hero" id="top" aria-labelledby="demo-page-title">
          <div className="hero-bg" aria-hidden="true"><i className="orb o1" /><i className="orb o2" /></div>
          <div className="wrap demo-grid">
            <div className="hero-copy">
              <nav aria-label="Breadcrumb" className="crumbs" style={{ ["--i" as string]: 0 }}><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Book a demo</span></nav>
              <h1 id="demo-page-title" className="hero-title" style={{ ["--i" as string]: 1 }}>{DEMO.title}. <span className="grad">{DEMO.lead}</span></h1>
              <ul className="demo-points" style={{ ["--i" as string]: 2 }}>
                {DEMO.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}
              </ul>
              <div className="demo-platforms" style={{ ["--i" as string]: 3 }}>
                <span className="mlabel">Works across</span>
                {PLATFORMS.map((p) => <span className="chip" key={p}>{p}</span>)}
              </div>
              <p className="trust" style={{ ["--i" as string]: 4 }}><Icon name="shield" />{DEMO.assurance}</p>
            </div>
            <div className="hero-visual"><DemoForm /></div>
          </div>
        </section>
      </main>
      <Footer />
      <PageEffects />
    </>
  );
}
