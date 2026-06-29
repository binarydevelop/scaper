import { JobSheet } from "@/components/job-sheet";
import { LayoutShell } from "@/components/layout-shell";
import { ScrapeProgress } from "@/components/scrape-progress";
import { StatCard } from "@/components/stat-card";
import { getJobs } from "@/lib/store";
import { getViewer } from "@/lib/viewer";

export default async function DashboardPage() {
  const viewer = await getViewer();
  const jobs = await getJobs(viewer.actor);
  const linkedInSocial = jobs.filter((job) => job.source === "linkedin" && job.sourceType === "social_post");
  const twitterPosts = jobs.filter((job) => job.source === "twitter");

  return (
    <LayoutShell currentPath="/dashboard" viewer={viewer.chrome}>
      <div className="space-y-6">
        <section className="rounded-[2rem] border bg-white/85 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Automation Dashboard</p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-4xl font-semibold text-ink">High-signal job flow, not tab chaos.</h1>
              <p className="mt-3 max-w-2xl text-slate-600">
                Run manual scrapes, monitor hourly cron jobs, and prioritize applications using AI match scoring.
              </p>
            </div>
            <div className="flex gap-3">
              <a href="/api/scrape" className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-white">
                Scrape now
              </a>
              <a href="/settings" className="rounded-full border px-5 py-3 text-sm font-medium text-ink">
                Update profile
              </a>
            </div>
          </div>
          {!viewer.session?.user ? (
            <p className="mt-4 text-sm text-slate-500">
              Sign in to persist data per user. Without a session the app stays in demo mode.
            </p>
          ) : null}
        </section>

        <section className="grid gap-4 md:grid-cols-4">
          <StatCard label="Jobs scraped" value={`${jobs.length}`} hint="Across manual and cron runs" />
          <StatCard
            label="High-match roles"
            value={`${jobs.filter((job) => (job.matchScore ?? 0) >= 80).length}`}
            hint="Ready to review or apply"
          />
          <StatCard label="LinkedIn social posts" value={`${linkedInSocial.length}`} hint="Hiring posts from feed scans" />
          <StatCard label="Twitter hiring posts" value={`${twitterPosts.length}`} hint="Hashtag and creator tracking" />
        </section>

        <ScrapeProgress
          results={[
            { source: "linkedin", found: 12, newJobs: 4, status: "done" },
            { source: "naukri", found: 6, newJobs: 2, status: "done" },
            { source: "indeed", found: 4, newJobs: 1, status: "done" },
            { source: "twitter", found: 8, newJobs: 2, status: "done" },
            { source: "angellist", found: 2, newJobs: 1, status: "done" },
            { source: "internshala", found: 3, newJobs: 0, status: "done" }
          ]}
        />

        <section>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-slate-500">All Jobs</p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">Sheet view</h2>
            </div>
            <p className="text-sm text-slate-500">Filters, batch apply, and live status hooks are scaffolded.</p>
          </div>
          <JobSheet jobs={jobs} />
        </section>
      </div>
    </LayoutShell>
  );
}
