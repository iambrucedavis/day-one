"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle, KeyRound, Loader2, RotateCw, Sparkles } from "lucide-react";
import { PromptBar } from "./PromptBar";
import { ApiKeyDialog } from "./ApiKeyDialog";
import { GenerativeSurface } from "@/components/surface/GenerativeSurface";
import { Button } from "@/components/ui/Button";
import { SAMPLES, getSample } from "@/lib/samples";
import type { UISpec } from "@/lib/schemas";
import { sha256Hex } from "@/lib/utils";

type Status =
  | { type: "composing" }
  | { type: "ready"; source: "precomputed" | "live" | "cache"; costUsd?: number }
  | { type: "error"; message: string };

const RL_WINDOW_MS = 60_000;
const RL_MAX = 8;

export function Playground() {
  const [spec, setSpec] = React.useState<UISpec | null>(null);
  const [status, setStatus] = React.useState<Status>({ type: "ready", source: "precomputed" });
  const [draft, setDraft] = React.useState("");
  const [selectedSampleId, setSelectedSampleId] = React.useState<string | null>(null);
  const [apiKey, setApiKey] = React.useState<string | null>(null);
  const [keyDialogOpen, setKeyDialogOpen] = React.useState(false);
  const callsRef = React.useRef<number[]>([]);

  React.useEffect(() => {
    try {
      const k = sessionStorage.getItem("anthropic-key");
      if (k) setApiKey(k);
    } catch {}
    loadSample("starting-monday");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function loadSample(id: string) {
    const s = getSample(id);
    if (!s) return;
    setSelectedSampleId(id);
    setDraft("");
    setSpec(s.precomputed);
    setStatus({ type: "ready", source: "precomputed" });
  }

  function saveKey(k: string) {
    setApiKey(k);
    try {
      sessionStorage.setItem("anthropic-key", k);
    } catch {}
    setKeyDialogOpen(false);
  }

  function rateLimited(): boolean {
    const now = Date.now();
    callsRef.current = callsRef.current.filter((t) => now - t < RL_WINDOW_MS);
    return callsRef.current.length >= RL_MAX;
  }

  async function runLive() {
    const utterance = draft.trim();
    if (!utterance) return;
    if (!apiKey) {
      setKeyDialogOpen(true);
      return;
    }
    if (rateLimited()) {
      setStatus({
        type: "error",
        message: "Rate limit: 8 live generations per minute. Wait a moment and retry.",
      });
      return;
    }

    setSelectedSampleId(null);

    const cacheKey = `genui:${await sha256Hex(utterance)}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setSpec(JSON.parse(cached) as UISpec);
        setStatus({ type: "ready", source: "cache" });
        return;
      }
    } catch {}

    callsRef.current.push(Date.now());
    setStatus({ type: "composing" });
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "content-type": "application/json", "x-anthropic-key": apiKey },
        body: JSON.stringify({ utterance }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.error) {
        setStatus({
          type: "error",
          message: data.error ?? `Server returned ${res.status}.`,
        });
        return;
      }
      setSpec(data.spec as UISpec);
      setStatus({ type: "ready", source: "live", costUsd: data.usage?.costUsd });
      try {
        localStorage.setItem(cacheKey, JSON.stringify(data.spec));
      } catch {}
    } catch (e) {
      setStatus({
        type: "error",
        message: e instanceof Error ? e.message : "Network error.",
      });
    }
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-hairline-strong bg-paper px-4 py-3">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl uppercase tracking-[0.02em]">Day One</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-mute sm:inline">
            Generative-UI onboarding
          </span>
        </Link>
        <Button
          variant={apiKey ? "secondary" : "primary"}
          size="sm"
          onClick={() => setKeyDialogOpen(true)}
        >
          <KeyRound className="h-3.5 w-3.5" />
          {apiKey ? "Key connected" : "Bring your own key"}
        </Button>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-8">
        <PromptBar
          draft={draft}
          onDraftChange={setDraft}
          onSubmit={runLive}
          samples={SAMPLES}
          selectedSampleId={selectedSampleId}
          onPickSample={loadSample}
          busy={status.type === "composing"}
        />

        <SourceBanner status={status} />

        {status.type === "composing" ? (
          <Composing />
        ) : status.type === "error" ? (
          <ErrorState
            message={status.message}
            onRetry={() =>
              selectedSampleId ? loadSample(selectedSampleId) : runLive()
            }
          />
        ) : spec ? (
          <GenerativeSurface spec={spec} />
        ) : null}
      </main>

      <ApiKeyDialog
        open={keyDialogOpen}
        onClose={() => setKeyDialogOpen(false)}
        onSave={saveKey}
      />
    </div>
  );
}

function SourceBanner({ status }: { status: Status }) {
  if (status.type !== "ready") return null;
  let text = "";
  if (status.source === "precomputed") {
    text = "Precomputed sample · a real UI spec, rendered with no API call";
  } else if (status.source === "cache") {
    text = "Cached · this prompt was already generated this session";
  } else {
    const cost = status.costUsd ? ` · ~$${status.costUsd.toFixed(4)}` : "";
    text = `Live generation · Claude returned this UI spec just now${cost}`;
  }
  return (
    <div className="flex items-center gap-1.5 border-l-2 border-signal bg-paper-clean px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-mute">
      <Sparkles className="h-3 w-3 text-signal" />
      {text}
    </div>
  );
}

function Composing() {
  return (
    <div className="flex flex-col items-center gap-3 border border-hairline-strong bg-paper-clean py-16">
      <Loader2 className="h-6 w-6 animate-spin text-signal" />
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
        Composing your UI…
      </p>
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 border border-hairline-strong bg-paper-clean px-6 py-14 text-center">
      <AlertCircle className="h-7 w-7 text-signal" />
      <p className="max-w-md text-[15px] leading-relaxed text-ink-soft">{message}</p>
      <Button variant="primary" size="sm" onClick={onRetry}>
        <RotateCw className="h-3.5 w-3.5" /> Retry
      </Button>
    </div>
  );
}
