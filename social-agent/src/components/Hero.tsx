import Link from "next/link";
import { SignalTicker } from "./SignalTicker";

const SIGNALS = [
  {
    label: "Prototype",
    detail: "AI cooling YAML merges cut water waste by 61%",
    tone: "positive" as const,
  },
  {
    label: "Launchpad",
    detail: "Stripe Climate API adds verified soil carbon splits",
    tone: "neutral" as const,
  },
  {
    label: "Field Note",
    detail: "Installer co-planning UX lifts heat pump approvals 22%",
    tone: "positive" as const,
  },
  {
    label: "Watch",
    detail: "Microgrid feature flags prevent three NYC brownouts",
    tone: "warning" as const,
  },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-[3rem] border border-white/40 bg-gradient-to-br from-emerald-100 via-white to-sky-50 p-10 shadow-2xl shadow-emerald-200/40 dark:border-white/10 dark:from-emerald-900/40 dark:via-zinc-950 dark:to-sky-900/30">
      <div className="absolute -left-40 -top-40 h-72 w-72 rounded-full bg-emerald-300/40 blur-3xl dark:bg-emerald-500/20" />
      <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-sky-300/40 blur-3xl dark:bg-sky-500/20" />
      <div className="relative flex flex-col gap-10">
        <SignalTicker signals={SIGNALS} />
        <header className="max-w-3xl space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-600/80 dark:text-emerald-300">
            Social Media Agent · Sustainability Intelligence
          </p>
          <h1 className="text-4xl font-bold leading-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
            Hook attention with evidence-backed sustainability stories built for
            builders.
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300">
            We mine research archives, track market launches, and translate
            climate action into developer-sized playbooks. Every insight is
            small, precise, and wired with imagery that sticks.
          </p>
        </header>
        <div className="flex flex-wrap gap-4 text-sm font-semibold">
          <Link
            href="#signal-grid"
            className="rounded-full bg-emerald-600 px-6 py-3 text-white shadow-lg shadow-emerald-400/30 transition hover:bg-emerald-500"
          >
            Browse Today&apos;s Signals
          </Link>
          <Link
            href="#newsletter"
            className="rounded-full border border-emerald-300 px-6 py-3 text-emerald-700 transition hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-500/40 dark:text-emerald-200 dark:hover:bg-emerald-500/10"
          >
            Automate Your Sustainability Feed
          </Link>
        </div>
      </div>
    </section>
  );
}
