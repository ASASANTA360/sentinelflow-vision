import Image from "next/image";
import { EvidenceCards } from "@/components/EvidenceCards";
import { PageShell } from "@/components/PageShell";
import { RiskScorePlaceholder } from "@/components/RiskScorePlaceholder";
import { UploadAreaShell } from "@/components/UploadAreaShell";
import { demoBoundary } from "@/lib/shell-data";

const preparedImageEvidence = [
  {
    title: "Training phishing screenshot",
    src: "/evidence/northstar-training-phishing.svg",
    alt: "Simulated security training phishing screenshot",
    description: "Static demo material. Awaiting hackathon inference.",
    width: 1200,
    height: 760,
  },
  {
    title: "Video key frame 01",
    src: "/evidence/video-keyframes/frame-01.svg",
    alt: "Simulated CCTV frame 01",
    description: "Static demo material. Awaiting hackathon inference.",
    width: 960,
    height: 540,
  },
  {
    title: "Video key frame 02",
    src: "/evidence/video-keyframes/frame-02.svg",
    alt: "Simulated CCTV frame 02",
    description: "Static demo material. Awaiting hackathon inference.",
    width: 960,
    height: 540,
  },
  {
    title: "Video key frame 03",
    src: "/evidence/video-keyframes/frame-03.svg",
    alt: "Simulated CCTV frame 03",
    description: "Static demo material. Awaiting hackathon inference.",
    width: 960,
    height: 540,
  },
];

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
        <section className="premium-card mt-8 overflow-hidden rounded-lg">
          <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Prepared evidence gallery</h2>
              <p className="mt-1 text-sm text-slate-400">
                Static safe demo assets only. No files are uploaded, processed, scored, or analyzed in this scaffold.
              </p>
            </div>
            <span className="status-pulse rounded border border-cyan-300/20 bg-cyan-300/[0.055] px-3 py-2 text-xs text-cyan-50">
              Awaiting hackathon inference
            </span>
          </div>
          <div className="grid gap-4 bg-slate-950/55 p-4 sm:p-6 lg:grid-cols-2">
            {preparedImageEvidence.map((item) => (
              <article key={item.src} className="overflow-hidden rounded border border-white/10 bg-white/[0.03]">
                <div className="border-b border-white/10 px-4 py-3">
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{item.description}</p>
                </div>
                <div className="p-3">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="h-auto w-full rounded border border-white/10"
                    priority={item.src.includes("northstar")}
                  />
                </div>
              </article>
            ))}
            <article className="rounded border border-white/10 bg-white/[0.03] p-4 lg:col-span-2">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white">Simulated badge telemetry</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Static demo material. Awaiting hackathon inference.
                  </p>
                </div>
                <span className="rounded border border-amber-300/20 bg-amber-300/[0.08] px-3 py-2 text-xs text-amber-100">
                  Not a real access-control integration
                </span>
              </div>
              <pre className="mt-4 overflow-x-auto rounded border border-white/10 bg-slate-950/80 p-4 text-xs leading-6 text-slate-300">
{`{
  "simulationNotice": "SIMULATED SECURITY TRAINING DATA ONLY.",
  "scenarioName": "The Northstar Badge Incident",
  "source": "northstar-demo.invalid simulated badge log",
  "events": [
    { "time": "09:13", "door": "Main Lobby Turnstile", "result": "granted" },
    { "time": "09:16", "door": "Engineering Corridor", "result": "granted" },
    { "time": "09:19", "door": "Server Room Antechamber", "result": "denied" }
  ]
}`}
              </pre>
            </article>
          </div>
        </section>
        <div className="mt-8">
          <EvidenceCards />
        </div>
      </section>
    </PageShell>
  );
}
