import { AgentStatusCards } from "@/components/AgentStatusCards";
import { IncidentTimeline } from "@/components/IncidentTimeline";
import { PageShell } from "@/components/PageShell";
import { PerformancePlaceholder } from "@/components/PerformancePlaceholder";
import { RiskScorePlaceholder } from "@/components/RiskScorePlaceholder";
import { demoBoundary } from "@/lib/shell-data";

export default function CommandCenterPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
            {demoBoundary}
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Command center</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
            Static operational shell for the live build. No agent output, scoring, or incident recommendation is generated here.
          </p>
        </div>
        <AgentStatusCards />
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <RiskScorePlaceholder />
          <PerformancePlaceholder />
        </div>
        <div className="mt-8">
          <IncidentTimeline />
        </div>
      </section>
    </PageShell>
  );
}
