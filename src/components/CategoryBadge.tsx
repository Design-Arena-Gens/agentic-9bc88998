type Props = {
  category: "research" | "market" | "playbook";
};

const LABELS: Record<Props["category"], string> = {
  research: "Research Signal",
  market: "Market Pulse",
  playbook: "Field Playbook",
};

const COLORS: Record<Props["category"], string> = {
  research: "from-emerald-400/20 via-emerald-400/30 to-emerald-500/40 text-emerald-700",
  market: "from-sky-400/20 via-sky-400/30 to-sky-500/40 text-sky-700",
  playbook: "from-amber-400/20 via-amber-400/30 to-amber-500/40 text-amber-700",
};

export function CategoryBadge({ category }: Props) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold uppercase tracking-wide shadow-[0_0_0_1px_rgba(255,255,255,0.6)] ${COLORS[category]}`}
    >
      {LABELS[category]}
    </span>
  );
}
