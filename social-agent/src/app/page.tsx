import Image from "next/image";
import { Hero } from "@/components/Hero";
import { InsightCard } from "@/components/InsightCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { INSIGHTS } from "@/data/insights";
import type { InsightCategory } from "@/data/insights";

const HIGHLIGHT_REELS = [
  {
    id: "lab-cooling",
    title: "Blueprint Cooling",
    description: "Reusable airflow manifests make AI labs sip water.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "soil-analytics",
    title: "Telemetry Farms",
    description: "Soil carbon data gets dev-grade observability dashboards.",
    image:
      "https://images.unsplash.com/photo-1524592030476-61240123e538?auto=format&fit=crop&w=1200&q=80",
  },
];

const grouped = INSIGHTS.reduce<
  Record<InsightCategory, typeof INSIGHTS[number][]>
>(
  (acc, insight) => {
    acc[insight.category].push(insight);
    return acc;
  },
  {
    research: [],
    market: [],
    playbook: [],
  }
);

const CATEGORY_ORDER: InsightCategory[] = [
  "research",
  "market",
  "playbook",
];

const CATEGORY_COPY: Record<
  InsightCategory,
  { headline: string; kicker: string }
> = {
  research: {
    headline: "Pull from the archives without losing the hook.",
    kicker:
      "Peer-reviewed findings distilled into social-ready narratives and dev analogies.",
  },
  market: {
    headline: "Spot the launch before your roadmap meeting.",
    kicker:
      "Go-to-market snapshots that translate climate products into platform features.",
  },
  playbook: {
    headline: "Copy the field experiments built for momentum.",
    kicker:
      "Real-world delivery loops captured in snackable walkthroughs you can ship tomorrow.",
  },
};

const CATEGORY_LABEL: Record<InsightCategory, string> = {
  research: "Research",
  market: "Market",
  playbook: "Playbook",
};

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-emerald-50 via-white to-sky-50 pb-32 pt-24 text-zinc-900 dark:from-zinc-950 dark:via-zinc-950 dark:to-black dark:text-zinc-100">
      <div className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.25),_transparent_60%)] dark:bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.35),_transparent_60%)]" />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 sm:px-10">
        <Hero />
        <section className="grid gap-8 lg:grid-cols-[2fr,1fr]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2" id="signal-grid">
            {CATEGORY_ORDER.flatMap((category) =>
              grouped[category].map((insight) => (
                <InsightCard key={insight.id} insight={insight} />
              ))
            )}
          </div>
          <div className="flex flex-col gap-6 rounded-[2.5rem] border border-white/40 bg-white/60 p-8 shadow-2xl shadow-emerald-200/40 backdrop-blur-lg dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-emerald-500/10">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-600/90 dark:text-emerald-300">
              Focus Frames
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-300">
              Visual anchors your social team can drop directly into posts.
              Every frame highlights how builders can act today.
            </p>
            <div className="flex flex-col gap-4">
              {HIGHLIGHT_REELS.map((reel) => (
                <div
                  key={reel.id}
                  className="relative overflow-hidden rounded-3xl"
                >
                  <Image
                    src={reel.image}
                    alt={reel.title}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
                      Spotlight
                    </span>
                    <h3 className="text-2xl font-semibold text-white">
                      {reel.title}
                    </h3>
                    <p className="text-sm text-emerald-100">{reel.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="grid gap-8 rounded-3xl border border-white/40 bg-white/80 p-10 shadow-2xl shadow-emerald-200/40 backdrop-blur-lg dark:border-white/10 dark:bg-zinc-900/70">
          <div className="grid gap-8 md:grid-cols-3">
            {CATEGORY_ORDER.map((category) => (
              <div
                key={category}
                className="flex flex-col gap-4 rounded-3xl border border-emerald-100/70 bg-emerald-50/60 p-6 shadow-md shadow-emerald-200/40 dark:border-emerald-500/20 dark:bg-emerald-500/5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600/80 dark:text-emerald-300">
                  {CATEGORY_LABEL[category]}
                </p>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  {CATEGORY_COPY[category].headline}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  {CATEGORY_COPY[category].kicker}
                </p>
              </div>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-sky-200/70 bg-sky-50/70 p-6 text-sm text-sky-800 shadow-md shadow-sky-200/40 dark:border-sky-500/20 dark:bg-sky-900/30 dark:text-sky-200">
              <p className="font-semibold uppercase tracking-[0.3em] text-sky-600/70 dark:text-sky-300">
                Social Scripts
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                <li>• 60-second carousels with data-backed hero frames.</li>
                <li>• Developer-ready analogies that translate climate wins.</li>
                <li>• Calls-to-action tied to shippable features, not slogans.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-emerald-200/70 bg-emerald-50/70 p-6 text-sm text-emerald-800 shadow-md shadow-emerald-200/40 dark:border-emerald-500/20 dark:bg-emerald-900/30 dark:text-emerald-200">
              <p className="font-semibold uppercase tracking-[0.3em] text-emerald-600/70 dark:text-emerald-300">
                Distribution Cheatcodes
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                <li>• Threads built around cliffhanger statistics from archives.</li>
                <li>• Short-form scripts with before/after imagery.</li>
                <li>• LinkedIn-first templates that end with developer callouts.</li>
              </ul>
            </div>
          </div>
        </section>
        <NewsletterForm />
      </main>
    </div>
  );
}
