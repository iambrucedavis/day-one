"use client";

import * as React from "react";
import { Key, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (key: string) => void;
}

export function ApiKeyDialog({ open, onClose, onSave }: Props) {
  const [value, setValue] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  if (!open) return null;
  const valid = value.startsWith("sk-");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Anthropic API key"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md border-2 border-ink bg-paper-clean shadow-hard-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-hairline-strong px-5 py-3">
          <div className="flex items-center gap-2">
            <Key className="h-4 w-4 text-signal" />
            <h2 className="font-display text-xl uppercase leading-none">Bring your own key</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1 text-mute hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-5">
          <p className="mb-4 text-[14px] leading-relaxed text-ink-soft">
            Paste an Anthropic API key to generate UI live from your own prompts. The key is held
            in <code className="font-mono text-[12px]">sessionStorage</code> for this tab only —
            never sent anywhere but Anthropic, never persisted. Closing the tab clears it. The five
            sample prompts need no key.
          </p>
          <input
            ref={inputRef}
            type="password"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && valid) onSave(value);
            }}
            placeholder="sk-ant-..."
            className="mb-3 w-full border border-hairline-strong bg-paper px-3 py-2 font-mono text-[13px] focus:border-signal focus:outline-none"
            aria-label="Anthropic API key"
          />
          <div className="flex items-center justify-between gap-2">
            <a
              href="https://console.anthropic.com/settings/keys"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-mute hover:text-signal"
            >
              Get a key →
            </a>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={!valid}
                onClick={() => onSave(value)}
              >
                Save key
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
