import { Logo } from "./Icons";
import { ThemeSegment } from "./ThemeControls";
import { LINKS } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="wrap">
        <div className="f-grid">
          <div className="f-brand">
            <a className="wordmark" href="/" aria-label="Zephra AI home"><Logo />zephra<em>AI</em></a>
            <p>Make growth work better.<br />AI marketing for businesses that want better results with less effort.</p>
          </div>
          <nav className="col" aria-label="Product"><p className="f-h">Product</p><a href="/#platform">Platform</a><a href={LINKS.howItWorks}>How it works</a><a href="/#control">Trust &amp; control</a><a href={LINKS.pricing}>Pricing</a></nav>
          <nav className="col" aria-label="Explore"><p className="f-h">Explore</p><a href={LINKS.industries}>Industries</a><a href="/#product-demo">Product preview</a><a href={LINKS.signup}>Free assessment</a><a href={LINKS.demo}>Book a demo</a></nav>
          <nav className="col" aria-label="Company"><p className="f-h">Company</p><a href={LINKS.about}>About Zephra</a><a href={LINKS.security}>Security</a><a href={LINKS.email}>hello@zephraai.com</a></nav>
        </div>
        <div className="legal">
          <span>© 2026 Zephra · A Growthsynth product</span>
          <ThemeSegment />
          <span>Homepage design prototype · Product preview uses illustrative data.</span>
        </div>
      </div>
      <div className="f-giant" aria-hidden="true">zephra</div>
    </footer>
  );
}
