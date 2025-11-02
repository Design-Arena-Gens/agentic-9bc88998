export function NewsletterForm() {
  return (
    <section
      id="newsletter"
      className="relative overflow-hidden rounded-3xl border border-emerald-200/60 bg-gradient-to-br from-white via-emerald-50 to-sky-50 p-12 shadow-xl shadow-emerald-200/40 dark:border-emerald-400/20 dark:from-zinc-950 dark:via-emerald-900/20 dark:to-sky-900/20"
    >
      <div className="absolute -left-16 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-emerald-200/60 blur-3xl dark:bg-emerald-500/20" />
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-200/50 blur-2xl dark:bg-sky-500/20" />
      <div className="relative flex flex-col gap-6">
        <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-600/90 dark:text-emerald-300">
          Drop-In Fuel
        </p>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
          Get daily sustainability hooks robbed straight from research labs and
          market launches.
        </h2>
        <p className="max-w-xl text-sm text-zinc-600 dark:text-zinc-300">
          Fast, visual, developer-first. Plug our RSS into your social scheduler
          or drop the digest inside your internal dev updates. We only ship
          signal, never fluff.
        </p>
        <form className="flex flex-col gap-4 sm:flex-row">
          <input
            type="email"
            required
            placeholder="you@product.co"
            className="w-full rounded-full border border-emerald-200/80 bg-white/70 px-6 py-3 text-sm text-zinc-700 shadow-inner shadow-emerald-200/40 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200/60 dark:border-emerald-500/40 dark:bg-zinc-900/60 dark:text-zinc-200 dark:shadow-none dark:focus:ring-emerald-500/20"
          />
          <button
            type="submit"
            className="rounded-full bg-emerald-600 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-emerald-400/30 transition hover:bg-emerald-500"
          >
            Subscribe
          </button>
        </form>
        <p className="text-xs uppercase tracking-wide text-emerald-600/70 dark:text-emerald-300/80">
          Bonus: open graph images ready for socials in every drop.
        </p>
      </div>
    </section>
  );
}
