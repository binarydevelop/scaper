export function AnalyticsPanel() {
  const bars = [
    { label: "50-59", value: 1 },
    { label: "60-69", value: 3 },
    { label: "70-79", value: 5 },
    { label: "80-89", value: 8 },
    { label: "90+", value: 4 }
  ];

  return (
    <div className="rounded-3xl border bg-white/90 p-6 shadow-panel">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Match Score Distribution</p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">Weekly scoring quality</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-5">
        {bars.map((bar) => (
          <div key={bar.label} className="rounded-2xl bg-slate-50 p-4">
            <div className="flex h-32 items-end">
              <div
                className="w-full rounded-t-2xl bg-gradient-to-t from-signal to-cyan-300"
                style={{ height: `${bar.value * 10}%` }}
              />
            </div>
            <p className="mt-3 text-sm font-medium text-ink">{bar.label}</p>
            <p className="text-xs text-slate-500">{bar.value} jobs</p>
          </div>
        ))}
      </div>
    </div>
  );
}
