import Link from "next/link";
import { demoBoundary } from "@/lib/shell-data";

export function Hero() {
  const commandStages = [
    "Evidence intake",
    "Agent preparation",
    "Coordinator review",
    "Executive briefing",
  ];

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:min-h-[calc(100vh-4.5rem)] lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-14">
      <div className="flex flex-col justify-center">
        <p className="mb-5 w-fit rounded border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-100 shadow-lg shadow-cyan-950/25">
          {demoBoundary}
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-white md:text-7xl">
          SentinelFlow Vision
        </h1>
        <p className="mt-5 max-w-3xl text-2xl font-semibold leading-snug text-cyan-50/95 md:text-3xl">
          Multimodal Incident Command
        </p>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
          A premium pre-hackathon shell for a multi-agent, multimodal incident-command platform powered primarily by Cerebras gemma-4-31b during the live build.
        </p>
        <div className="mt-8 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
          {["Image evidence", "Video frames", "Analyst context"].map((item) => (
            <div key={item} className="rounded border border-white/10 bg-white/[0.035] px-3 py-3">
              <span className="status-pulse">{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/analyze"
            className="rounded bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-200"
          >
            Open analysis shell
          </Link>
          <Link
            href="/command-center"
            className="rounded border border-white/15 bg-white/[0.025] px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/30 hover:bg-white/8"
          >
            View command center
          </Link>
        </div>
      </div>
      <div className="premium-card static-screen rounded-lg p-4 md:p-5">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <span className="text-sm font-semibold text-slate-100">Multimodal Incident Command</span>
            <p className="mt-1 text-xs text-slate-500">Static readiness console</p>
          </div>
          <span className="status-pulse rounded border border-amber-300/30 bg-amber-300/10 px-2.5 py-1.5 text-xs text-amber-100">
            Static shell
          </span>
        </div>
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded border border-cyan-300/15 bg-cyan-300/[0.045] p-4">
            <div className="mb-4 h-36 rounded border border-white/10 bg-[linear-gradient(135deg,rgba(34,211,238,0.13),rgba(15,23,42,0.45)),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[length:cover,18px_18px,18px_18px]" />
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-100">Evidence preview bay</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Prepared visual surface only. No model analysis is generated in this scaffold.
            </p>
          </div>
          <div className="grid gap-3">
            {commandStages.map((item, index) => (
              <div
                key={item}
                className="group flex items-center justify-between rounded border border-white/10 bg-white/[0.035] px-4 py-4 transition hover:border-cyan-300/25 hover:bg-cyan-300/[0.055]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded border border-cyan-300/25 bg-slate-950/70 text-xs font-semibold text-cyan-100">
                    0{index + 1}
                  </span>
                  <span className="text-sm text-slate-200">{item}</span>
                </div>
                <span className="text-xs text-slate-500 group-hover:text-cyan-100">
                  Prepared
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-3">
          {["Prepared for live build", "Awaiting hackathon inference", "No live orchestration"].map((item) => (
            <div key={item} className="rounded border border-white/10 bg-slate-950/55 px-3 py-3 text-xs text-slate-300">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
