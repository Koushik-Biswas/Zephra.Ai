"use client";
import { useRef } from "react";
import { STAGES } from "@/lib/content";
import { tabKeys, useTabIndicator } from "@/lib/client";

/* Six-stage tab list with a sliding active pill and an autoplay progress line. */
export default function WorkflowStages({ active, playing, onPick }: { active: number; playing: boolean; onPick: (n: number) => void }) {
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  useTabIndicator(listRef, active);

  return (
    <div className="dtabs" ref={listRef} role="tablist" aria-label="Example campaign workflow">
      <i className="tab-ind" aria-hidden="true" />
      {STAGES.map((st, j) => (
        <button key={st.label} ref={(el) => { tabRefs.current[j] = el; }} className={`dtab${j === active && playing ? " playing" : ""}`}
          id={`dtab${j}`} role="tab" type="button" aria-selected={j === active} aria-controls="demoPanel" tabIndex={j === active ? 0 : -1}
          onClick={() => onPick(j)} onKeyDown={tabKeys(j, STAGES.length, onPick, (n) => tabRefs.current[n]?.focus())}>
          <span className="n">{String(j + 1).padStart(2, "0")}</span>{st.label}<i className="prog" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
