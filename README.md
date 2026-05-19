# Day One

A conversational **generative-UI** demo. You type a plain-language request; Claude returns
*structured data*; the app dynamically renders the right *interactive* onboarding component —
a profile wizard, a progress ring, a benefits selector, a checklist, a team card, a schedule —
not a chat transcript.

The use case is a Workday-style **new-hire onboarding** experience for a fictional company
(Northwind). Ask *"I'm starting Monday, help me get set up"* and the onboarding UI assembles
itself.

## How it works

```
utterance → Claude (tool-use forced) → UI spec (typed JSON) → Zod validation → component registry → interactive React UI
```

The UI spec is an ordered array of typed blocks `{ type, props }`. Zod validates it at runtime
(the TypeScript-native equivalent of Pydantic). A renderer switches on `block.type` and mounts
the matching interactive component — zero hardcoded screens.

## Two demo modes

- **Precomputed samples** — five example prompts ship with their UI specs baked in, so the demo
  works instantly with no API key.
- **Bring your own key** — paste an Anthropic API key and type any request for live generation.
  The key is held in `sessionStorage` for the tab only — never persisted server-side.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3002
```

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind 4 · `@anthropic-ai/sdk` (Claude Sonnet) · Zod ·
Framer Motion.

Built by Bruce Davis — [iambrucedavis.com](https://iambrucedavis.com)
