import Link from "next/link";

const STEPS = [
  {
    n: "01",
    title: "You ask",
    body: "A new hire types a plain-language request — “I'm starting Monday, help me get set up.” No menus, no forms to find.",
  },
  {
    n: "02",
    title: "Claude returns a UI spec",
    body: "Tool-use forcing makes the model return structured data — an ordered list of typed UI blocks. Zod validates every block before anything renders.",
  },
  {
    n: "03",
    title: "The surface renders",
    body: "A component registry maps each block type to a real, interactive React component. Zero hardcoded screens — the spec drives the whole UI.",
  },
];

const COMPONENTS = [
  { name: "Profile wizard", body: "A multi-step setup form with live progress." },
  { name: "Progress ring", body: "An onboarding completion ring you can advance." },
  { name: "Benefits selector", body: "Pickable plan cards with a live cost summary." },
  { name: "Equipment checklist", body: "A checkable IT and access setup list." },
  { name: "Team card", body: "Your manager, teammates, and an org snippet." },
  { name: "Schedule timeline", body: "Day tabs with a per-day event timeline." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <nav className="flex items-center justify-between border-b border-hairline-strong px-4 py-3 sm:px-8">
        <span className="font-display text-xl uppercase tracking-[0.02em]">Day One</span>
        <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.12em]">
          <a
            href="https://iambrucedavis.com"
            className="text-mute transition-colors hover:text-ink"
          >
            Portfolio
          </a>
          <Link href="/playground" className="text-ink hover:text-signal">
            Open demo →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="border-b border-hairline-strong px-4 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
            Generative UI · Onboarding
          </div>
          <h1 className="font-display text-[clamp(44px,9vw,96px)] uppercase leading-[0.92] tracking-[0.005em]">
            Type a sentence.
            <br />
            Get an interface.
          </h1>
          <p className="mt-7 max-w-xl font-serif text-[19px] leading-relaxed text-ink-soft">
            Day One is a conversational onboarding experience. You ask in plain language; Claude
            returns <em>structured data</em>; the app draws the right interactive component — a
            wizard, a progress ring, a checklist — not a chat reply.
          </p>
          <Link
            href="/playground"
            className="mt-9 inline-flex items-center gap-2 border-2 border-ink bg-ink px-7 py-4 font-mono text-[13px] font-bold uppercase tracking-[0.12em] text-paper shadow-hard transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-signal"
          >
            Open the demo →
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-hairline-strong px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-2 font-display text-3xl uppercase leading-none">How it works</h2>
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.12em] text-mute">
            utterance → structured UI spec → rendered components
          </p>
          <div className="grid gap-px bg-hairline-strong sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="bg-paper-clean p-5">
                <div className="font-display text-2xl text-signal">{s.n}</div>
                <h3 className="mt-1 font-display text-lg uppercase leading-tight">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Components */}
      <section className="border-b border-hairline-strong px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-2 font-display text-3xl uppercase leading-none">Six components</h2>
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.12em] text-mute">
            every block type the model can assemble
          </p>
          <div className="grid gap-px bg-hairline-strong sm:grid-cols-2">
            {COMPONENTS.map((c) => (
              <div key={c.name} className="bg-paper-clean p-5">
                <h3 className="font-display text-lg uppercase leading-tight">{c.name}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="px-4 py-10 sm:px-8">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
          <span>Day One · Built by Bruce Davis · 2026</span>
          <a href="https://iambrucedavis.com" className="hover:text-signal">
            iambrucedavis.com
          </a>
        </div>
      </footer>
    </div>
  );
}
