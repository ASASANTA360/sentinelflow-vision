import { Navigation } from "@/components/Navigation";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen command-grid">
      <Navigation />
      <main>{children}</main>
    </div>
  );
}
