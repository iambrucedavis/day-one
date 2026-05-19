"use client";

import * as React from "react";
import { Check, Star } from "lucide-react";
import type { BenefitsSelectorProps } from "@/lib/schemas";

export function BenefitsSelector({ heading, category, plans }: BenefitsSelectorProps) {
  const recommended = plans.find((p) => p.recommended) ?? plans[0];
  const [selectedId, setSelectedId] = React.useState(recommended.id);
  const selected = plans.find((p) => p.id === selectedId) ?? plans[0];

  return (
    <div className="bg-paper-clean border border-hairline-strong shadow-hard">
      <div className="border-b border-hairline-strong px-5 py-3">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
          {category}
        </div>
        <h3 className="font-display text-2xl uppercase leading-none tracking-[0.01em]">
          {heading}
        </h3>
      </div>

      <div className="grid gap-3 p-5 sm:grid-cols-2">
        {plans.map((p) => {
          const isSel = p.id === selectedId;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              aria-pressed={isSel}
              className={
                "flex flex-col gap-2 border p-4 text-left transition-all " +
                (isSel
                  ? "border-signal bg-paper shadow-hard-signal -translate-x-0.5 -translate-y-0.5"
                  : "border-hairline-strong bg-paper hover:border-ink")
              }
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-display text-lg uppercase leading-none">{p.name}</span>
                {p.recommended && (
                  <span className="inline-flex items-center gap-1 bg-signal px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-paper">
                    <Star className="h-2.5 w-2.5" /> Pick
                  </span>
                )}
              </div>
              <p className="text-[13px] italic text-mute">{p.tagline}</p>
              <div className="font-mono text-[13px]">
                <span className="text-xl font-bold">${p.monthlyCost}</span>
                <span className="text-mute">/mo</span>
              </div>
              <ul className="mt-1 flex flex-col gap-1">
                {p.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-[13px] text-ink-soft">
                    <Check
                      className={
                        "mt-0.5 h-3 w-3 shrink-0 " + (isSel ? "text-signal" : "text-mute")
                      }
                    />
                    {h}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-hairline-strong bg-paper-deep px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute">
          Selected · {selected.name}
        </span>
        <span className="font-mono text-[15px]">
          <span className="font-bold">${selected.monthlyCost}</span>
          <span className="text-mute">/mo from your paycheck</span>
        </span>
      </div>
    </div>
  );
}
