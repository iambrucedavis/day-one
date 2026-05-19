import Anthropic from "@anthropic-ai/sdk";
import {
  GENERATE_UI_SYSTEM,
  GENERATE_UI_TOOL_NAME,
  GENERATE_UI_TOOL_DESCRIPTION,
} from "./prompts/generateUI";
import { UISpec, UISpecJsonSchema } from "./schemas";

/**
 * One model, one job: turn an utterance into a UI spec.
 * Sonnet, tool-use forced, prompt cache on the system prompt. Non-streaming —
 * the spec is small and atomic, so there's nothing to stream.
 */
export const SONNET_MODEL = "claude-sonnet-4-6";
export const GENERATE_MAX_TOKENS = 2048;

export function makeClient(apiKey: string) {
  if (!apiKey || !apiKey.startsWith("sk-")) {
    throw new Error("Anthropic API key required (must start with 'sk-').");
  }
  return new Anthropic({ apiKey });
}

/** Approximate USD cost at Sonnet 4.6 list prices — for the in-app cost line only. */
export function estimateCostUsd(usage: {
  input_tokens: number;
  output_tokens: number;
  cache_read_input_tokens?: number | null;
  cache_creation_input_tokens?: number | null;
}): number {
  const inRate = 3 / 1_000_000;
  const outRate = 15 / 1_000_000;
  return (
    usage.input_tokens * inRate +
    usage.output_tokens * outRate +
    (usage.cache_read_input_tokens ?? 0) * inRate * 0.1 +
    (usage.cache_creation_input_tokens ?? 0) * inRate * 1.25
  );
}

export interface GenerateResult {
  spec: UISpec;
  usage: { inputTokens: number; outputTokens: number; costUsd: number };
}

/**
 * Generate a UI spec from a plain-language onboarding request.
 * Tool-use forcing guarantees JSON shape; UISpec.safeParse enforces the
 * per-block contract. Throws with an actionable message on failure.
 */
export async function generateUISpec(
  client: Anthropic,
  utterance: string
): Promise<GenerateResult> {
  const res = await client.messages.create({
    model: SONNET_MODEL,
    max_tokens: GENERATE_MAX_TOKENS,
    system: [
      {
        type: "text",
        text: GENERATE_UI_SYSTEM,
        cache_control: { type: "ephemeral" },
      },
    ],
    tools: [
      {
        name: GENERATE_UI_TOOL_NAME,
        description: GENERATE_UI_TOOL_DESCRIPTION,
        input_schema: UISpecJsonSchema as unknown as Anthropic.Tool.InputSchema,
      },
    ],
    tool_choice: { type: "tool", name: GENERATE_UI_TOOL_NAME },
    messages: [{ role: "user", content: `New hire request:\n\n${utterance}` }],
  });

  const tool = res.content.find((c) => c.type === "tool_use");
  if (!tool || tool.type !== "tool_use") {
    throw new Error("Model returned no tool_use block.");
  }

  const parsed = UISpec.safeParse(tool.input);
  if (!parsed.success) {
    throw new Error(`Schema validation failed: ${parsed.error.issues[0]?.message ?? "unknown"}`);
  }

  const u = res.usage;
  console.log(
    `[CLAUDE-BILL] generate_ui model=${SONNET_MODEL} input=${u.input_tokens} output=${u.output_tokens}`
  );

  return {
    spec: parsed.data,
    usage: {
      inputTokens: u.input_tokens,
      outputTokens: u.output_tokens,
      costUsd: estimateCostUsd(u),
    },
  };
}

/** Translate raw Anthropic SDK errors into messages a user can act on. */
export function humanizeError(raw: string): string {
  if (/401|invalid x-api-key|authentication_error/i.test(raw)) {
    return "Anthropic rejected the API key. Double-check it on console.anthropic.com and try again.";
  }
  if (/429|rate_limit|too many requests/i.test(raw)) {
    return "Anthropic rate-limited the request. Wait a moment and retry.";
  }
  if (/insufficient_quota|credit balance|billing/i.test(raw)) {
    return "Your Anthropic account has insufficient credits. Top up the balance and retry.";
  }
  if (/overloaded|503|529/i.test(raw)) {
    return "Anthropic is temporarily overloaded. Wait a few seconds and retry.";
  }
  if (/network|fetch failed|ECONNRESET|ETIMEDOUT/i.test(raw)) {
    return "Network error reaching Anthropic. Check your connection and retry.";
  }
  if (/Schema validation failed/i.test(raw)) {
    return "The model's output didn't match the UI schema — usually a transient hiccup. Try once more, or load a sample prompt.";
  }
  return raw.length > 240 ? raw.slice(0, 240) + "…" : raw;
}
