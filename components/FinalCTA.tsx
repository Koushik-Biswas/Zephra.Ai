import { Icon } from "./Icons";
import { LINKS } from "@/lib/content";

export default function FinalCTA() {
  return (
    <section className="section cv" id="get-started" aria-labelledby="close-title">
      <div className="wrap">
        <div className="close-panel inverse reveal">
          <div className="eyebrow">Make growth work better</div>
          <h2 id="close-title">Give your marketing the attention it deserves.</h2>
          <p>See how Zephra could work for your business.</p>
          <div className="actions">
            <a className="btn btn-primary" href={LINKS.demo}>Book a demo <Icon name="arrow" /></a>
            <a className="btn btn-ghost" href={LINKS.signup}>Run a free assessment</a>
          </div>
          <p className="trust"><Icon name="check" />30-minute demo · No ad-account access required to book</p>
        </div>
      </div>
    </section>
  );
}
