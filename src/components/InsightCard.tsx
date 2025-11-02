import Image from "next/image";
import Link from "next/link";
import { CategoryBadge } from "./CategoryBadge";
import type { Insight } from "@/data/insights";

type Props = {
  insight: Insight;
};

export function InsightCard({ insight }: Props) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/40 bg-white/60 backdrop-blur-md transition hover:-translate-y-1 hover:border-white/70 hover:shadow-2xl hover:shadow-emerald-200/30 dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-white/20 dark:hover:shadow-emerald-400/10">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={insight.image.src}
          alt={insight.image.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/10" />
        <div className="absolute bottom-4 left-4">
          <CategoryBadge category={insight.category} />
        </div>
      </div>
      <div className="flex flex-col gap-4 p-6">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {insight.hook}
        </p>
        <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          {insight.title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {insight.summary}
        </p>
        <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 ring-1 ring-inset ring-emerald-500/20 dark:bg-emerald-400/10 dark:text-emerald-200 dark:ring-emerald-400/40">
          {insight.action}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs uppercase tracking-wide text-zinc-400">
          <div className="flex flex-wrap gap-2">
            {insight.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-zinc-200 px-3 py-1 text-[11px] font-semibold text-zinc-500 transition group-hover:border-zinc-300 dark:border-zinc-700 dark:text-zinc-400"
              >
                #{tag}
              </span>
            ))}
          </div>
          <Link
            href={insight.source.url}
            className="font-semibold text-emerald-600 transition hover:text-emerald-700 dark:text-emerald-300 dark:hover:text-emerald-200"
            target="_blank"
          >
            {insight.source.name} · {insight.source.year}
          </Link>
        </div>
      </div>
      <p className="px-6 pb-6 text-[11px] uppercase tracking-wide text-zinc-400">
        Photo: {insight.image.credit}
      </p>
    </article>
  );
}
