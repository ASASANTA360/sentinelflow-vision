import { demoBoundary } from "@/lib/shell-data";

export function PerformancePlaceholder() {
  return (
    <section className="rounded-lg border border-white/10 bg-slate-950/70 p-6">
      <h2 className="text-xl font-semibold text-white">Performance</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {["Cerebras latency", "Agent parallelism", "Coordinator time"].map((metric) => (
          <div key={metric} className="rounded border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{metric}</p>
            <p className="mt-3 text-2xl font-semibold text-slate-300">--</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-slate-400">{demoBoundary}</p>
    </section>
  );
}
