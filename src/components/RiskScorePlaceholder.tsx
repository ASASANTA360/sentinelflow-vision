import { demoBoundary } from "@/lib/shell-data";

export function RiskScorePlaceholder() {
  return (
    <section className="premium-card rounded-lg p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Risk score</h2>
          <p className="mt-2 text-sm text-slate-400">{demoBoundary}</p>
        </div>
        <span className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300">
          --
        </span>
      </div>
      <div className="mt-6 h-3 rounded bg-slate-800 shadow-inner shadow-black/30">
        <div className="h-3 w-0 rounded bg-cyan-300" />
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.18em] text-slate-500">
        Awaiting hackathon inference
      </p>
    </section>
  );
}
