import { Icon, Logo } from "./Icons";
import { CAPABILITIES } from "@/lib/content";
import { vars } from "@/lib/style";

/* Interactive architecture: six capabilities connected through Zephra AI, informed by sales feedback. */
export default function IntelligenceArchitecture() {
  const node = (c: (typeof CAPABILITIES)[number], pos: "n-top" | "n-bot") => (
    <a key={c.n} className={`node spot ${pos}`} href="#product-demo" data-stage={c.stage}>
      <span className="node-top"><span className="tile"><Icon name={c.icon} /></span><span className="num">{c.n}</span></span>
      <h3>{c.title}</h3>
      <p>{c.text}</p>
      <Icon name="arrow-ur" className="go" />
    </a>
  );
  return (
    <section className="section alt cv" id="platform" aria-labelledby="platform-title">
      <div className="wrap">
        <div className="pl-head">
          <div className="reveal">
            <div className="eyebrow">Connected by intelligence</div>
            <h2 id="platform-title">Make every part of your marketing work better together.</h2>
          </div>
          <div className="reveal" style={vars({ "--d": 1 })}>
            <p className="lead">Zephra brings your entire campaign together, powered by your business knowledge, marketing expertise and sales insights.</p>
            <ul className="ticks">
              {["Intelligently orchestrated", "Continuously optimised", "Focused on business outcomes"].map((t) => <li key={t}><Icon name="check" />{t}</li>)}
            </ul>
            <a className="link" href="#product-demo">Explore the platform <Icon name="up" /></a>
          </div>
        </div>
        <figure className="bento reveal" aria-label="Zephra AI coordinates six campaign capabilities, informed by lead quality, CRM signals and sales feedback.">
          {CAPABILITIES.slice(0, 3).map((c) => node(c, "n-top"))}
          <div className="core inverse">
            <div className="core-id"><Logo className="core-mark" /><div><strong>Zephra AI</strong><small>Business context + Marketing expertise</small></div></div>
            <ol className="loop" aria-label="Understand, Decide, Act, Learn">
              {["Understand", "Decide", "Act", "Learn"].map((t, k) => <li key={t}><span style={vars({ "--k": k })}>{t}</span></li>)}
            </ol>
          </div>
          {CAPABILITIES.slice(3).map((c) => node(c, "n-bot"))}
          <figcaption className="fb"><Icon name="up" />Lead quality · CRM signals · Sales outcomes</figcaption>
        </figure>
      </div>
    </section>
  );
}
