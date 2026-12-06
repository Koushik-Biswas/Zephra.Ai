"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Theme = "light" | "dark";
export type ThemePref = "system" | Theme;
type Ctx = { theme: Theme; pref: ThemePref; setPref: (p: ThemePref, origin?: Element | null) => void };

const ThemeContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "zephra-theme";

const readPref = (): ThemePref => {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    return s === "light" || s === "dark" ? s : "system";
  } catch { return "system"; }
};
const systemTheme = (): Theme => (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

/** Theme state for the whole page. The initial theme is applied before paint by the inline script in layout.tsx. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [pref, setPrefState] = useState<ThemePref>("system");

  const paint = useCallback((t: Theme) => {
    document.documentElement.setAttribute("data-theme", t);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? "#060b10" : "#f8f7f4");
    setTheme(t);
  }, []);

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
    setPrefState(readPref());
    const m = matchMedia("(prefers-color-scheme: light)");
    const onOS = () => { if (readPref() === "system") paint(systemTheme()); };
    m.addEventListener("change", onOS);
    return () => m.removeEventListener("change", onOS);
  }, [paint]);

  /* Circular reveal from the clicked control where View Transitions are supported. */
  const setPref = useCallback((p: ThemePref, origin?: Element | null) => {
    try { if (p === "system") localStorage.removeItem(STORAGE_KEY); else localStorage.setItem(STORAGE_KEY, p); } catch {}
    setPrefState(p);
    const next = p === "system" ? systemTheme() : p;
    const root = document.documentElement;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (next === root.getAttribute("data-theme") || !origin || reduce || typeof doc.startViewTransition !== "function") {
      paint(next);
      return;
    }
    const r = origin.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc.startViewTransition(() => paint(next)).ready.then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
        { duration: 600, easing: "cubic-bezier(.2,.8,.2,1)", pseudoElement: "::view-transition-new(root)" },
      ),
    ).catch(() => {});
  }, [paint]);

  const value = useMemo(() => ({ theme, pref, setPref }), [theme, pref, setPref]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
