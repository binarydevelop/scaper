import type { Application, Job } from "@/lib/types";

const columns = ["applied", "screening", "interview", "offer", "rejected"] as const;

export function KanbanBoard({
  applications,
  jobsById
}: {
  applications: Application[];
  jobsById: Record<string, Job>;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      {columns.map((column) => (
        <section key={column} className="rounded-3xl border bg-white/85 p-4 shadow-panel">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{column}</h2>
            <span className="rounded-full bg-slate-100 px-2 py-1 text-xs">
              {applications.filter((item) => item.status === column).length}
            </span>
          </div>
          <div className="space-y-3">
            {applications
              .filter((item) => item.status === column)
              .map((application) => {
                const job = jobsById[application.jobId];
                return (
                  <article key={application.id} className="rounded-2xl border border-slate-100 bg-white p-3">
                    <p className="font-medium text-ink">{job?.title ?? "Unknown role"}</p>
                    <p className="mt-1 text-sm text-slate-600">{job?.company}</p>
                    <p className="mt-3 text-xs text-slate-500">{application.notes}</p>
                  </article>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
