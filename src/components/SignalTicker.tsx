type Signal = {
  label: string;
  detail: string;
  tone: "positive" | "neutral" | "warning";
};

type Props = {
  signals: Signal[];
};

const COLORS: Record<Signal["tone"], string> = {
  positive: "border-emerald-400/60 text-emerald-600 dark:text-emerald-300",
  neutral: "border-sky-400/60 text-sky-600 dark:text-sky-300",
  warning: "border-amber-400/60 text-amber-500 dark:text-amber-300",
};

export function SignalTicker({ signals }: Props) {
  return (
    <div className="overflow-hidden rounded-full border border-zinc-100 bg-white/80 shadow-lg shadow-emerald-200/20 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/70">
      <div className="flex animate-[ticker_30s_linear_infinite] min-w-max">
        {[...signals, ...signals].map((signal, index) => (
          <div
            key={`${signal.label}-${index}`}
            className={`mx-4 flex shrink-0 items-center gap-3 border-l px-4 py-3 text-sm font-semibold uppercase tracking-wide first:border-none ${COLORS[signal.tone]}`}
          >
            <span className="rounded-full bg-black/5 px-2 py-1 text-[10px] text-black/70 dark:bg-white/10 dark:text-white/80">
              {signal.label}
            </span>
            <span className="text-zinc-600 dark:text-zinc-300">
              {signal.detail}
            </span>
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes ticker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
