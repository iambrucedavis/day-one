"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Sample } from "@/lib/samples";

interface Props {
  draft: string;
  onDraftChange: (v: string) => void;
  onSubmit: () => void;
  samples: Sample[];
  selectedSampleId: string | null;
  onPickSample: (id: string) => void;
  busy: boolean;
}

export function PromptBar({
  draft,
  onDraftChange,
  onSubmit,
  samples,
  selectedSampleId,
  onPickSample,
  busy,
}: Props) {
  return (
    <div className="flex flex-col gap-3">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="flex gap-2"
      >
        <input
          value={draft}
          onChange={(e) => onDraftChange(e.target.value)}
          placeholder="Ask the onboarding assistant anything…"
          aria-label="Onboarding request"
          className="min-w-0 flex-1 border-2 border-ink bg-paper-clean px-4 py-3 font-serif text-[16px] focus:outline-none focus:shadow-hard-signal"
        />
        <Button type="submit" variant="primary" size="md" disabled={busy || !draft.trim()}>
          <Sparkles className="h-3.5 w-3.5" /> Generate
        </Button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
          Try
        </span>
        {samples.map((s) => {
          const on = s.id === selectedSampleId;
          return (
            <button
              key={s.id}
              onClick={() => onPickSample(s.id)}
              aria-pressed={on}
              className={
                "border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors " +
                (on
                  ? "border-ink bg-ink text-paper"
                  : "border-hairline-strong bg-paper-clean text-mute hover:text-ink")
              }
            >
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
