"use client";

import * as React from "react";
import { Check, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import type { ProfileWizardProps } from "@/lib/schemas";
import { Button } from "@/components/ui/Button";

const inputClass =
  "w-full bg-paper border border-hairline-strong px-3 py-2 font-serif text-[15px] " +
  "focus:border-signal focus:outline-none";

export function ProfileWizard({ heading, steps }: ProfileWizardProps) {
  const [stepIndex, setStepIndex] = React.useState(0);
  const [values, setValues] = React.useState<Record<string, string>>({});
  const [done, setDone] = React.useState(false);

  const step = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;
  const allFields = steps.flatMap((s) => s.fields);

  function set(id: string, v: string) {
    setValues((prev) => ({ ...prev, [id]: v }));
  }

  return (
    <div className="bg-paper-clean border border-hairline-strong shadow-hard">
      <div className="border-b border-hairline-strong px-5 py-3">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
          Profile setup
        </div>
        <h3 className="font-display text-2xl uppercase leading-none tracking-[0.01em]">
          {heading}
        </h3>
      </div>

      {done ? (
        <div className="p-5 animate-fade-in-up">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center bg-signal text-paper">
              <Check className="h-4 w-4" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
              Profile ready
            </span>
          </div>
          <dl className="divide-y divide-hairline border border-hairline-strong">
            {allFields.map((f) => (
              <div key={f.id} className="flex justify-between gap-4 px-3 py-2">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
                  {f.label}
                </dt>
                <dd className="text-[15px] text-ink-soft">{values[f.id] || "—"}</dd>
              </div>
            ))}
          </dl>
          <button
            onClick={() => {
              setDone(false);
              setStepIndex(0);
              setValues({});
            }}
            className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-mute hover:text-signal"
          >
            <RotateCcw className="h-3 w-3" /> Start over
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 px-5 pt-4">
            {steps.map((s, i) => (
              <div
                key={i}
                className={
                  "h-1.5 flex-1 transition-colors " +
                  (i <= stepIndex ? "bg-signal" : "bg-hairline-strong")
                }
                aria-hidden
              />
            ))}
          </div>

          <div key={stepIndex} className="animate-fade-in-up p-5">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-mute">
              Step {stepIndex + 1} of {steps.length} · {step.title}
            </div>
            <div className="flex flex-col gap-3">
              {step.fields.map((f) => (
                <label key={f.id} className="flex flex-col gap-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft">
                    {f.label}
                  </span>
                  {f.kind === "select" ? (
                    <select
                      className={inputClass}
                      value={values[f.id] ?? ""}
                      onChange={(e) => set(f.id, e.target.value)}
                    >
                      <option value="">Select…</option>
                      {(f.options ?? []).map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={f.kind === "date" ? "date" : "text"}
                      className={inputClass}
                      placeholder={f.placeholder ?? ""}
                      value={values[f.id] ?? ""}
                      onChange={(e) => set(f.id, e.target.value)}
                    />
                  )}
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-hairline-strong px-5 py-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              disabled={stepIndex === 0}
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Back
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => (isLast ? setDone(true) : setStepIndex((i) => i + 1))}
            >
              {isLast ? "Finish" : "Next"}
              {!isLast && <ChevronRight className="h-3.5 w-3.5" />}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
