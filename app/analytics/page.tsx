import { AnalyticsPanel } from "@/components/analytics-panel";
import { LayoutShell } from "@/components/layout-shell";
import { StatCard } from "@/components/stat-card";
import { getApplications, getJobs } from "@/lib/store";
import { getViewer } from "@/lib/viewer";

export default async function AnalyticsPage() {
  const viewer = await getViewer();
  const jobs = await getJobs(viewer.actor);
  const applications = await getApplications(viewer.actor);
  const responseRate =
    applications.length === 0
      ? 0
      : Math.round(
          (applications.filter((entry) => entry.status !== "applied").length / applications.length) * 100
        );

  return (
    <LayoutShell currentPath="/analytics" viewer={viewer.chrome}>
      <div className="space-y-6">
        <section className="rounded-[2rem] border bg-white/85 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Analytics</p>
          <h1 className="mt-3 text-4xl font-semibold text-ink">Weekly performance</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Early metrics highlight scraper output, applications sent, and source quality without waiting for BI tooling.
          </p>
        </section>
        <section className="grid gap-4 md:grid-cols-4">
          <StatCard label="Jobs this week" value={`${jobs.length}`} hint="Normalized, deduplicated entries" />
          <StatCard label="Applications" value={`${applications.length}`} hint="Manual and automated submissions" />
          <StatCard label="Response rate" value={`${responseRate}%`} hint="Responses over sent applications" />
          <StatCard label="Streak" value="5 days" hint="At least one application per day" />
        </section>
        <AnalyticsPanel />
      </div>
    </LayoutShell>
  );
}
