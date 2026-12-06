import type { CSSProperties } from "react";

/** Typed helper for CSS custom properties in `style` (safe in server and client components). */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;
