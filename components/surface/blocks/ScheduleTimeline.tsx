"use client";

import * as React from "react";
import { CalendarCheck, CalendarPlus } from "lucide-react";
import type { ScheduleTimelineProps } from "@/lib/schemas";

export function ScheduleTimeline({ heading, days }: ScheduleTimelineProps) {
  const [activeDay, setActiveDay] = React.useState(0);
  const [added, setAdded] = React.useState<Set<string>>(new Set());

  const day = days[activeDay];

  function toggle(key: string) {
    setAdded((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  return (
    <div className="bg-paper-clean border border-hairline-strong shadow-hard">
      <div className="border-b border-hairline-strong px-5 py-3">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
          First-week schedule
        </div>
        <h3 className="font-display text-2xl uppercase leading-none tracking-[0.01em]">
          {heading}
        </h3>
      </div>

      <div className="flex flex-wrap gap-px border-b border-hairline-strong bg-hairline-strong">
        {days.map((d, i) => (
          <button
            key={i}
            onClick={() => setActiveDay(i)}
            aria-pressed={i === activeDay}
            className={
              "flex-1 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors " +
              (i === activeDay
                ? "bg-ink text-paper"
                : "bg-paper-clean text-mute hover:text-ink")
            }
          >
            {d.day}
          </button>
        ))}
      </div>

      <ul key={activeDay} className="animate-fade-in-up p-5">
        {day.events.map((ev, i) => {
          const key = `${activeDay}-${i}`;
          const on = added.has(key);
          return (
            <li key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-signal bg-paper" />
                {i < day.events.length - 1 && (
                  <span className="w-px flex-1 bg-hairline-strong" />
                )}
              </div>
              <div className="flex-1 pb-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
                  {ev.time}
                </div>
                <div className="text-[15px] font-medium text-ink">{ev.title}</div>
                {ev.detail && (
                  <p className="text-[13px] italic text-mute">{ev.detail}</p>
                )}
                <button
                  onClick={() => toggle(key)}
                  className={
                    "mt-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] " +
                    (on ? "text-signal" : "text-mute hover:text-ink")
                  }
                >
                  {on ? (
                    <>
                      <CalendarCheck className="h-3 w-3" /> On your calendar
                    </>
                  ) : (
                    <>
                      <CalendarPlus className="h-3 w-3" /> Add to calendar
                    </>
                  )}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
