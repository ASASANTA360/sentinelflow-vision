import { AgentStatusCards } from "@/components/AgentStatusCards";
import { EvidenceCards } from "@/components/EvidenceCards";
import { Hero } from "@/components/Hero";
import { PageShell } from "@/components/PageShell";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-white">Prepared evidence lanes</h2>
          <p className="mt-2 text-sm text-slate-400">Demo shell — analysis starts during hackathon.</p>
        </div>
        <EvidenceCards />
        <div className="mb-6 mt-12">
          <h2 className="text-2xl font-semibold text-white">Planned agent bench</h2>
          <p className="mt-2 text-sm text-slate-400">Demo shell — analysis starts during hackathon.</p>
        </div>
        <AgentStatusCards />
      </section>
    </PageShell>
  );
}
