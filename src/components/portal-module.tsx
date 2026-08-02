import { PortalShell, PageHeader } from "@/components/portal-shell";
import { nav, type Role } from "@/lib/nav";
import { ChevronRight, ArrowUpRight, CheckCircle2, Clock, AlertTriangle, Plus, Filter, Download } from "lucide-react";

/**
 * Generic connected module page rendered for every portal sub-route.
 * It looks up the current path in the role's nav config to derive the module
 * title, and renders realistic scaffolding: filters, a stat strip, a data
 * table, and a right-rail activity feed — so every nav link resolves to a
 * meaningful, consistent workspace.
 */
export function PortalModule({ role, path }: { role: Role; path: string }) {
  const full = `/${role === "admin" ? "admin" : role}/${path}`.replace(/\/+/g, "/");
  const item = nav[role].flatMap((g) => g.items).find((i) => i.to === full);
  const label = item?.label ?? prettify(path);
  const Icon = item?.icon;

  const sample = buildRows(label);

  return (
    <PortalShell role={role}>
      <nav className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        <a href={`/${role === "admin" ? "admin" : role}`} className="hover:text-foreground">Dashboard</a>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{label}</span>
      </nav>
      <PageHeader
        title={label}
        subtitle={`Manage ${label.toLowerCase()} — every action is audited and stage-tracked.`}
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 rounded-md border border-input bg-card px-3 py-2 text-sm hover:bg-muted"><Filter className="h-4 w-4" /> Filter</button>
            <button className="inline-flex items-center gap-1.5 rounded-md border border-input bg-card px-3 py-2 text-sm hover:bg-muted"><Download className="h-4 w-4" /> Export</button>
            <button className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-95"><Plus className="h-4 w-4" /> New {singular(label)}</button>
          </>
        }
      />

      <section className="grid gap-4 sm:grid-cols-4">
        <MiniStat label="Total" value="1,284" tone="info" icon={<ArrowUpRight className="h-4 w-4" />} />
        <MiniStat label="In progress" value="86" tone="warning" icon={<Clock className="h-4 w-4" />} />
        <MiniStat label="Completed" value="1,102" tone="success" icon={<CheckCircle2 className="h-4 w-4" />} />
        <MiniStat label="Attention" value="12" tone="destructive" icon={<AlertTriangle className="h-4 w-4" />} />
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 overflow-hidden rounded-xl border border-border bg-card shadow-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
            <div className="flex items-center gap-2">
              {Icon && <Icon className="h-4 w-4 text-primary" />}
              <div className="text-sm font-semibold">{label} · Records</div>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>Showing 1–{sample.length} of 1,284</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-2.5 text-left font-medium">ID</th>
                  <th className="px-5 py-2.5 text-left font-medium">Reference</th>
                  <th className="px-5 py-2.5 text-left font-medium">Stage</th>
                  <th className="px-5 py-2.5 text-left font-medium">Status</th>
                  <th className="px-5 py-2.5 text-right font-medium">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {sample.map((r) => (
                  <tr key={r.id} className="hover:bg-muted/40">
                    <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground">{r.id}</td>
                    <td className="px-5 py-2.5 font-medium">{r.ref}</td>
                    <td className="px-5 py-2.5 text-xs text-muted-foreground">{r.stage}</td>
                    <td className="px-5 py-2.5"><span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneCls(r.tone)}`}>{r.status}</span></td>
                    <td className="px-5 py-2.5 text-right text-xs text-muted-foreground">{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border px-5 py-3 text-xs text-muted-foreground">
            <span>Auto-refreshing every 30s</span>
            <div className="flex gap-1">
              <button className="rounded-md border border-input bg-background px-2.5 py-1">Prev</button>
              <button className="rounded-md border border-input bg-background px-2.5 py-1">Next</button>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card shadow-card">
          <div className="border-b border-border px-5 py-3.5"><div className="text-sm font-semibold">Activity feed</div></div>
          <ol className="relative space-y-4 p-5">
            {[
              { t: "Verifier assigned", d: "2 min ago", tone: "info" },
              { t: "Documents received", d: "18 min ago", tone: "info" },
              { t: "Vendor visit scheduled", d: "1 h ago", tone: "warning" },
              { t: "Address verification cleared", d: "3 h ago", tone: "success" },
              { t: "Discrepancy flagged on prior employer", d: "5 h ago", tone: "destructive" },
            ].map((a) => (
              <li key={a.t} className="flex gap-3">
                <span className={`mt-1 h-2 w-2 shrink-0 rounded-full`} style={{ backgroundColor: `var(--${a.tone})` }} />
                <div>
                  <div className="text-sm font-medium">{a.t}</div>
                  <div className="text-xs text-muted-foreground">{a.d}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </PortalShell>
  );
}

function MiniStat({ label, value, tone, icon }: { label: string; value: string; tone: "info"|"success"|"warning"|"destructive"; icon: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-card">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className={`grid h-7 w-7 place-items-center rounded-md ${toneCls(tone)}`}>{icon}</span>
      </div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}

function toneCls(t: string) {
  return {
    success: "bg-success/15 text-success",
    warning: "bg-warning/15 text-warning",
    info: "bg-info/15 text-info",
    destructive: "bg-destructive/15 text-destructive",
  }[t] ?? "bg-muted text-foreground";
}

function prettify(p: string) {
  return p.split("/").filter(Boolean).map((s) => s.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())).join(" · ") || "Overview";
}
function singular(s: string) { return s.replace(/s$/i, "") || "Item"; }

function buildRows(label: string) {
  const names = ["Anaya Sharma", "Rahul Verma", "Priya Nair", "Vikram Joshi", "Meera Patel", "Arjun Reddy", "Divya Iyer", "Kabir Malhotra"];
  const stages = ["Identity", "Document", "Address", "Education", "Employment", "Reference", "Court", "Report"];
  const statuses = [
    { s: "In Progress", t: "info" }, { s: "Completed", t: "success" },
    { s: "Awaiting", t: "warning" }, { s: "Attention", t: "destructive" },
  ];
  return names.slice(0, 8).map((n, i) => ({
    id: `${label.slice(0,3).toUpperCase()}-${24800 + i}`,
    ref: n,
    stage: stages[i % stages.length],
    status: statuses[i % statuses.length].s,
    tone: statuses[i % statuses.length].t,
    time: `${(i + 1) * 7}m ago`,
  }));
}
