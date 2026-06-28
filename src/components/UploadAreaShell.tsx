import { demoBoundary } from "@/lib/shell-data";

export function UploadAreaShell() {
  return (
    <section className="premium-card rounded-lg border-dashed border-cyan-300/30 p-8">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <div className="mb-5 flex size-14 items-center justify-center rounded border border-cyan-300/35 bg-cyan-300/10 text-sm font-bold text-cyan-100 shadow-lg shadow-cyan-950/30">
          UP
        </div>
        <h2 className="text-2xl font-semibold text-white">Evidence upload shell</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          {demoBoundary} Real screenshot, video, text, and physical-event processing will be connected during the hackathon.
        </p>
        <div className="mt-6 rounded border border-white/10 bg-white/[0.03] px-4 py-3 text-xs uppercase tracking-[0.18em] text-slate-400">
          No files are processed in this scaffold
        </div>
      </div>
    </section>
  );
}
