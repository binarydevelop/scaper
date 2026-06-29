import type { ReactNode } from "react";
import type { Route } from "next";
import Link from "next/link";
import { BarChart3, BriefcaseBusiness, KanbanSquare, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: BriefcaseBusiness },
  { href: "/pipeline", label: "Pipeline", icon: KanbanSquare },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings2 }
] satisfies Array<{ href: Route; label: string; icon: typeof BriefcaseBusiness }>;

export function LayoutShell({
  children,
  currentPath,
  viewer
}: {
  children: ReactNode;
  currentPath: string;
  viewer?: {
    userLabel: string;
    modeLabel: string;
    authActionHref: string;
    authActionLabel: string;
  };
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl gap-6 px-4 py-6 lg:px-6">
      <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] w-72 rounded-3xl border border-white/70 bg-slateglass p-6 text-white shadow-panel lg:block">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.28em] text-white/60">Job Automation</p>
          <h1 className="mt-3 text-2xl font-semibold">Command center</h1>
          <p className="mt-2 text-sm text-white/70">
            Scrape, score, apply, and track without switching tools.
          </p>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentPath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition",
                  active ? "bg-white text-ink" : "text-white/75 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        {viewer ? (
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-white/55">{viewer.modeLabel}</p>
            <p className="mt-2 text-sm font-medium text-white">{viewer.userLabel}</p>
            <a href={viewer.authActionHref} className="mt-4 inline-block text-sm text-cyan-200 underline-offset-2 hover:underline">
              {viewer.authActionLabel}
            </a>
          </div>
        ) : null}
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}
