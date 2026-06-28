import Link from "next/link";
import { demoBoundary } from "@/lib/shell-data";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
      <div className="flex flex-col justify-center">
        <p className="mb-5 w-fit rounded border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
          {demoBoundary}
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-white md:text-6xl">
          SentinelFlow Vision
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          A premium pre-hackathon shell for a multi-agent, multimodal incident-command platform powered primarily by Cerebras gemma-4-31b during the live build.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/analyze"
            className="rounded bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            Open analysis shell
          </Link>
          <Link
            href="/command-center"
            className="rounded border border-white/15 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/8"
          >
            View command center
          </Link>
        </div>
      </div>
      <div className="rounded-lg border border-white/10 bg-slate-950/75 p-5 shadow-2xl shadow-cyan-950/25">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
          <span className="text-sm font-semibold text-slate-200">Incident command shell</span>
          <span className="rounded border border-amber-300/30 bg-amber-300/10 px-2 py-1 text-xs text-amber-100">
            Static
          </span>
        </div>
        <div className="grid gap-3">
          {["Evidence intake", "Agent preparation", "Coordinator review", "Executive briefing"].map(
            (item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded border border-white/10 bg-white/[0.03] px-4 py-4"
              >
                <span className="text-sm text-slate-200">{item}</span>
                <span className="text-xs text-slate-500">Empty state</span>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
