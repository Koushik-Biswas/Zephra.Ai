import { Icon } from "./Icons";
import HeroTagline from "./HeroTagline";
import HeroWorkflow from "./HeroWorkflow";
import { LINKS } from "@/lib/content";
import { vars } from "@/lib/style";

export default function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true"><i className="orb o1" /><i className="orb o2" /></div>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="pill" style={vars({ "--i": 0 })}><span className="pulse" aria-hidden="true" />AI performance marketing platform</p>
          <h1 id="hero-title" className="hero-title" style={vars({ "--i": 1 })}>
            Marketing that connects <span className="grad">every click to business growth.</span>
          </h1>
          <HeroTagline />
          <p className="hero-intro" style={vars({ "--i": 4 })}>
            Zephra connects lead quality and sales outcomes to your campaigns and orchestrates what changes next — so your marketing works better attracting more customers, not just more leads.
          </p>
          <div className="actions" style={vars({ "--i": 5 })}>
            <a className="btn btn-primary" href={LINKS.demo}>Book a demo <Icon name="arrow" /></a>
            <a className="btn btn-ghost" href="#how">See Zephra in action <Icon name="play" /></a>
          </div>
          <p className="trust" style={vars({ "--i": 6 })}><Icon name="check" />Working for your business 24/7. You stay in control.</p>
        </div>
        <div className="hero-visual"><div className="tilt"><HeroWorkflow /></div></div>
      </div>
    </section>
  );
}
