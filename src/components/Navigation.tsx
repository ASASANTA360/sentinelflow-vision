import Link from "next/link";

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/analyze", label: "Analyze" },
  { href: "/command-center", label: "Command Center" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/82 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded border border-cyan-300/35 bg-cyan-300/10 text-sm font-bold text-cyan-100">
            SF
          </span>
          <span>
            <span className="block text-sm font-semibold uppercase tracking-[0.22em] text-cyan-100">
              SentinelFlow
            </span>
            <span className="block text-xs text-slate-400">Vision</span>
          </span>
        </Link>
        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded px-3 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
