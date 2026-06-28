import { plannedAgents } from "@/lib/shell-data";

export function AgentStatusCards() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {plannedAgents.map((agent) => (
        <article key={agent.name} className="premium-card group rounded-lg p-5">
          <div className={`mb-5 h-1.5 rounded bg-gradient-to-r ${agent.accentClass}`} />
          <div className="mb-5 flex items-center justify-between gap-3">
            <span className="flex size-11 items-center justify-center rounded border border-white/10 bg-white/[0.045] text-xs font-bold text-cyan-50 shadow-inner shadow-white/5 transition group-hover:border-cyan-300/30">
              {agent.icon}
            </span>
            <span className="rounded border border-white/10 bg-slate-950/55 px-2.5 py-1 text-xs text-slate-400">
              {agent.lane}
            </span>
          </div>
          <h3 className="text-sm font-semibold text-white">{agent.name}</h3>
          <p className="mt-3 min-h-24 text-sm leading-6 text-slate-400">{agent.role}</p>
          <p className="status-pulse mt-4 rounded border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-xs text-amber-100">
            {agent.status}
          </p>
        </article>
      ))}
    </section>
  );
}
