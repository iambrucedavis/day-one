import { NextRequest } from "next/server";
import { makeClient, generateUISpec, humanizeError } from "@/lib/claude";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Live generation endpoint.
 *
 * The user pastes their Anthropic API key in the UI; it rides in the
 * x-anthropic-key header on this single request and is never persisted
 * server-side. No env-var fallback — missing key is a 401.
 *
 * Returns JSON: { spec, usage } on success, { error } otherwise.
 */
export async function POST(req: NextRequest) {
  const apiKey = req.headers.get("x-anthropic-key");
  if (!apiKey) return json({ error: "Missing x-anthropic-key header." }, 401);

  let body: { utterance?: string };
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON body." }, 400);
  }

  const utterance = (body.utterance ?? "").trim();
  if (!utterance) return json({ error: "Empty request." }, 400);
  if (utterance.length > 2000) {
    return json({ error: "Request too long (max 2000 characters)." }, 400);
  }

  let client;
  try {
    client = makeClient(apiKey);
  } catch {
    return json({ error: "Invalid API key format — it must start with 'sk-'." }, 401);
  }

  try {
    const { spec, usage } = await generateUISpec(client, utterance);
    return json({ spec, usage });
  } catch (e) {
    const raw = e instanceof Error ? e.message : "Unknown error";
    return json({ error: humanizeError(raw) }, 502);
  }
}

function json(obj: unknown, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json" },
  });
}
