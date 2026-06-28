import { evidenceShells } from "@/lib/shell-data";

export function EvidenceCards() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {evidenceShells.map((item) => (
        <article key={item.title} className="premium-card rounded-lg p-5">
          <div className="mb-5 flex items-center justify-between">
            <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-1 text-xs text-slate-300">
              {item.type}
            </span>
            <span className="status-pulse text-xs text-slate-400">Prepared</span>
          </div>
          <h3 className="text-base font-semibold text-white">{item.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-400">{item.state}</p>
        </article>
      ))}
    </section>
  );
}
