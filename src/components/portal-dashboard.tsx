import { PortalShell, PageHeader, StatCard } from "@/components/portal-shell";
import { nav, roleMeta, type Role } from "@/lib/nav";
import {
  Plus, Download, Filter, Search, ChevronRight, CheckCircle2, Clock,
  AlertTriangle, TrendingUp, FileText, Users,
} from "lucide-react";

const cases = [
  { id: "BGV-24817", candidate: "Anaya Sharma", stage: "Employment Verification", status: "In Progress", tone: "info", tat: "3h left" },
  { id: "BGV-24816", candidate: "Rahul Verma", stage: "Court & Criminal", status: "Awaiting Vendor", tone: "warning", tat: "1d 4h" },
  { id: "BGV-24815", candidate: "Priya Nair", stage: "Address Verification", status: "Completed", tone: "success", tat: "Cleared" },
  { id: "BGV-24814", candidate: "Vikram Joshi", stage: "Education Verification", status: "Discrepancy", tone: "destructive", tat: "Escalated" },
  { id: "BGV-24813", candidate: "Meera Patel", stage: "Identity Verification", status: "In Progress", tone: "info", tat: "45m left" },
  { id: "BGV-24812", candidate: "Arjun Reddy", stage: "Reference Verification", status: "Completed", tone: "success", tat: "Cleared" },
] as const;

const toneClass: Record<string, string> = {
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  info: "bg-info/15 text-info",
  destructive: "bg-destructive/15 text-destructive",
};

export function PortalDashboard({ role }: { role: Role }) {
  const meta = roleMeta[role];
  const groups = nav[role];

  const stats = statsByRole(role);

  return (
    <PortalShell role={role}>
      <PageHeader
        title={`${meta.title} · Dashboard`}
        subtitle={meta.short}
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 rounded-md border border-input bg-card px-3 py-2 text-sm hover:bg-muted"><Filter className="h-4 w-4" /> Filter</button>
            <button className="inline-flex items-center gap-1.5 rounded-md border border-input bg-card px-3 py-2 text-sm hover:bg-muted"><Download className="h-4 w-4" /> Export</button>
            <button className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-95"><Plus className="h-4 w-4" /> New</button>
          </>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => <StatCard key={s.label} {...s} />)}
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card shadow-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <div className="text-sm font-semibold">Active cases</div>
              <div className="text-xs text-muted-foreground">Live pipeline across all verification stages</div>
            </div>
            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search cases" className="w-52 rounded-md border border-input bg-background py-1.5 pl-8 pr-2 text-xs outline-none ring-ring/40 focus:ring-2" />
            </div>
          </div>
          <div className="divide-y divide-border">
            {cases.map((c) => (
              <div key={c.id} className="grid grid-cols-12 items-center gap-3 px-5 py-3 text-sm hover:bg-muted/40">
                <div className="col-span-3 font-mono text-xs text-muted-foreground">{c.id}</div>
                <div className="col-span-4 font-medium">{c.candidate}</div>
                <div className="col-span-3 hidden text-xs text-muted-foreground md:block">{c.stage}</div>
                <div className="col-span-1 hidden md:block">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneClass[c.tone]}`}>{c.status}</span>
                </div>
                <div className="col-span-1 text-right text-xs text-muted-foreground">{c.tat}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card shadow-card">
          <div className="border-b border-border px-5 py-4">
            <div className="text-sm font-semibold">Verification funnel</div>
            <div className="text-xs text-muted-foreground">Stage-level throughput (last 30d)</div>
          </div>
          <div className="space-y-3 p-5">
            {[
              { label: "Initiated", value: 92, color: "info" },
              { label: "Docs received", value: 84, color: "info" },
              { label: "Verifier review", value: 72, color: "warning" },
              { label: "Vendor field", value: 41, color: "warning" },
              { label: "Report signed", value: 68, color: "success" },
            ].map((row) => (
              <div key={row.label}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span>{row.label}</span><span className="font-semibold">{row.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full" style={{ width: `${row.value}%`, backgroundColor: `var(--${row.color})` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Modules</h2>
          <span className="text-xs text-muted-foreground">All actions available in this portal</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {groups.flatMap((g) => g.items).slice(0, 12).map((it) => {
            const Icon = it.icon;
            return (
              <a key={it.to} href={it.to} className="group flex items-center gap-3 rounded-lg border border-border bg-card p-3 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elegant">
                <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{it.label}</div>
                  <div className="truncate text-xs text-muted-foreground">Open module</div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </a>
            );
          })}
        </div>
      </section>
    </PortalShell>
  );
}

function statsByRole(role: Role) {
  const s = {
    admin: [
      { label: "Active clients", value: "1,284", delta: "+18 this month", tone: "info" as const, icon: Users },
      { label: "Cases in pipeline", value: "8,412", delta: "3,204 waiting on vendors", tone: "warning" as const, icon: Clock },
      { label: "Reports signed (30d)", value: "12,908", delta: "+9.4% vs last month", tone: "success" as const, icon: CheckCircle2 },
      { label: "Risk flags open", value: "27", delta: "5 high severity", tone: "destructive" as const, icon: AlertTriangle },
    ],
    client: [
      { label: "Requests this month", value: "412", delta: "+12% vs last", tone: "info" as const, icon: FileText },
      { label: "In verification", value: "84", delta: "SLA on track", tone: "warning" as const, icon: Clock },
      { label: "Cleared", value: "298", delta: "72% pass rate", tone: "success" as const, icon: CheckCircle2 },
      { label: "Discrepancies", value: "12", delta: "3 pending action", tone: "destructive" as const, icon: AlertTriangle },
    ],
    candidate: [
      { label: "Verification progress", value: "62%", delta: "3 of 5 stages done", tone: "info" as const, icon: TrendingUp },
      { label: "Documents uploaded", value: "8/10", delta: "2 pending", tone: "warning" as const, icon: FileText },
      { label: "Stages cleared", value: "3", delta: "Identity, Address, Education", tone: "success" as const, icon: CheckCircle2 },
      { label: "Open queries", value: "1", delta: "From verifier", tone: "destructive" as const, icon: AlertTriangle },
    ],
    employee: [
      { label: "Assigned to me", value: "37", delta: "9 due today", tone: "info" as const, icon: FileText },
      { label: "Pending review", value: "14", delta: "SLA <4h", tone: "warning" as const, icon: Clock },
      { label: "Completed (7d)", value: "126", delta: "+18% throughput", tone: "success" as const, icon: CheckCircle2 },
      { label: "Escalations", value: "4", delta: "2 discrepancies", tone: "destructive" as const, icon: AlertTriangle },
    ],
    vendor: [
      { label: "New requests", value: "18", delta: "12 in your area", tone: "info" as const, icon: FileText },
      { label: "In field", value: "9", delta: "Awaiting proof upload", tone: "warning" as const, icon: Clock },
      { label: "Completed (30d)", value: "214", delta: "97% acceptance", tone: "success" as const, icon: CheckCircle2 },
      { label: "Disputes", value: "1", delta: "Under review", tone: "destructive" as const, icon: AlertTriangle },
    ],
  };
  return s[role];
}
