import { KanbanBoard } from "@/components/kanban-board";
import { LayoutShell } from "@/components/layout-shell";
import { getApplications, getJobs } from "@/lib/store";
import { getViewer } from "@/lib/viewer";

export default async function PipelinePage() {
  const viewer = await getViewer();
  const applications = await getApplications(viewer.actor);
  const jobs = await getJobs(viewer.actor);
  const jobsById = Object.fromEntries(jobs.map((job) => [job.id, job]));

  return (
    <LayoutShell currentPath="/pipeline" viewer={viewer.chrome}>
      <div className="space-y-6">
        <section className="rounded-[2rem] border bg-white/85 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Application Tracker</p>
          <h1 className="mt-3 text-4xl font-semibold text-ink">Pipeline view</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Applied roles move through screening, interview, offer, and rejection states. Manual drag-and-drop can be
            layered on later without changing the data model.
          </p>
        </section>
        <KanbanBoard applications={applications} jobsById={jobsById} />
      </div>
    </LayoutShell>
  );
}
