import Image from "next/image";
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
        <section className="premium-card static-screen mt-10 overflow-hidden rounded-lg">
          <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Planned architecture</h2>
              <p className="mt-1 text-sm text-slate-400">
                Static architecture preview. Model and agent layer are implemented during hackathon.
              </p>
            </div>
            <span className="rounded border border-cyan-300/20 bg-cyan-300/[0.055] px-3 py-2 text-xs text-cyan-50">
              Static documentation asset
            </span>
          </div>
          <div className="bg-slate-950/55 p-3 sm:p-5">
            <Image
              src="/architecture/sentinelflow-vision-planned-architecture.svg"
              alt="Planned SentinelFlow Vision architecture diagram"
              width={1440}
              height={920}
              className="h-auto w-full rounded border border-white/10 shadow-2xl shadow-black/30"
              priority
            />
          </div>
        </section>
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
