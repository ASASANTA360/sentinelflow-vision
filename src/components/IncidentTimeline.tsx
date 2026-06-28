import { demoBoundary } from "@/lib/shell-data";

export function IncidentTimeline() {
  const timelineShell = [
    {
      label: "Intake armed",
      detail: "Prepared for live build evidence capture.",
    },
    {
      label: "Inference standby",
      detail: "Awaiting hackathon inference before events are generated.",
    },
    {
      label: "Coordinator log",
      detail: "No recommendations or actions are produced in this scaffold.",
    },
  ];

  return (
    <section className="premium-card rounded-lg p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Incident timeline</h2>
        <span className="text-xs text-slate-500">Prepared shell</span>
      </div>
      <div className="grid gap-3">
        {timelineShell.map((entry, index) => (
          <div key={entry.label} className="rounded border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-start gap-3">
              <span className="status-pulse mt-1 text-xs text-cyan-100">T+0{index}</span>
              <div>
                <p className="text-sm font-semibold text-slate-200">{entry.label}</p>
                <p className="mt-1 text-sm leading-6 text-slate-400">{entry.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-400">
        {demoBoundary} Timeline events, analyst actions, and coordinator decisions will be recorded during the live build.
      </p>
    </section>
  );
}
