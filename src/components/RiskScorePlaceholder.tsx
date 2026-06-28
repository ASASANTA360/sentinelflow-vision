import { demoBoundary } from "@/lib/shell-data";

export function RiskScorePlaceholder() {
  return (
    <section className="rounded-lg border border-white/10 bg-slate-950/70 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Risk score</h2>
          <p className="mt-2 text-sm text-slate-400">{demoBoundary}</p>
        </div>
        <span className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300">
          --
        </span>
      </div>
      <div className="mt-6 h-3 rounded bg-slate-800">
        <div className="h-3 w-0 rounded bg-cyan-300" />
      </div>
    </section>
  );
}
