import { evidenceShells } from "@/lib/shell-data";

export function EvidenceCards() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {evidenceShells.map((item) => (
        <article key={item.title} className="rounded-lg border border-white/10 bg-slate-950/70 p-5">
          <div className="mb-5 flex items-center justify-between">
            <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-1 text-xs text-slate-300">
              {item.type}
            </span>
            <span className="text-xs text-slate-500">Prepared</span>
          </div>
          <h3 className="text-base font-semibold text-white">{item.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-400">{item.state}</p>
        </article>
      ))}
    </section>
  );
}
