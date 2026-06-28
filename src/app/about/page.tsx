import { PageShell } from "@/components/PageShell";
import { demoBoundary, plannedAgents } from "@/lib/shell-data";

export default function AboutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-5 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
          {demoBoundary}
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-white">About SentinelFlow Vision</h1>
        <p className="mt-5 text-base leading-8 text-slate-300">
          SentinelFlow Vision is prepared as a premium pre-hackathon scaffold for a multi-agent, multimodal incident-command platform. During the hackathon, the primary model target is Cerebras gemma-4-31b through the Cerebras Inference API.
        </p>
        <div className="mt-10 grid gap-4">
          {plannedAgents.map((agent) => (
            <article key={agent.name} className="premium-card rounded-lg p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded border border-white/10 bg-white/[0.045] text-xs font-bold text-cyan-50">
                  {agent.icon}
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-white">{agent.name}</h2>
                  <p className="text-xs text-slate-500">{agent.status}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-400">{agent.role}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
