"use client";

import * as React from "react";
import type { ProgressRingProps, TaskStatus } from "@/lib/schemas";

const NEXT: Record<TaskStatus, TaskStatus> = {
  todo: "active",
  active: "done",
  done: "todo",
};

const DOT: Record<TaskStatus, string> = {
  done: "bg-signal border-signal",
  active: "bg-paper border-signal",
  todo: "bg-paper border-hairline-strong",
};

export function ProgressRing({ heading, tasks: initial }: ProgressRingProps) {
  const [tasks, setTasks] = React.useState(initial);

  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "done").length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);

  function cycle(i: number) {
    setTasks((prev) =>
      prev.map((t, idx) => (idx === i ? { ...t, status: NEXT[t.status] } : t))
    );
  }

  return (
    <div className="bg-paper-clean border border-hairline-strong shadow-hard">
      <div className="border-b border-hairline-strong px-5 py-3">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
          Onboarding progress
        </div>
        <h3 className="font-display text-2xl uppercase leading-none tracking-[0.01em]">
          {heading}
        </h3>
      </div>

      <div className="flex flex-col items-center gap-5 p-5 sm:flex-row sm:items-start">
        <div className="relative h-[136px] w-[136px] shrink-0">
          <svg viewBox="0 0 136 136" className="h-full w-full -rotate-90">
            <circle
              cx="68"
              cy="68"
              r={r}
              fill="none"
              stroke="var(--color-hairline-strong)"
              strokeWidth="12"
            />
            <circle
              cx="68"
              cy="68"
              r={r}
              fill="none"
              stroke="var(--color-signal)"
              strokeWidth="12"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 420ms cubic-bezier(0.2,0.8,0.2,1)" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-3xl leading-none">{pct}%</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-mute">
              {done}/{total} done
            </span>
          </div>
        </div>

        <ul className="w-full">
          {tasks.map((t, i) => (
            <li key={i}>
              <button
                onClick={() => cycle(i)}
                className="flex w-full items-center gap-3 border-b border-hairline py-2 text-left last:border-0 hover:bg-paper-deep"
              >
                <span
                  className={"h-3.5 w-3.5 shrink-0 rounded-full border-2 " + DOT[t.status]}
                  aria-hidden
                />
                <span
                  className={
                    "flex-1 text-[15px] " +
                    (t.status === "done"
                      ? "text-mute line-through"
                      : "text-ink-soft")
                  }
                >
                  {t.label}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-mute">
                  {t.status}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-hairline px-5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-mute">
        Tap a task to advance it
      </div>
    </div>
  );
}
