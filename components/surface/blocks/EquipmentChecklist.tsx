"use client";

import * as React from "react";
import { Check } from "lucide-react";
import type { EquipmentChecklistProps } from "@/lib/schemas";

export function EquipmentChecklist({ heading, items }: EquipmentChecklistProps) {
  const [checked, setChecked] = React.useState<Set<number>>(
    () => new Set(items.map((it, i) => (it.preChecked ? i : -1)).filter((i) => i >= 0))
  );

  const ready = checked.size;
  const total = items.length;
  const allDone = ready === total;

  function toggle(i: number) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <div className="bg-paper-clean border border-hairline-strong shadow-hard">
      <div className="flex items-center justify-between border-b border-hairline-strong px-5 py-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
            IT &amp; access setup
          </div>
          <h3 className="font-display text-2xl uppercase leading-none tracking-[0.01em]">
            {heading}
          </h3>
        </div>
        <div
          className={
            "font-mono text-[11px] uppercase tracking-[0.12em] " +
            (allDone ? "text-signal" : "text-mute")
          }
        >
          {ready} of {total} ready
        </div>
      </div>

      <ul>
        {items.map((it, i) => {
          const on = checked.has(i);
          return (
            <li key={i}>
              <button
                onClick={() => toggle(i)}
                aria-pressed={on}
                className="flex w-full items-start gap-3 border-b border-hairline px-5 py-3 text-left last:border-0 hover:bg-paper-deep"
              >
                <span
                  className={
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-colors " +
                    (on ? "border-signal bg-signal text-paper" : "border-hairline-strong bg-paper")
                  }
                  aria-hidden
                >
                  {on && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="flex-1">
                  <span
                    className={
                      "text-[15px] " + (on ? "text-mute line-through" : "text-ink-soft")
                    }
                  >
                    {it.label}
                  </span>
                  {it.detail && (
                    <span className="block text-[13px] italic text-mute">{it.detail}</span>
                  )}
                </span>
                {it.owner && (
                  <span className="shrink-0 border border-hairline-strong px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-mute">
                    {it.owner}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="border-t border-hairline-strong bg-paper-deep px-5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-mute">
        {allDone ? "All set — you're ready for day one." : "Check items off as IT provisions them"}
      </div>
    </div>
  );
}
