"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icons";
import { HEADLINE_PHRASES, HEADLINE_PREFIX } from "@/lib/content";
import { usePageVisible, useReducedMotion, vars } from "@/lib/client";

const pad = (n: number) => String(n).padStart(2, "0");

/* Rotating benefit line under the H1. All phrases are server-rendered (crawlable); one is shown at a time. */
export default function HeroTagline() {
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const [{ i, prev }, setRot] = useState({ i: 0, prev: -1 });
  const [playing, setPlaying] = useState(true);
  const running = playing && !reduced && pageVisible;
  const go = (n: number) => setRot((s) => (n === s.i ? s : { i: n, prev: s.i }));

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setRot((s) => ({ i: (s.i + 1) % HEADLINE_PHRASES.length, prev: s.i })), 3600);
    return () => window.clearInterval(t);
  }, [running]);

  const label = running ? "Pause benefit rotation" : "Play benefit rotation";
  return (
    <>
      <p className="hero-tagline" style={vars({ "--i": 2 })}>
        <span className="sr-only">{HEADLINE_PREFIX} {HEADLINE_PHRASES.map((p) => p.replace(/\.$/, "")).join(", ")}.</span>
        <span className="rot-prefix" aria-hidden="true">{HEADLINE_PREFIX}</span>
        <span className="rot-slot" aria-hidden="true">
          {HEADLINE_PHRASES.map((p, j) => <span key={p} className={`rot-word${j === i ? " on" : j === prev ? " out" : ""}`}>{p}</span>)}
        </span>
      </p>
      <div className="rot-ctl" style={vars({ "--i": 3 })}>
        <div className="rot-dots" role="group" aria-label="Choose a benefit">
          {HEADLINE_PHRASES.map((p, j) => (
            <button key={p} className="rot-dot" type="button" aria-pressed={j === i} aria-label={p.replace(/\.$/, "")}
              onClick={() => { go(j); setPlaying(false); }} />
          ))}
        </div>
        <button className="icon-btn sm" type="button" aria-label={label} title={label} onClick={() => setPlaying(!running)}>
          <Icon name={running ? "pause" : "play"} />
        </button>
        <span className="rot-count" aria-hidden="true">{pad(i + 1)} / {pad(HEADLINE_PHRASES.length)}</span>
      </div>
    </>
  );
}
