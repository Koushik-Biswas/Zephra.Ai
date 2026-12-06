"use client";
/* Small client-side helpers shared by the interactive components. */
import { useEffect, useLayoutEffect, useState, type KeyboardEvent, type RefObject } from "react";
export { vars } from "./style";

/** Re-trigger a CSS animation class on an element. */
export function restartClass(el: Element | null, cls: string) {
  if (!el) return;
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(m.matches);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** True while the element is at least `threshold` visible. */
export function useInView(ref: RefObject<Element | null>, threshold = 0.25) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver((es) => setInView(es[es.length - 1].isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}

/** True while the browser tab is visible. */
export function usePageVisible() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return visible;
}

/** Advance `index` every `ms` while `running`. Any index change restarts the timer. */
export function useAutoAdvance(running: boolean, ms: number, index: number, setIndex: (n: number) => void, count: number) {
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setIndex((index + 1) % count), ms);
    return () => window.clearTimeout(t);
  }, [running, ms, index, setIndex, count]);
}

/** Roving-tabindex keyboard support for a horizontal tab list (WAI-ARIA tabs pattern). */
export function tabKeys(i: number, count: number, pick: (n: number) => void, focus: (n: number) => void) {
  return (e: KeyboardEvent) => {
    let n: number;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % count;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + count) % count;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = count - 1;
    else return;
    e.preventDefault();
    pick(n);
    focus(n);
  };
}

/** Sliding indicator for tab lists: measures the active tab and exposes its box as CSS variables on the list. */
export function useTabIndicator(listRef: RefObject<HTMLElement | null>, active: number) {
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const place = () => {
      const tab = list.querySelectorAll<HTMLElement>('[role="tab"]')[active];
      if (!tab) return;
      list.style.setProperty('--ind-x', tab.offsetLeft + 'px');
      list.style.setProperty('--ind-w', tab.offsetWidth + 'px');
      list.classList.add('has-ind');
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(list);
    return () => ro.disconnect();
  }, [listRef, active]);
}
