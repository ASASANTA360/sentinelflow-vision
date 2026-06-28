import Image from "next/image";
import { EvidenceCards } from "@/components/EvidenceCards";
import { PageShell } from "@/components/PageShell";
import { RiskScorePlaceholder } from "@/components/RiskScorePlaceholder";
import { UploadAreaShell } from "@/components/UploadAreaShell";
import { demoBoundary } from "@/lib/shell-data";

export default function AnalyzePage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
            {demoBoundary}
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
        <section className="premium-card static-screen mt-8 overflow-hidden rounded-lg">
          <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Prepared evidence preview</h2>
              <p className="mt-1 text-sm text-slate-400">
                Existing phishing placeholder SVG staged for the live build.
              </p>
            </div>
            <span className="status-pulse rounded border border-cyan-300/20 bg-cyan-300/[0.055] px-3 py-2 text-xs text-cyan-50">
              Awaiting hackathon inference
            </span>
          </div>
          <div className="bg-slate-950/55 p-4 sm:p-6">
            <Image
              src="/evidence/sample-phishing-placeholder.svg"
              alt="Static phishing evidence placeholder prepared for live build"
              width={1200}
              height={760}
              className="h-auto w-full rounded border border-white/10 shadow-2xl shadow-black/30"
              priority
            />
          </div>
        </section>
        <div className="mt-8">
          <EvidenceCards />
        </div>
      </section>
    </PageShell>
  );
}
