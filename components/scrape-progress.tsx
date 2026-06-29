import type { ScrapeRunResult } from "@/lib/types";

export function ScrapeProgress({ results }: { results: ScrapeRunResult[] }) {
  return (
    <div className="rounded-3xl border bg-white/90 p-6 shadow-panel">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Scrape Status</p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">Per-platform progress</h2>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {results.map((result) => (
          <div key={result.source} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium capitalize text-ink">{result.source}</p>
              <span className="text-xs uppercase tracking-[0.12em] text-slate-500">{result.status}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Found {result.found}, inserted {result.newJobs}
            </p>
            {result.message ? <p className="mt-2 text-xs text-rose-600">{result.message}</p> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
