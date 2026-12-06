"use client";
import { useEffect, useState } from "react";
import { LINKS } from "@/lib/content";

/** Page-wide progressive enhancements: scroll reveals, count-up numbers, pointer spotlight on cards. */
export function PageEffects() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasIO = "IntersectionObserver" in window;
    const animate = hasIO && !reduce;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const counts = Array.from(document.querySelectorAll<HTMLElement>(".count"));
    const final = (el: HTMLElement) => `${el.dataset.pre ?? ""}${el.dataset.to}${el.dataset.suf ?? ""}`;
    const frames = new Set<number>();

    const countUp = (el: HTMLElement) => {
      const to = Number(el.dataset.to), pre = el.dataset.pre ?? "", suf = el.dataset.suf ?? "", t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 4);
        el.textContent = pre + Math.round(to * e) + suf;
        if (p < 1) frames.add(requestAnimationFrame(step));
      };
      frames.add(requestAnimationFrame(step));
    };

    let io: IntersectionObserver | null = null;
    if (animate) {
      counts.forEach((c) => { if (!c.closest(".in")) c.textContent = `${c.dataset.pre ?? ""}0${c.dataset.suf ?? ""}`; });
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          e.target.querySelectorAll<HTMLElement>(".count").forEach(countUp);
          io?.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.1 });
      reveals.forEach((el) => { if (!el.classList.contains("in")) io!.observe(el); });
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }

    /* Spotlight follows the pointer on .spot cards (fine pointers only, rAF-throttled). */
    let raf = 0, last: PointerEvent | null = null;
    const onMove = (e: PointerEvent) => {
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const ev = last!;
        /* Subtle 3D tilt of the hero product window, following the pointer. */
        const tilt = document.querySelector<HTMLElement>(".tilt");
        if (tilt) {
          const inHero = !!(ev.target as Element).closest?.(".hero");
          if (inHero) {
            const r = tilt.getBoundingClientRect();
            const dx = (ev.clientX - (r.left + r.width / 2)) / r.width, dy = (ev.clientY - (r.top + r.height / 2)) / r.height;
            tilt.style.setProperty("--ry", `${Math.max(-1, Math.min(1, dx)) * 5}deg`);
            tilt.style.setProperty("--rx", `${Math.max(-1, Math.min(1, dy)) * -4}deg`);
          } else {
            tilt.style.setProperty("--ry", "0deg");
            tilt.style.setProperty("--rx", "0deg");
          }
        }
        const el = (ev.target as Element).closest?.<HTMLElement>(".spot");
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${ev.clientX - r.left}px`);
        el.style.setProperty("--my", `${ev.clientY - r.top}px`);
      });
    };
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine && !reduce) document.addEventListener("pointermove", onMove, { passive: true });

    /* Resource care: pause every continuous CSS animation in sections that are off screen,
       and everything while the browser tab is hidden. */
    const root = document.documentElement;
    const onVisibility = () => root.classList.toggle("tab-hidden", document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    let offscreen: IntersectionObserver | null = null;
    if (hasIO) {
      offscreen = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.target.classList.toggle("anim-off", !e.isIntersecting)),
        { rootMargin: "200px 0px" },
      );
      document.querySelectorAll(".hero, .section, .strip").forEach((s) => offscreen!.observe(s));
    }

    return () => {
      io?.disconnect();
      offscreen?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      frames.forEach(cancelAnimationFrame);
      counts.forEach((c) => { c.textContent = final(c); });
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

/** Sticky CTA on phones: appears after the hero, hides near the closing CTA and footer. */
export function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const state: Record<string, boolean> = { top: true, "get-started": false, footer: false };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { state[e.target.id] = e.isIntersecting; });
      setShow(!state.top && !state["get-started"] && !state.footer);
    });
    ["top", "get-started", "footer"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <div className={`m-cta${show ? " show" : ""}`} inert={!show}>
      <a className="btn btn-primary" href={LINKS.demo}>Book a demo</a>
      <a className="btn btn-ghost" href={LINKS.signup}>Free assessment</a>
    </div>
  );
}
