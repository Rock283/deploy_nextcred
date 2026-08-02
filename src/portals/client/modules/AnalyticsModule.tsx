import { useMemo, useState } from "react";
import { PortalShell, PageHeader } from "@/components/portal-shell";
import { ActionBar, FormModal, toast } from "@/portals/shared/ui";

/** Client analytics view — deliberately different from the overview dashboard. */
export function ClientAnalyticsModule() {
  const [range, setRange] = useState<Record<string, string[]>>({ range: ["Last 30 days"] });
  const [pkg, setPkg] = useState("All packages");
  const [openNew, setOpenNew] = useState<string | null>(null);
  const [views, setViews] = useState<{ name: string; scope: string }[]>([
    { name: "Executive hires · this quarter", scope: "Executive" },
    { name: "Standard funnel · monthly", scope: "Standard" },
  ]);

  const series = useMemo(() => Array.from({ length: 12 }).map((_, i) => 40 + Math.round(30 * Math.sin(i / 2) + Math.random() * 20)), [range, pkg]);
  const verdicts = { clear: 812, minor: 96, major: 21, pending: 84 };
  const total = verdicts.clear + verdicts.minor + verdicts.major + verdicts.pending;

  return (
    <PortalShell role="client">
      <PageHeader
        title="Analytics"
        subtitle="Slice your verification volume, TAT and outcomes across packages and periods."
        actions={
          <ActionBar
            filters={[{ key: "range", label: "Range", options: ["Last 7 days", "Last 30 days", "Last quarter", "Last year"] }]}
            activeFilters={range}
            onFilterChange={setRange}
            exportName="client-analytics"
            exportRows={() => series.map((v, i) => ({ week: `W${i + 1}`, volume: v, package: pkg, range: range.range?.[0] ?? "" }))}
            newOptions={[
              { label: "New saved view", hint: "Bookmark this slice" },
              { label: "New scheduled report", hint: "Email weekly to team" },
            ]}
            onNew={(l) => setOpenNew(l)}
          />
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select value={pkg} onChange={(e) => setPkg(e.target.value)} className="rounded-md border border-input bg-card px-3 py-1.5 text-sm">
          {["All packages", "Basic", "Standard", "Standard+", "Executive"].map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>

      <section className="grid gap-4 sm:grid-cols-4">
        {[
          { l: "Volume", v: "1,013" },
          { l: "Avg TAT", v: "3.4d" },
          { l: "Clear rate", v: "80.2%" },
          { l: "Discrepancy rate", v: "11.5%" },
        ].map((k) => (
          <div key={k.l} className="rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{k.l}</div>
            <div className="mt-2 text-2xl font-semibold">{k.v}</div>
          </div>
        ))}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="mb-3 text-sm font-semibold">Weekly volume</div>
          <svg viewBox="0 0 480 160" className="w-full">
            <polyline fill="none" stroke="var(--role-client)" strokeWidth="2"
              points={series.map((v, i) => `${(i * 480) / (series.length - 1)},${160 - v}`).join(" ")} />
            {series.map((v, i) => (
              <circle key={i} cx={(i * 480) / (series.length - 1)} cy={160 - v} r={2.5} fill="var(--role-client)" />
            ))}
          </svg>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="mb-3 text-sm font-semibold">Verdict split</div>
          <ul className="space-y-2 text-sm">
            {[
              { l: "Clear", v: verdicts.clear, c: "bg-success" },
              { l: "Minor discrepancy", v: verdicts.minor, c: "bg-warning" },
              { l: "Major discrepancy", v: verdicts.major, c: "bg-destructive" },
              { l: "Pending", v: verdicts.pending, c: "bg-info" },
            ].map((s) => (
              <li key={s.l}>
                <div className="flex items-center justify-between text-xs"><span>{s.l}</span><span>{s.v}</span></div>
                <div className="mt-1 h-1.5 rounded bg-muted"><div className={`h-full rounded ${s.c}`} style={{ width: `${(s.v / total) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-border bg-card p-5 shadow-card">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-sm font-semibold">Saved views</div>
          <button onClick={() => setOpenNew("New saved view")} className="text-xs text-primary hover:underline">+ new view</button>
        </div>
        <ul className="divide-y divide-border">
          {views.map((v) => (
            <li key={v.name} className="flex items-center justify-between py-2 text-sm">
              <div><div className="font-medium">{v.name}</div><div className="text-xs text-muted-foreground">Scope · {v.scope}</div></div>
              <button className="rounded-md border border-input bg-background px-2.5 py-1 text-xs">Open</button>
            </li>
          ))}
        </ul>
      </section>

      <FormModal
        open={openNew === "New saved view"}
        onClose={() => setOpenNew(null)}
        title="New saved view"
        fields={[
          { name: "name", label: "Name", required: true },
          { name: "scope", label: "Scope", type: "select", options: ["Basic", "Standard", "Standard+", "Executive"], required: true },
        ]}
        onSubmit={(v) => { setViews((s) => [{ name: v.name, scope: v.scope }, ...s]); toast({ title: "Saved view created", tone: "success" }); }}
      />
      <FormModal
        open={openNew === "New scheduled report"}
        onClose={() => setOpenNew(null)}
        title="New scheduled report"
        fields={[
          { name: "name", label: "Report name", required: true },
          { name: "cadence", label: "Cadence", type: "select", options: ["Daily", "Weekly", "Monthly"], required: true },
          { name: "email", label: "Send to", type: "email", required: true },
        ]}
        onSubmit={() => toast({ title: "Scheduled report created", desc: "You'll get the first delivery next cycle.", tone: "success" })}
      />
    </PortalShell>
  );
}
