import { Icon } from "./Icons";
import { CAPABILITIES, CLIENTS, PLATFORMS } from "@/lib/content";

const GLYPH: Record<string, [string, string]> = {
  "Google Ads": ["G", "g-google"],
  "Meta Ads": ["∞", "g-meta"],
  "LinkedIn Ads": ["in", "g-li"],
};

/* Clients, supported ad platforms (Google, Meta, LinkedIn) and a ticker of what Zephra coordinates. */
export default function IntegrationsSection() {
  const ticker = [...CAPABILITIES.map((c) => c.title), "Lead quality", "CRM signals", "Sales outcomes"];
  return (
    <section className="strip" id="clients" aria-label="Clients and supported ad platforms">
      {/* Replace text treatments with approved customer logos before publishing. Client names supplied by Zephra. */}
      <div className="wrap">
        <div className="strip-group">
          <span className="mlabel">Our clients</span>
          {CLIENTS.map((c, j) => (
            <span key={c} className="client-wrap">
              {j > 0 && <span className="vsep" aria-hidden="true" />}
              <span className="client">{c}</span>
            </span>
          ))}
        </div>
        <div className="strip-group">
          <span className="mlabel">Works across</span>
          {PLATFORMS.map((p) => (
            <span className="chip" key={p}><span className={`glyph ${GLYPH[p][1]}`} aria-hidden="true">{GLYPH[p][0]}</span>{p}</span>
          ))}
        </div>
      </div>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <span className="ticker-run" key={k}>
              {ticker.map((t) => <span key={t}><Icon name="spark" />{t}</span>)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
