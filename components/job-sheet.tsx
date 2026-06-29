import { scoreTone, formatRelativeDate } from "@/lib/utils";
import type { Job } from "@/lib/types";

export function JobSheet({ jobs }: { jobs: Job[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border bg-white/90 shadow-panel">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Match</th>
              <th className="px-4 py-3">Salary</th>
              <th className="px-4 py-3">Posted</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-t border-slate-100">
                <td className="px-4 py-4">
                  <div className="font-medium text-ink">{job.title}</div>
                  <a href={job.applyUrl} className="text-xs text-signal underline-offset-2 hover:underline">
                    Apply URL
                  </a>
                </td>
                <td className="px-4 py-4">{job.company}</td>
                <td className="px-4 py-4">{job.location}</td>
                <td className="px-4 py-4 capitalize">{job.source}</td>
                <td className="px-4 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${scoreTone(job.matchScore)}`}>
                    {job.matchScore ?? 0}
                  </span>
                </td>
                <td className="px-4 py-4">{job.salary ?? "N/A"}</td>
                <td className="px-4 py-4">{formatRelativeDate(job.postedAt)}</td>
                <td className="px-4 py-4 capitalize">{job.status.replace("_", " ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
