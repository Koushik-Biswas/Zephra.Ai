"use client";
import { useRef } from "react";
import { Icon } from "./Icons";
import { useTheme, type ThemePref } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, setPref } = useTheme();
  const ref = useRef<HTMLButtonElement>(null);
  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button ref={ref} className="icon-btn theme-btn" type="button" aria-label={label} title={label}
      onClick={() => setPref(theme === "dark" ? "light" : "dark", ref.current)}>
      <Icon name="sun" className="i-sun" />
      <Icon name="moon" className="i-moon" />
    </button>
  );
}

const OPTIONS: { value: ThemePref; label: string; icon: "monitor" | "sun" | "moon" }[] = [
  { value: "system", label: "Auto", icon: "monitor" },
  { value: "light", label: "Light", icon: "sun" },
  { value: "dark", label: "Dark", icon: "moon" },
];

export function ThemeSegment() {
  const { pref, setPref } = useTheme();
  return (
    <div className="seg" role="group" aria-label="Colour theme">
      {OPTIONS.map((o) => (
        <button key={o.value} type="button" aria-pressed={pref === o.value} onClick={(e) => setPref(o.value, e.currentTarget)}>
          <Icon name={o.icon} />
          {o.label}
        </button>
      ))}
    </div>
  );
}
