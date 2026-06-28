import { PageShell } from "@/components/PageShell";
import { plannedAgents } from "@/lib/shell-data";

export default function AboutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-5 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
          Demo shell — analysis starts during hackathon.
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-white">About SentinelFlow Vision</h1>
        <p className="mt-5 text-base leading-8 text-slate-300">
          SentinelFlow Vision is prepared as a premium pre-hackathon scaffold for a multi-agent, multimodal incident-command platform. During the hackathon, the primary model target is Cerebras gemma-4-31b through the Cerebras Inference API.
        </p>
        <div className="mt-10 grid gap-4">
          {plannedAgents.map((agent) => (
            <article key={agent.name} className="rounded-lg border border-white/10 bg-slate-950/70 p-5">
              <h2 className="text-lg font-semibold text-white">{agent.name}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{agent.role}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
