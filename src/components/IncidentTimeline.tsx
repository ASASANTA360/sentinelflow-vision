import { demoBoundary } from "@/lib/shell-data";

export function IncidentTimeline() {
  return (
    <section className="rounded-lg border border-white/10 bg-slate-950/70 p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Incident timeline</h2>
        <span className="text-xs text-slate-500">Empty</span>
      </div>
      <div className="rounded border border-white/10 bg-white/[0.03] p-6 text-sm leading-6 text-slate-400">
        {demoBoundary} Timeline events, analyst actions, and coordinator decisions will be recorded during the live build.
      </div>
    </section>
  );
}
