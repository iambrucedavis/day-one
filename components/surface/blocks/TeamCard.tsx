"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import type { TeamCardProps } from "@/lib/schemas";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0] ?? "")
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function TeamCard({ manager, teammates, orgSnippet }: TeamCardProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="bg-paper-clean border border-hairline-strong shadow-hard">
      <div className="border-b border-hairline-strong px-5 py-3">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
          Your team
        </div>
        <h3 className="font-display text-2xl uppercase leading-none tracking-[0.01em]">
          Who you&apos;ll work with
        </h3>
      </div>

      <div className="p-5">
        <div className="flex items-start gap-3 border border-hairline-strong bg-paper p-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-signal font-mono text-[13px] font-bold text-paper">
            {initials(manager.name)}
          </span>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-[16px] font-semibold">{manager.name}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-signal">
                Manager
              </span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-mute">
              {manager.title}
            </div>
            {manager.note && (
              <p className="mt-1 text-[14px] italic text-ink-soft">“{manager.note}”</p>
            )}
          </div>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {teammates.map((t, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 border border-hairline bg-paper p-2.5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-hairline-strong font-mono text-[11px] font-bold text-ink-soft">
                {initials(t.name)}
              </span>
              <div className="min-w-0">
                <div className="truncate text-[14px] font-medium">{t.name}</div>
                <div className="truncate font-mono text-[10px] uppercase tracking-[0.08em] text-mute">
                  {t.title}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-3 flex w-full items-center justify-between border-t border-hairline pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-mute hover:text-signal"
        >
          Where this team sits
          <ChevronDown
            className={"h-3.5 w-3.5 transition-transform " + (open ? "rotate-180" : "")}
          />
        </button>
        {open && (
          <p className="mt-2 animate-fade-in-up text-[14px] leading-relaxed text-ink-soft">
            {orgSnippet}
          </p>
        )}
      </div>
    </div>
  );
}
