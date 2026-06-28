import { plannedAgents } from "@/lib/shell-data";

export function AgentStatusCards() {
  return (
    <section className="grid gap-4 lg:grid-cols-5">
      {plannedAgents.map((agent) => (
        <article key={agent.name} className="rounded-lg border border-white/10 bg-slate-950/70 p-5">
          <div className="mb-4 h-1.5 rounded bg-gradient-to-r from-cyan-300/80 via-slate-500/35 to-red-300/60" />
          <h3 className="text-sm font-semibold text-white">{agent.name}</h3>
          <p className="mt-3 min-h-24 text-sm leading-6 text-slate-400">{agent.role}</p>
          <p className="mt-4 rounded border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-xs text-amber-100">
            {agent.status}
          </p>
        </article>
      ))}
    </section>
  );
}
