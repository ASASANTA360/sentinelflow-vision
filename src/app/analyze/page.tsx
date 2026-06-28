import { EvidenceCards } from "@/components/EvidenceCards";
import { PageShell } from "@/components/PageShell";
import { RiskScorePlaceholder } from "@/components/RiskScorePlaceholder";
import { UploadAreaShell } from "@/components/UploadAreaShell";

export default function AnalyzePage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
            Demo shell — analysis starts during hackathon.
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-white">Analysis intake</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
            Static intake surface for future phishing screenshots, key video frames, analyst text, and physical-event context.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <UploadAreaShell />
          <RiskScorePlaceholder />
        </div>
        <div className="mt-8">
          <EvidenceCards />
        </div>
      </section>
    </PageShell>
  );
}
