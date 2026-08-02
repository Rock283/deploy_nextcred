import { useMemo, useState } from "react";
import { PortalShell, PageHeader } from "@/components/portal-shell";
import { ActionBar, Drawer, ToastHost, toast, Popover, Modal, FormModal, type FormField } from "@/components/admin/ui";
import { clients, type ClientRecord } from "@/lib/admin-data";
import {
  Search, TrendingUp, TrendingDown, ArrowRight, BarChart3, Activity,
  Users, Shield, Building2, Truck, UserCheck, Workflow, Package, ClipboardList,
  CreditCard, FileText, Bell, KeyRound, Mail, HardDrive, Database, LifeBuoy,
  Settings, ScrollText, Server, Cpu, Wifi, Zap, CheckCircle2, AlertTriangle, Clock,
  Search as SearchIcon, FileSignature, PlayCircle, Copy, MoreHorizontal, ChevronRight,
  Star, MapPin, Filter, Plus, Send, Eye, Trash2, Edit3, Ban, Lock, Globe,
  Fingerprint, GraduationCap, Briefcase, Home, Gavel, Phone, Award,
} from "lucide-react";

// ============================================================================
// ANALYTICS — completely different from dashboard
// ============================================================================
const NEW_ANALYTIC_FIELDS: Record<string, FormField[]> = {
  "Custom Report": [
    { name: "name", label: "Report name", required: true, placeholder: "e.g. Weekly Ops Review" },
    { name: "dataset", label: "Dataset", type: "select", options: ["Cases", "Candidates", "Clients", "Vendors", "Revenue"], required: true },
    { name: "chart", label: "Primary chart", type: "select", options: ["Line", "Bar", "Donut", "Table"] },
  ],
  "Scheduled Report": [
    { name: "name", label: "Report name", required: true },
    { name: "cadence", label: "Cadence", type: "select", options: ["Daily", "Weekly", "Monthly"], required: true },
    { name: "recipients", label: "Recipients (comma separated emails)", required: true, placeholder: "ops@company.com" },
  ],
  "Executive Dashboard": [
    { name: "name", label: "Dashboard name", required: true },
    { name: "audience", label: "Audience", type: "select", options: ["Board", "CXO", "Ops Leaders"] },
  ],
  "Risk Alert Rule": [
    { name: "name", label: "Rule name", required: true },
    { name: "metric", label: "Metric", type: "select", options: ["Discrepancy rate", "TAT breach", "Vendor SLA", "Fraud score"], required: true },
    { name: "threshold", label: "Threshold", type: "number", required: true, placeholder: "e.g. 5" },
    { name: "channel", label: "Notify via", type: "select", options: ["Email", "Slack", "Webhook"] },
  ],
  "Cohort Analysis": [
    { name: "name", label: "Cohort name", required: true },
    { name: "segment", label: "Segment", type: "select", options: ["By client", "By region", "By package", "By stage"], required: true },
  ],
};

function AdminAnalytics() {
  const [range, setRange] = useState("30d");
  const [dim, setDim] = useState("Volume");
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [newKind, setNewKind] = useState<string | null>(null);
  const [showAllClients, setShowAllClients] = useState(false);

  const trend = useMemo(() => {
    const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
    const seed = dim === "Volume" ? 120 : dim === "TAT" ? 4.2 : 96;
    return Array.from({ length: days }, (_, i) => {
      const v = seed + Math.sin(i / 3) * seed * 0.15 + (Math.random() - 0.5) * seed * 0.1;
      return { i, v: Math.max(1, v) };
    });
  }, [range, dim]);

  const max = Math.max(...trend.map((p) => p.v));
  const points = trend.map((p, i) => `${(i / (trend.length - 1)) * 100},${100 - (p.v / max) * 100}`).join(" ");
  const area = `0,100 ${points} 100,100`;

  const rankedClients = useMemo(
    () => [...clients].sort((a, b) => parseFloat(b.spend.replace(/[^0-9.]/g, "")) - parseFloat(a.spend.replace(/[^0-9.]/g, ""))),
    []
  );

  return (
    <PortalShell role="admin">
      <PageHeader
        title="Analytics"
        subtitle="Operational, financial, and risk insights across the entire BGV pipeline."
        actions={
          <ActionBar
            filters={[
              { key: "client", label: "Client", options: clients.map((c) => c.name) },
              { key: "package", label: "Package", options: ["Standard", "Executive", "KYC + AML", "Rapid"] },
              { key: "region", label: "Region", options: ["North", "South", "East", "West", "International"] },
              { key: "stage", label: "Stage", options: ["Identity", "Address", "Education", "Employment", "Court"] },
            ]}
            activeFilters={filters}
            onFilterChange={setFilters}
            exportName="analytics"
            exportRows={() => [
              ...trend.map((p, i) => ({ metric: dim, day: `D-${trend.length - i}`, value: p.v.toFixed(2) })),
              ...rankedClients.map((c, i) => ({ metric: "Top clients revenue", rank: i + 1, client: c.name, spend: c.spend, cases: c.cases })),
            ]}
            newOptions={[
              { label: "Custom Report", hint: "Blank canvas with widgets" },
              { label: "Scheduled Report", hint: "Deliver via email on cadence" },
              { label: "Executive Dashboard", hint: "Pin KPIs for leadership" },
              { label: "Risk Alert Rule", hint: "Trigger when metric crosses threshold" },
              { label: "Cohort Analysis", hint: "Compare candidate segments" },
            ]}
            onNew={(l) => setNewKind(l)}
            extra={
              <div className="hidden sm:flex overflow-hidden rounded-md border border-input bg-card">
                {["7d", "30d", "90d"].map((r) => (
                  <button key={r} onClick={() => setRange(r)} className={`px-3 py-2 text-xs font-medium ${range === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>{r}</button>
                ))}
              </div>
            }
          />
        }
      />

      {/* KPI strip */}
      <section className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
        {[
          { l: "Cases", v: "8,412", d: "+12.4%", up: true },
          { l: "Median TAT", v: "3.9h", d: "-8.1%", up: true },
          { l: "Pass rate", v: "82.4%", d: "+1.2pp", up: true },
          { l: "Discrepancy", v: "4.6%", d: "+0.3pp", up: false },
          { l: "Revenue", v: "₹1.42Cr", d: "+9.4%", up: true },
          { l: "Cost/case", v: "₹412", d: "-2.1%", up: true },
        ].map((k) => (
          <div key={k.l} className="rounded-lg border border-border bg-card p-3">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{k.l}</div>
            <div className="mt-1 text-xl font-semibold">{k.v}</div>
            <div className={`mt-1 inline-flex items-center gap-0.5 text-[10px] font-semibold ${k.up ? "text-success" : "text-destructive"}`}>
              {k.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}{k.d}
            </div>
          </div>
        ))}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Trend</div>
              <div className="text-xs text-muted-foreground">Rolling window · {range}</div>
            </div>
            <div className="flex gap-1">
              {["Volume", "TAT", "Pass rate", "Cost"].map((d) => (
                <button key={d} onClick={() => setDim(d)} className={`rounded-md px-2.5 py-1 text-xs ${dim === d ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>{d}</button>
              ))}
            </div>
          </div>
          <div className="relative h-56 w-full">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id="a" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 25, 50, 75, 100].map((y) => (<line key={y} x1="0" x2="100" y1={y} y2={y} stroke="var(--border)" strokeWidth="0.2" />))}
              <polygon points={area} fill="url(#a)" />
              <polyline points={points} fill="none" stroke="var(--primary)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="text-sm font-semibold">TAT distribution</div>
          <div className="text-xs text-muted-foreground">Hours to signed report</div>
          <div className="mt-4 flex h-40 items-end gap-1.5">
            {[8, 22, 46, 68, 74, 55, 42, 31, 22, 14, 8, 4].map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-primary/80 transition-all hover:bg-primary" style={{ height: `${h}%` }} title={`${i * 2}-${i * 2 + 2}h: ${h}`} />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-md bg-muted/40 p-2"><div className="font-semibold">P50</div><div className="text-muted-foreground">3.9h</div></div>
            <div className="rounded-md bg-muted/40 p-2"><div className="font-semibold">P90</div><div className="text-muted-foreground">11.2h</div></div>
            <div className="rounded-md bg-muted/40 p-2"><div className="font-semibold">P99</div><div className="text-muted-foreground">27.6h</div></div>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="mb-3 text-sm font-semibold">Discrepancy breakdown</div>
          <div className="mx-auto flex h-40 w-40 items-center justify-center">
            <svg viewBox="0 0 42 42" className="h-full w-full -rotate-90">
              {[
                { v: 42, c: "var(--destructive)", o: 0 },
                { v: 28, c: "var(--warning)", o: 42 },
                { v: 18, c: "var(--info)", o: 70 },
                { v: 12, c: "var(--success)", o: 88 },
              ].map((s, i) => (<circle key={i} r="15.915" cx="21" cy="21" fill="transparent" stroke={s.c} strokeWidth="6" strokeDasharray={`${s.v} ${100 - s.v}`} strokeDashoffset={-s.o} />))}
              <text x="21" y="22" textAnchor="middle" transform="rotate(90 21 21)" className="fill-foreground" fontSize="6" fontWeight="600">4.6%</text>
            </svg>
          </div>
          <div className="mt-3 space-y-1.5 text-xs">
            {[
              { c: "var(--destructive)", l: "Employment fraud", v: "42%" },
              { c: "var(--warning)", l: "Address mismatch", v: "28%" },
              { c: "var(--info)", l: "Education", v: "18%" },
              { c: "var(--success)", l: "Other", v: "12%" },
            ].map((r) => (
              <div key={r.l} className="flex items-center justify-between">
                <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: r.c }} /> {r.l}</div>
                <span className="font-semibold">{r.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="mb-3 text-sm font-semibold">Regional heatmap</div>
          <div className="grid grid-cols-6 gap-1.5">
            {Array.from({ length: 30 }).map((_, i) => {
              const v = Math.random();
              return <div key={i} className="aspect-square rounded" style={{ backgroundColor: `color-mix(in oklch, var(--primary) ${Math.round(v * 90 + 10)}%, transparent)` }} title={`${Math.round(v * 100)} cases`} />;
            })}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-semibold">Top clients by revenue</div>
            <button onClick={() => setShowAllClients(true)} className="text-xs text-primary hover:underline">View all</button>
          </div>
          <div className="space-y-3">
            {rankedClients.slice(0, 5).map((c, i) => (
              <div key={c.id} className="flex items-center gap-3">
                <div className="w-4 text-xs text-muted-foreground">{i + 1}</div>
                <div className="grid h-8 w-8 place-items-center rounded-md text-xs font-bold text-white" style={{ backgroundColor: c.color }}>{c.logo}</div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{c.name}</div>
                  <div className="h-1.5 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${100 - i * 15}%` }} /></div>
                </div>
                <div className="text-xs font-semibold">{c.spend}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Modal open={showAllClients} onClose={() => setShowAllClients(false)} title="Top clients by revenue — all" size="lg">
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="px-4 py-2 text-left">#</th><th className="px-4 py-2 text-left">Client</th><th className="px-4 py-2 text-left">Industry</th><th className="px-4 py-2 text-right">Cases</th><th className="px-4 py-2 text-right">TAT</th><th className="px-4 py-2 text-right">Spend</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rankedClients.map((c, i) => (
                <tr key={c.id} className="hover:bg-muted/40">
                  <td className="px-4 py-2 text-muted-foreground">{i + 1}</td>
                  <td className="px-4 py-2 font-medium">{c.name}</td>
                  <td className="px-4 py-2 text-muted-foreground">{c.industry}</td>
                  <td className="px-4 py-2 text-right">{c.cases.toLocaleString()}</td>
                  <td className="px-4 py-2 text-right">{c.tat}</td>
                  <td className="px-4 py-2 text-right font-semibold">{c.spend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>

      <FormModal
        open={!!newKind}
        onClose={() => setNewKind(null)}
        title={newKind ? `New · ${newKind}` : ""}
        fields={newKind ? NEW_ANALYTIC_FIELDS[newKind] || [{ name: "name", label: "Name", required: true }] : []}
        submitLabel="Create"
        onSubmit={(v) => toast({ title: `${newKind} created`, desc: v.name || "Saved", tone: "success" })}
      />
      <ToastHost />
    </PortalShell>
  );
}

// ============================================================================
// PEOPLE & ACCESS
// ============================================================================
type UserRow = { id: string; name: string; email: string; role: string; status: string; last: string; mfa: boolean };

function UsersModule() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<string>("All");
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [users, setUsers] = useState<UserRow[]>([
    { id: "USR-01", name: "Ananya Rao", email: "ananya@nextcredglobal.com", role: "Super Admin", status: "Active", last: "2m ago", mfa: true },
    { id: "USR-02", name: "Rohit Bansal", email: "rohit@nextcredglobal.com", role: "Ops Manager", status: "Active", last: "18m ago", mfa: true },
    { id: "USR-03", name: "Sana Farooqui", email: "sana@nextcredglobal.com", role: "Verifier", status: "Active", last: "1h ago", mfa: true },
    { id: "USR-04", name: "Karan Deshmukh", email: "karan@nextcredglobal.com", role: "Verifier", status: "Invited", last: "—", mfa: false },
    { id: "USR-05", name: "Priya Menon", email: "priya@nextcredglobal.com", role: "Support", status: "Active", last: "3h ago", mfa: true },
    { id: "USR-06", name: "Vivek Shetty", email: "vivek@nextcredglobal.com", role: "Analyst", status: "Suspended", last: "2d ago", mfa: false },
  ]);
  const [newKind, setNewKind] = useState<string | null>(null);
  const [editing, setEditing] = useState<UserRow | null>(null);

  const roleTabs = ["All", "Super Admin", "Ops Manager", "Verifier", "Support", "Analyst"];
  const filtered = users.filter((u) => {
    if (tab !== "All" && u.role !== tab) return false;
    if (!(`${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase()))) return false;
    const st = filters.status;
    if (st?.length && !st.includes(u.status)) return false;
    const mfa = filters.mfa;
    if (mfa?.length && !mfa.includes(u.mfa ? "Enabled" : "Disabled")) return false;
    return true;
  });

  const onNew = (label: string) => {
    if (label === "Invite user") setNewKind(label);
    else if (label === "Bulk invite via CSV") toast({ title: "CSV import started", desc: "Awaiting file upload", tone: "info" });
    else toast({ title: `${label}`, desc: "Directory sync scheduled", tone: "info" });
  };

  return (
    <PortalShell role="admin">
      <PageHeader title="Users" subtitle="Manage internal team members, invite new users and control access."
        actions={<ActionBar
          filters={[{ key: "status", label: "Status", options: ["Active", "Invited", "Suspended"] }, { key: "mfa", label: "MFA", options: ["Enabled", "Disabled"] }]}
          activeFilters={filters}
          onFilterChange={setFilters}
          exportName="users"
          exportRows={() => filtered.map(({ id, name, email, role, status, mfa, last }) => ({ id, name, email, role, status, mfa: mfa ? "Yes" : "No", last }))}
          newOptions={[{ label: "Invite user", hint: "Send email invitation" }, { label: "Bulk invite via CSV" }, { label: "Import from SSO directory" }]}
          onNew={onNew}
        />}
      />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search users…" className="w-64 rounded-md border border-input bg-card py-1.5 pl-8 pr-2 text-sm outline-none ring-ring/40 focus:ring-2" />
        </div>
        <div className="flex gap-1 rounded-md border border-input bg-card p-0.5">
          {roleTabs.map((r) => <button key={r} onClick={() => setTab(r)} className={`rounded px-2.5 py-1 text-xs ${tab === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>{r}</button>)}
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-2.5 text-left font-medium">User</th>
              <th className="px-5 py-2.5 text-left font-medium">Role</th>
              <th className="px-5 py-2.5 text-left font-medium">MFA</th>
              <th className="px-5 py-2.5 text-left font-medium">Status</th>
              <th className="px-5 py-2.5 text-left font-medium">Last active</th>
              <th className="px-5 py-2.5 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-muted/40">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">{u.name.split(" ").map((s) => s[0]).join("")}</div>
                    <div><div className="font-medium">{u.name}</div><div className="text-xs text-muted-foreground">{u.email}</div></div>
                  </div>
                </td>
                <td className="px-5 py-3 text-xs"><span className="rounded-full bg-muted px-2 py-0.5">{u.role}</span></td>
                <td className="px-5 py-3">{u.mfa ? <CheckCircle2 className="h-4 w-4 text-success" /> : <AlertTriangle className="h-4 w-4 text-warning" />}</td>
                <td className="px-5 py-3"><span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${u.status === "Active" ? "bg-success/15 text-success" : u.status === "Invited" ? "bg-info/15 text-info" : "bg-destructive/15 text-destructive"}`}>{u.status}</span></td>
                <td className="px-5 py-3 text-xs text-muted-foreground">{u.last}</td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-1">
                    <IconBtn icon={<Edit3 className="h-3.5 w-3.5" />} tip="Edit" onClick={() => setEditing(u)} />
                    <IconBtn icon={<Lock className="h-3.5 w-3.5" />} tip="Reset password" onClick={() => {
                      if (!confirm(`Send password reset link to ${u.email}?`)) return;
                      toast({ title: "Password reset link sent", desc: u.email, tone: "success" });
                    }} />
                    <IconBtn icon={<Ban className="h-3.5 w-3.5" />} tip={u.status === "Suspended" ? "Reactivate" : "Suspend"} onClick={() => {
                      const suspending = u.status !== "Suspended";
                      if (!confirm(`${suspending ? "Suspend" : "Reactivate"} ${u.name}?`)) return;
                      setUsers((s) => s.map((x) => x.id === u.id ? { ...x, status: suspending ? "Suspended" : "Active" } : x));
                      toast({ title: suspending ? "User suspended" : "User reactivated", desc: u.name, tone: suspending ? "warning" : "success" });
                    }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FormModal
        open={newKind === "Invite user"}
        onClose={() => setNewKind(null)}
        title="Invite a new user"
        fields={[
          { name: "name", label: "Full name", required: true },
          { name: "email", label: "Work email", type: "email", required: true },
          { name: "role", label: "Role", type: "select", options: ["Ops Manager", "Verifier", "Support", "Analyst"], required: true },
        ]}
        submitLabel="Send invite"
        onSubmit={(v) => {
          const id = `USR-${String(users.length + 1).padStart(2, "0")}`;
          setUsers((s) => [...s, { id, name: v.name, email: v.email, role: v.role, status: "Invited", last: "—", mfa: false }]);
          toast({ title: "Invite sent", desc: v.email, tone: "success" });
        }}
      />

      <FormModal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing ? `Edit · ${editing.name}` : ""}
        fields={editing ? [
          { name: "name", label: "Full name", required: true, defaultValue: editing.name },
          { name: "email", label: "Email", type: "email", required: true, defaultValue: editing.email },
          { name: "role", label: "Role", type: "select", options: ["Super Admin", "Ops Manager", "Verifier", "Support", "Analyst"], required: true, defaultValue: editing.role },
          { name: "status", label: "Status", type: "select", options: ["Active", "Invited", "Suspended"], defaultValue: editing.status },
        ] : []}
        submitLabel="Save changes"
        onSubmit={(v) => {
          setUsers((s) => s.map((x) => x.id === editing!.id ? { ...x, ...v } : x));
          toast({ title: "User updated", desc: v.name, tone: "success" });
        }}
      />

      <ToastHost />
    </PortalShell>
  );
}

// ============================================================================
// ROLES & PERMISSIONS — per-role (no Super Admin column; SA has full access)
// ============================================================================
type PermRole = { key: string; name: string; scope: "Internal" | "Client" | "Vendor" | "Custom"; users: number; perms: Set<string> };

function RolesModule() {
  const permGroups = [
    { g: "Cases", items: ["View", "Create", "Assign", "Approve", "Reopen", "Delete"] },
    { g: "Clients", items: ["View", "Create", "Edit", "Delete", "Manage billing"] },
    { g: "Reports", items: ["View", "Generate", "Sign", "Publish", "Delete"] },
    { g: "Uploads", items: ["Upload proofs", "Geo-tag", "Sign"] },
    { g: "System", items: ["Workflows", "Packages", "API keys", "Audit logs", "Impersonate"] },
  ];
  const [roles, setRoles] = useState<PermRole[]>([
    { key: "admin", name: "Admin", scope: "Internal", users: 3, perms: new Set(["Cases:View","Cases:Create","Cases:Assign","Cases:Approve","Clients:View","Clients:Create","Clients:Edit","Reports:View","Reports:Generate","Reports:Sign","Reports:Publish","System:Workflows","System:Packages","System:Audit logs"]) },
    { key: "client", name: "Client", scope: "Client", users: 128, perms: new Set(["Cases:View","Reports:View"]) },
    { key: "verifier", name: "Verifier (Employee)", scope: "Internal", users: 42, perms: new Set(["Cases:View","Cases:Assign","Cases:Approve","Cases:Reopen","Reports:View","Reports:Generate","Uploads:Sign"]) },
    { key: "support", name: "Support", scope: "Internal", users: 6, perms: new Set(["Cases:View","Clients:View","Reports:View"]) },
    { key: "vendor", name: "Vendor", scope: "Vendor", users: 34, perms: new Set(["Cases:View","Uploads:Upload proofs","Uploads:Geo-tag"]) },
  ]);
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [selectedKey, setSelectedKey] = useState<string>("admin");
  const [newOpen, setNewOpen] = useState(false);

  const filteredRoles = roles.filter((r) => {
    const sc = filters.scope; if (sc?.length && !sc.includes(r.scope)) return false;
    return true;
  });
  const selected = roles.find((r) => r.key === selectedKey) || roles[0];

  const toggle = (k: string) => {
    setRoles((s) => s.map((r) => {
      if (r.key !== selected.key) return r;
      const next = new Set(r.perms);
      if (next.has(k)) next.delete(k); else next.add(k);
      return { ...r, perms: next };
    }));
  };

  return (
    <PortalShell role="admin">
      <PageHeader title="Roles & Permissions" subtitle="Assign permissions per role. Super Admin has full access by design and cannot be edited."
        actions={<ActionBar
          filters={[{ key: "scope", label: "Scope", options: ["Internal", "Client", "Vendor", "Custom"] }]}
          activeFilters={filters}
          onFilterChange={setFilters}
          exportName="roles"
          exportRows={() => filteredRoles.map((r) => ({ role: r.name, scope: r.scope, users: r.users, permissions: [...r.perms].join("; ") }))}
          newOptions={[{ label: "Create role", hint: "Blank template" }, { label: "Duplicate role", hint: `Copy ${selected.name}` }, { label: "Import policy JSON" }]}
          onNew={(l) => {
            if (l === "Import policy JSON") { toast({ title: "Awaiting JSON policy file", tone: "info" }); return; }
            setNewOpen(true);
          }}
        />}
      />

      <div className="mb-4 rounded-lg border border-primary/30 bg-primary/5 p-3 text-xs">
        <div className="flex items-center gap-2 font-semibold text-primary"><Shield className="h-4 w-4" /> Super Admin has full, non-editable access</div>
        <div className="mt-1 text-muted-foreground">Create scoped roles below (Admin, Client, Verifier, Vendor, Support, or custom) and assign them per person when onboarding.</div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="rounded-xl border border-border bg-card p-2 shadow-card">
          <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Roles ({filteredRoles.length})</div>
          <div className="space-y-1">
            {filteredRoles.map((r) => (
              <button key={r.key} onClick={() => setSelectedKey(r.key)} className={`flex w-full items-center justify-between rounded-md px-2 py-2 text-left text-sm ${selected.key === r.key ? "bg-primary/10 text-primary" : "hover:bg-muted"}`}>
                <div>
                  <div className="font-medium">{r.name}</div>
                  <div className="text-[11px] text-muted-foreground">{r.scope} · {r.users} users</div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 opacity-50" />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">{selected.name}</div>
              <div className="text-xs text-muted-foreground">{selected.scope} scope · {selected.users} users · {selected.perms.size} permissions</div>
            </div>
            <button onClick={() => toast({ title: "Permissions saved", desc: selected.name, tone: "success" })} className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Save changes</button>
          </div>
          <div className="space-y-4">
            {permGroups.map((grp) => (
              <div key={grp.g}>
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{grp.g}</div>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {grp.items.map((it) => {
                    const k = `${grp.g}:${it}`;
                    const on = selected.perms.has(k);
                    return (
                      <button key={k} onClick={() => toggle(k)} className={`flex items-center justify-between rounded-md border px-3 py-2 text-left text-sm ${on ? "border-primary bg-primary/10" : "border-input bg-background hover:bg-muted"}`}>
                        <span>{it}</span>
                        {on ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <div className="h-4 w-4 rounded-full border border-border" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FormModal
        open={newOpen}
        onClose={() => setNewOpen(false)}
        title="Create new role"
        fields={[
          { name: "name", label: "Role name", required: true, placeholder: "e.g. Regional Ops" },
          { name: "scope", label: "Scope", type: "select", options: ["Internal", "Client", "Vendor", "Custom"], required: true },
          { name: "desc", label: "Description", type: "textarea" },
        ]}
        submitLabel="Create role"
        onSubmit={(v) => {
          const key = v.name.toLowerCase().replace(/\s+/g, "-");
          setRoles((s) => [...s, { key, name: v.name, scope: v.scope as PermRole["scope"], users: 0, perms: new Set() }]);
          setSelectedKey(key);
          toast({ title: "Role created", desc: v.name, tone: "success" });
        }}
      />

      <ToastHost />
    </PortalShell>
  );
}

// ============================================================================
// CLIENTS
// ============================================================================
function ClientsModule() {
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [selected, setSelected] = useState<ClientRecord | null>(null);
  const [newKind, setNewKind] = useState<string | null>(null);

  const filtered = clients.filter((c) => {
    if (!(`${c.name} ${c.industry}`.toLowerCase().includes(q.toLowerCase()))) return false;
    const st = filters.status; if (st?.length && !st.includes(c.status)) return false;
    const ind = filters.industry; if (ind?.length && !ind.includes(c.industry)) return false;
    return true;
  });

  return (
    <PortalShell role="admin">
      <PageHeader title="Clients" subtitle="Enterprise accounts using the platform."
        actions={<ActionBar
          filters={[{ key: "status", label: "Status", options: ["Active", "Trial", "Paused"] }, { key: "industry", label: "Industry", options: [...new Set(clients.map((c) => c.industry))] }]}
          activeFilters={filters} onFilterChange={setFilters}
          exportName="clients"
          exportRows={() => filtered.map((c) => ({ id: c.id, name: c.name, industry: c.industry, status: c.status, cases: c.cases, tat: c.tat, spend: c.spend }))}
          newOptions={[{ label: "Onboard new client", hint: "Full workspace + billing" }, { label: "Start trial" }, { label: "Import from CRM" }]}
          onNew={(l) => setNewKind(l)}
        />}
      />
      <div className="mb-4 relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search clients by name or industry…" className="w-full max-w-md rounded-md border border-input bg-card py-2 pl-9 pr-3 text-sm outline-none ring-ring/40 focus:ring-2" />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <button key={c.id} onClick={() => setSelected(c)} className="group text-left rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elegant">
            <div className="flex items-start justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-xl text-base font-bold text-white" style={{ backgroundColor: c.color }}>{c.logo}</div>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${c.status === "Active" ? "bg-success/15 text-success" : c.status === "Trial" ? "bg-info/15 text-info" : "bg-muted text-muted-foreground"}`}>{c.status}</span>
            </div>
            <div className="mt-3 font-semibold">{c.name}</div>
            <div className="text-xs text-muted-foreground">{c.industry}</div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              <div><div className="font-semibold">{c.cases.toLocaleString()}</div><div className="text-muted-foreground">Cases</div></div>
              <div><div className="font-semibold">{c.tat}</div><div className="text-muted-foreground">TAT</div></div>
              <div><div className="font-semibold">{c.spend}</div><div className="text-muted-foreground">Spend</div></div>
            </div>
          </button>
        ))}
      </div>
      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.name : ""}>
        {selected && <ClientQuickView c={selected} />}
      </Drawer>

      <FormModal
        open={!!newKind}
        onClose={() => setNewKind(null)}
        title={newKind || ""}
        fields={newKind === "Import from CRM" ? [
          { name: "source", label: "CRM Source", type: "select", options: ["Salesforce", "HubSpot", "Zoho"], required: true },
          { name: "apiKey", label: "API Key", required: true },
        ] : [
          { name: "name", label: "Company name", required: true },
          { name: "industry", label: "Industry", type: "select", options: ["Financial Services", "Healthcare", "Logistics", "Technology", "Retail", "Manufacturing"], required: true },
          { name: "contactName", label: "Primary contact", required: true },
          { name: "contactEmail", label: "Contact email", type: "email", required: true },
          { name: "package", label: "Starter package", type: "select", options: ["Standard", "Executive", "KYC + AML", "Rapid"] },
        ]}
        submitLabel={newKind === "Start trial" ? "Start trial" : "Create"}
        onSubmit={(v) => toast({ title: `${newKind} · saved`, desc: v.name || v.source || "Saved", tone: "success" })}
      />

      <ToastHost />
    </PortalShell>
  );
}

function ClientQuickView({ c }: { c: ClientRecord }) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-3">
        {[["Cases", c.cases.toLocaleString()], ["Spend", c.spend], ["TAT", c.tat], ["Risk", `${c.risk}`]].map(([l, v]) => (
          <div key={l} className="rounded-lg border border-border p-3"><div className="text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div><div className="mt-0.5 text-lg font-semibold">{v}</div></div>
        ))}
      </div>
      <div className="rounded-lg border border-border p-4 text-sm">
        <div className="font-semibold">{c.contact.name}</div>
        <div className="mt-1 text-xs text-muted-foreground">{c.contact.email} · {c.contact.phone}</div>
      </div>
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Packages</div>
        <div className="flex flex-wrap gap-1.5">{c.packages.map((p) => <span key={p} className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs">{p}</span>)}</div>
      </div>
      <div className="rounded-lg border border-border">
        <div className="border-b border-border px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recent cases</div>
        <div className="divide-y divide-border">
          {c.recent.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-4 py-2 text-sm">
              <div><div className="font-medium">{r.candidate}</div><div className="text-xs text-muted-foreground">{r.stage}</div></div>
              <span className="text-xs text-muted-foreground">{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// EMPLOYEES
// ============================================================================
type Employee = { name: string; role: string; region: string; email: string; phone: string; load: number; kpi: string; tone: string; cases: number; joined: string };

function EmployeesModule() {
  const [team, setTeam] = useState<Employee[]>([
    { name: "Sana Farooqui", role: "Sr. Verifier", region: "West", email: "sana@nextcredglobal.com", phone: "+91 98200 12345", load: 82, kpi: "97%", tone: "success", cases: 1284, joined: "2023-04-12" },
    { name: "Karan Deshmukh", role: "Verifier", region: "North", email: "karan@nextcredglobal.com", phone: "+91 98100 22334", load: 64, kpi: "94%", tone: "success", cases: 812, joined: "2024-01-08" },
    { name: "Meera Iyer", role: "Verifier", region: "South", email: "meera@nextcredglobal.com", phone: "+91 90080 45678", load: 91, kpi: "89%", tone: "warning", cases: 1098, joined: "2022-11-19" },
    { name: "Aditya Kumar", role: "Verifier", region: "East", email: "aditya@nextcredglobal.com", phone: "+91 99030 78889", load: 45, kpi: "96%", tone: "success", cases: 502, joined: "2024-06-01" },
    { name: "Ritika Sen", role: "Analyst", region: "Central", email: "ritika@nextcredglobal.com", phone: "+91 98010 88112", load: 32, kpi: "99%", tone: "success", cases: 402, joined: "2025-02-20" },
    { name: "Nikhil Rao", role: "Verifier", region: "West", email: "nikhil@nextcredglobal.com", phone: "+91 90220 12010", load: 78, kpi: "88%", tone: "warning", cases: 704, joined: "2023-09-11" },
  ]);
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [selected, setSelected] = useState<Employee | null>(null);
  const [newOpen, setNewOpen] = useState(false);

  const filtered = team.filter((t) => {
    if (!(`${t.name} ${t.role} ${t.region}`.toLowerCase().includes(q.toLowerCase()))) return false;
    const r = filters.role; if (r?.length && !r.includes(t.role)) return false;
    const rg = filters.region; if (rg?.length && !rg.includes(t.region)) return false;
    return true;
  });

  return (
    <PortalShell role="admin">
      <PageHeader title="Employees" subtitle="Internal verifiers and analysts."
        actions={<ActionBar
          filters={[
            { key: "role", label: "Role", options: [...new Set(team.map((t) => t.role))] },
            { key: "region", label: "Region", options: [...new Set(team.map((t) => t.region))] },
          ]}
          activeFilters={filters} onFilterChange={setFilters}
          exportName="employees"
          exportRows={() => filtered.map(({ name, role, region, email, phone, load, kpi, cases, joined }) => ({ name, role, region, email, phone, workload: load, kpi, cases, joined }))}
          newOptions={[{ label: "Add employee", hint: "Manual entry" }, { label: "Assign region" }, { label: "Bulk import CSV" }]}
          onNew={(l) => l === "Add employee" ? setNewOpen(true) : toast({ title: l, tone: "info" })}
        />}
      />
      <div className="mb-4 relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search employees by name, role, or region…" className="w-full max-w-md rounded-md border border-input bg-card py-2 pl-9 pr-3 text-sm outline-none ring-ring/40 focus:ring-2" />
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <button key={t.email} onClick={() => setSelected(t)} className="text-left rounded-xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elegant">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary">{t.name.split(" ").map((s) => s[0]).join("")}</div>
              <div><div className="text-sm font-semibold">{t.name}</div><div className="text-xs text-muted-foreground">{t.role} · {t.region}</div></div>
            </div>
            <div className="mt-4 space-y-2">
              <div>
                <div className="mb-1 flex justify-between text-xs"><span className="text-muted-foreground">Workload</span><span className="font-semibold">{t.load}%</span></div>
                <div className="h-1.5 rounded-full bg-muted"><div className="h-full rounded-full" style={{ width: `${t.load}%`, backgroundColor: `var(--${t.load > 80 ? "warning" : "info"})` }} /></div>
              </div>
              <div className="flex items-center justify-between text-xs"><span className="text-muted-foreground">KPI</span><span className={`font-semibold text-${t.tone}`}>{t.kpi}</span></div>
            </div>
          </button>
        ))}
      </div>

      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.name : ""}>
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-primary/15 text-lg font-bold text-primary">{selected.name.split(" ").map((s) => s[0]).join("")}</div>
              <div>
                <div className="text-lg font-semibold">{selected.name}</div>
                <div className="text-sm text-muted-foreground">{selected.role} · {selected.region}</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[["Workload", `${selected.load}%`], ["KPI", selected.kpi], ["Cases", selected.cases.toLocaleString()]].map(([l, v]) => (
                <div key={l} className="rounded-lg border border-border p-3"><div className="text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div><div className="mt-0.5 text-lg font-semibold">{v}</div></div>
              ))}
            </div>
            <div className="rounded-lg border border-border p-4 space-y-2 text-sm">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground" /> {selected.email}</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" /> {selected.phone}</div>
              <div className="flex items-center gap-2"><Award className="h-4 w-4 text-muted-foreground" /> Joined {selected.joined}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toast({ title: "Message sent", desc: selected.name, tone: "success" })} className="flex-1 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">Message</button>
              <button onClick={() => toast({ title: "Assignments opened", desc: selected.name, tone: "info" })} className="flex-1 rounded-md border border-input bg-card px-3 py-2 text-sm">View assignments</button>
            </div>
          </div>
        )}
      </Drawer>

      <FormModal
        open={newOpen}
        onClose={() => setNewOpen(false)}
        title="Add employee"
        fields={[
          { name: "name", label: "Full name", required: true },
          { name: "email", label: "Work email", type: "email", required: true },
          { name: "phone", label: "Phone" },
          { name: "role", label: "Role", type: "select", options: ["Sr. Verifier", "Verifier", "Analyst"], required: true },
          { name: "region", label: "Region", type: "select", options: ["North", "South", "East", "West", "Central"], required: true },
        ]}
        submitLabel="Add employee"
        onSubmit={(v) => {
          setTeam((s) => [...s, { name: v.name, role: v.role, region: v.region, email: v.email, phone: v.phone || "—", load: 0, kpi: "—", tone: "info", cases: 0, joined: new Date().toISOString().slice(0, 10) }]);
          toast({ title: "Employee added", desc: v.name, tone: "success" });
        }}
      />

      <ToastHost />
    </PortalShell>
  );
}

// ============================================================================
// VENDORS
// ============================================================================
type Vendor = { name: string; city: string; coverage: string[]; rating: number; jobs: number; sla: string; email: string; phone: string; onboarded: string };

function VendorsModule() {
  const [vendors, setVendors] = useState<Vendor[]>([
    { name: "Sentinel Field Ops", city: "Bengaluru", coverage: ["KA", "TN", "AP"], rating: 4.8, jobs: 1284, sla: "98%", email: "ops@sentinel.in", phone: "+91 80412 22110", onboarded: "2022-06-14" },
    { name: "TrackWell India", city: "Mumbai", coverage: ["MH", "GJ"], rating: 4.6, jobs: 892, sla: "95%", email: "hello@trackwell.co", phone: "+91 22890 33344", onboarded: "2023-01-30" },
    { name: "Northlight Verifiers", city: "Delhi", coverage: ["DL", "HR", "UP"], rating: 4.9, jobs: 1108, sla: "99%", email: "ops@northlight.in", phone: "+91 11402 55667", onboarded: "2021-11-02" },
    { name: "Coastal Check", city: "Chennai", coverage: ["TN", "KL"], rating: 4.5, jobs: 512, sla: "94%", email: "team@coastalcheck.in", phone: "+91 44890 12009", onboarded: "2024-03-19" },
    { name: "Meridian Ground", city: "Kolkata", coverage: ["WB", "OD"], rating: 4.4, jobs: 401, sla: "91%", email: "hi@meridian.co.in", phone: "+91 33670 44201", onboarded: "2024-08-05" },
  ]);
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [selected, setSelected] = useState<Vendor | null>(null);
  const [newOpen, setNewOpen] = useState(false);

  const filtered = vendors.filter((v) => {
    if (!(`${v.name} ${v.city} ${v.coverage.join(" ")}`.toLowerCase().includes(q.toLowerCase()))) return false;
    const ct = filters.city; if (ct?.length && !ct.includes(v.city)) return false;
    return true;
  });

  return (
    <PortalShell role="admin">
      <PageHeader title="Vendors" subtitle="Field verification partners across regions."
        actions={<ActionBar
          filters={[{ key: "city", label: "City", options: [...new Set(vendors.map((v) => v.city))] }]}
          activeFilters={filters} onFilterChange={setFilters}
          exportName="vendors"
          exportRows={() => filtered.map(({ name, city, coverage, rating, jobs, sla, email, phone, onboarded }) => ({ name, city, coverage: coverage.join("/"), rating, jobs, sla, email, phone, onboarded }))}
          newOptions={[{ label: "Register vendor", hint: "Manual onboarding" }, { label: "Send RFP" }, { label: "Bulk import CSV" }]}
          onNew={(l) => l === "Register vendor" ? setNewOpen(true) : toast({ title: l, tone: "info" })}
        />}
      />
      <div className="mb-4 relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search vendors by name, city, or coverage…" className="w-full max-w-md rounded-md border border-input bg-card py-2 pl-9 pr-3 text-sm outline-none ring-ring/40 focus:ring-2" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.map((v) => (
          <button key={v.name} onClick={() => setSelected(v)} className="text-left rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-elegant">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">{v.name}</div>
                <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {v.city}</div>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-warning/15 px-2 py-0.5 text-xs font-semibold text-warning"><Star className="h-3 w-3 fill-warning" /> {v.rating}</div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1">{v.coverage.map((c) => <span key={c} className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold">{c}</span>)}</div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-md bg-muted/40 p-2"><div className="text-muted-foreground">Jobs completed</div><div className="mt-0.5 font-semibold">{v.jobs.toLocaleString()}</div></div>
              <div className="rounded-md bg-muted/40 p-2"><div className="text-muted-foreground">SLA</div><div className="mt-0.5 font-semibold">{v.sla}</div></div>
            </div>
          </button>
        ))}
      </div>

      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.name : ""}>
        {selected && (
          <div className="space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-lg font-semibold">{selected.name}</div>
                <div className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {selected.city}</div>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-warning/15 px-2.5 py-1 text-sm font-semibold text-warning"><Star className="h-4 w-4 fill-warning" /> {selected.rating}</div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[["Jobs", selected.jobs.toLocaleString()], ["SLA", selected.sla], ["Regions", `${selected.coverage.length}`]].map(([l, v]) => (
                <div key={l} className="rounded-lg border border-border p-3"><div className="text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div><div className="mt-0.5 text-lg font-semibold">{v}</div></div>
              ))}
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Coverage</div>
              <div className="flex flex-wrap gap-1">{selected.coverage.map((c) => <span key={c} className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold">{c}</span>)}</div>
            </div>
            <div className="rounded-lg border border-border p-4 space-y-2 text-sm">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground" /> {selected.email}</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" /> {selected.phone}</div>
              <div className="flex items-center gap-2"><Award className="h-4 w-4 text-muted-foreground" /> Onboarded {selected.onboarded}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toast({ title: "Message sent", desc: selected.name, tone: "success" })} className="flex-1 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">Message vendor</button>
              <button onClick={() => toast({ title: "Job dispatched", desc: selected.name, tone: "success" })} className="flex-1 rounded-md border border-input bg-card px-3 py-2 text-sm">Dispatch job</button>
            </div>
          </div>
        )}
      </Drawer>

      <FormModal
        open={newOpen}
        onClose={() => setNewOpen(false)}
        title="Register vendor"
        fields={[
          { name: "name", label: "Vendor name", required: true },
          { name: "city", label: "Headquarter city", required: true },
          { name: "coverage", label: "Coverage states (comma separated)", placeholder: "MH, GJ, RJ" },
          { name: "email", label: "Contact email", type: "email", required: true },
          { name: "phone", label: "Phone" },
        ]}
        submitLabel="Register"
        onSubmit={(v) => {
          const coverage = (v.coverage || "").split(",").map((s) => s.trim()).filter(Boolean);
          setVendors((s) => [...s, { name: v.name, city: v.city, coverage, rating: 0, jobs: 0, sla: "—", email: v.email, phone: v.phone || "—", onboarded: new Date().toISOString().slice(0, 10) }]);
          toast({ title: "Vendor registered", desc: v.name, tone: "success" });
        }}
      />

      <ToastHost />
    </PortalShell>
  );
}

// ============================================================================
// CANDIDATES
// ============================================================================
type Candidate = { id: string; name: string; client: string; stage: string; tat: string; status: string; tone: "success" | "warning" | "info" | "destructive" };

function CandidatesModule() {
  const [cands] = useState<Candidate[]>([
    { id: "CND-8811", name: "Anaya Sharma", client: "Acme Technologies", stage: "Employment", tat: "3h", status: "In Progress", tone: "info" },
    { id: "CND-8812", name: "Rahul Verma", client: "Meridian Bank", stage: "Court", tat: "1d 4h", status: "Awaiting", tone: "warning" },
    { id: "CND-8813", name: "Priya Nair", client: "Northwind Hospitals", stage: "Address", tat: "—", status: "Cleared", tone: "success" },
    { id: "CND-8814", name: "Vikram Joshi", client: "Zephyr Logistics", stage: "Education", tat: "Escalated", status: "Discrepancy", tone: "destructive" },
    { id: "CND-8815", name: "Meera Patel", client: "Ironforge", stage: "Identity", tat: "45m", status: "In Progress", tone: "info" },
    { id: "CND-8816", name: "Arjun Malhotra", client: "Acme Technologies", stage: "Address", tat: "2h", status: "In Progress", tone: "info" },
    { id: "CND-8817", name: "Kavita Iyer", client: "Meridian Bank", stage: "Report", tat: "—", status: "Cleared", tone: "success" },
    { id: "CND-8818", name: "Rohan Gupta", client: "Northwind Hospitals", stage: "Employment", tat: "6h", status: "In Progress", tone: "info" },
  ]);
  const [q, setQ] = useState("");
  const [client, setClient] = useState<string>("All");
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [newKind, setNewKind] = useState<string | null>(null);

  const clientOptions = ["All", ...Array.from(new Set(cands.map((c) => c.client)))];
  const filtered = cands.filter((c) => {
    if (client !== "All" && c.client !== client) return false;
    if (!(`${c.name} ${c.id} ${c.client}`.toLowerCase().includes(q.toLowerCase()))) return false;
    const st = filters.status; if (st?.length && !st.includes(c.status)) return false;
    const sg = filters.stage; if (sg?.length && !sg.includes(c.stage)) return false;
    return true;
  });

  return (
    <PortalShell role="admin">
      <PageHeader title="Candidates" subtitle="Every candidate onboarded across every client."
        actions={<ActionBar
          filters={[
            { key: "status", label: "Status", options: ["In Progress", "Awaiting", "Cleared", "Discrepancy"] },
            { key: "stage", label: "Stage", options: [...new Set(cands.map((c) => c.stage))] },
          ]}
          activeFilters={filters} onFilterChange={setFilters}
          exportName={`candidates-${client === "All" ? "all" : client.toLowerCase().replace(/\s+/g, "-")}`}
          exportRows={() => filtered.map(({ id, name, client: cl, stage, status, tat }) => ({ id, name, client: cl, stage, status, tat }))}
          newOptions={[{ label: "Add candidate", hint: "Manual entry" }, { label: "Bulk import", hint: "CSV / Excel" }, { label: "Invite via link" }]}
          onNew={(l) => setNewKind(l)}
        />}
      />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search candidates…" className="w-64 rounded-md border border-input bg-card py-2 pl-9 pr-3 text-sm outline-none ring-ring/40 focus:ring-2" />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium text-muted-foreground">Client:</label>
          <select value={client} onChange={(e) => setClient(e.target.value)} className="rounded-md border border-input bg-card px-3 py-2 text-sm outline-none ring-ring/40 focus:ring-2">
            {clientOptions.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="text-xs text-muted-foreground">{filtered.length} of {cands.length} candidates</div>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr><th className="px-5 py-2.5 text-left">ID</th><th className="px-5 py-2.5 text-left">Candidate</th><th className="px-5 py-2.5 text-left">Client</th><th className="px-5 py-2.5 text-left">Stage</th><th className="px-5 py-2.5 text-left">Status</th><th className="px-5 py-2.5 text-right">TAT</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-muted/40">
                <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{c.id}</td>
                <td className="px-5 py-3 font-medium">{c.name}</td>
                <td className="px-5 py-3 text-muted-foreground">{c.client}</td>
                <td className="px-5 py-3">{c.stage}</td>
                <td className="px-5 py-3"><span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${{success: "bg-success/15 text-success", warning: "bg-warning/15 text-warning", info: "bg-info/15 text-info", destructive: "bg-destructive/15 text-destructive"}[c.tone]}`}>{c.status}</span></td>
                <td className="px-5 py-3 text-right text-xs text-muted-foreground">{c.tat}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FormModal
        open={!!newKind}
        onClose={() => setNewKind(null)}
        title={newKind || ""}
        fields={newKind === "Bulk import" ? [
          { name: "client", label: "Client", type: "select", options: clientOptions.filter((c) => c !== "All"), required: true },
          { name: "package", label: "Package", type: "select", options: ["Standard", "Executive", "KYC + AML", "Rapid"] },
        ] : [
          { name: "name", label: "Candidate name", required: true },
          { name: "email", label: "Email", type: "email", required: true },
          { name: "client", label: "Client", type: "select", options: clientOptions.filter((c) => c !== "All"), required: true },
          { name: "package", label: "Package", type: "select", options: ["Standard", "Executive", "KYC + AML", "Rapid"], required: true },
        ]}
        submitLabel={newKind === "Invite via link" ? "Send invite" : "Create"}
        onSubmit={(v) => toast({ title: `${newKind} · saved`, desc: v.name || v.client, tone: "success" })}
      />

      <ToastHost />
    </PortalShell>
  );
}

// ============================================================================
// VERIFICATION
// ============================================================================
function WorkflowsModule() {
  const stages = [
    { name: "Identity", icon: Fingerprint, auto: true, sla: "1h" },
    { name: "Document", icon: FileText, auto: true, sla: "2h" },
    { name: "Address", icon: Home, auto: false, sla: "24h" },
    { name: "Education", icon: GraduationCap, auto: true, sla: "48h" },
    { name: "Employment", icon: Briefcase, auto: false, sla: "48h" },
    { name: "Court", icon: Gavel, auto: false, sla: "24h" },
    { name: "Report", icon: FileSignature, auto: true, sla: "1h" },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="Workflow Builder" subtitle="Design verification pipelines with parallel and sequential stages."
        actions={<ActionBar newOptions={[{ label: "Blank workflow" }, { label: "From template" }, { label: "Clone existing" }]} onNew={() => {}} />}
      />
      <div className="mb-4 flex flex-wrap gap-2">
        {["Standard BGV", "Executive Deep Dive", "KYC + AML", "Rapid Onboarding", "Medical License"].map((n, i) => (
          <button key={n} className={`rounded-md border px-3 py-1.5 text-xs font-medium ${i === 0 ? "border-primary bg-primary/10 text-primary" : "border-input bg-card"}`}>{n}</button>
        ))}
      </div>
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <div><div className="text-sm font-semibold">Standard BGV · Pipeline</div><div className="text-xs text-muted-foreground">7 stages · avg TAT 4.2h · used by 42 clients</div></div>
          <button className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"><PlayCircle className="h-3.5 w-3.5" /> Test run</button>
        </div>
        <div className="flex flex-wrap items-stretch gap-2 overflow-x-auto">
          {stages.map((s, i) => (
            <div key={s.name} className="flex items-center gap-2">
              <div className="w-40 rounded-lg border border-border bg-background p-3">
                <div className="flex items-center gap-2"><s.icon className="h-4 w-4 text-primary" /><span className="text-sm font-medium">{s.name}</span></div>
                <div className="mt-2 flex items-center justify-between text-[10px]">
                  <span className={`rounded-full px-1.5 py-0.5 ${s.auto ? "bg-info/15 text-info" : "bg-warning/15 text-warning"}`}>{s.auto ? "Auto" : "Manual"}</span>
                  <span className="text-muted-foreground">SLA {s.sla}</span>
                </div>
              </div>
              {i < stages.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
            </div>
          ))}
        </div>
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function PackagesModule() {
  const pkgs = [
    { name: "Rapid Onboarding", price: "₹180", checks: 3, tat: "1h", clients: 24 },
    { name: "Standard BGV", price: "₹450", checks: 7, tat: "4h", clients: 82 },
    { name: "Executive Deep Dive", price: "₹1,200", checks: 12, tat: "24h", clients: 18 },
    { name: "KYC + AML", price: "₹380", checks: 5, tat: "2h", clients: 41 },
    { name: "Medical License", price: "₹620", checks: 6, tat: "48h", clients: 6 },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="Package Builder" subtitle="Compose reusable verification bundles for clients."
        actions={<ActionBar newOptions={[{ label: "New package" }, { label: "Clone package" }]} onNew={() => {}} />}
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pkgs.map((p) => (
          <div key={p.name} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div><div className="text-sm font-semibold">{p.name}</div><div className="mt-0.5 text-xs text-muted-foreground">{p.checks} checks · {p.tat} avg</div></div>
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div className="mt-4 text-3xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{p.price}<span className="text-xs font-normal text-muted-foreground">/case</span></div>
            <div className="mt-3 text-xs text-muted-foreground">Used by <span className="font-semibold text-foreground">{p.clients}</span> clients</div>
            <button className="mt-4 w-full rounded-md border border-input bg-background py-2 text-xs font-semibold hover:bg-muted">Edit package</button>
          </div>
        ))}
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function ServicesModule() {
  const svc = [
    { name: "Identity Verification", icon: Fingerprint, price: "₹40", volume: "2.4k/mo" },
    { name: "PAN Verification", icon: FileText, price: "₹18", volume: "8.1k/mo" },
    { name: "Aadhaar (offline)", icon: Shield, price: "₹22", volume: "6.4k/mo" },
    { name: "Address (physical)", icon: Home, price: "₹210", volume: "1.1k/mo" },
    { name: "Education (direct)", icon: GraduationCap, price: "₹280", volume: "820/mo" },
    { name: "Employment", icon: Briefcase, price: "₹190", volume: "1.9k/mo" },
    { name: "Court records", icon: Gavel, price: "₹340", volume: "610/mo" },
    { name: "Global Watchlist", icon: Globe, price: "₹95", volume: "3.2k/mo" },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="Services" subtitle="Individual verification services offered on the platform."
        actions={<ActionBar newOptions={[{ label: "Add service" }, { label: "Integrate source" }]} onNew={() => {}} />}
      />
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {svc.map((s) => (
          <div key={s.name} className="rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary"><s.icon className="h-4 w-4" /></div>
            <div className="mt-3 text-sm font-semibold">{s.name}</div>
            <div className="mt-2 flex items-center justify-between text-xs"><span className="text-muted-foreground">{s.volume}</span><span className="font-semibold">{s.price}</span></div>
          </div>
        ))}
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function IntelligenceModule() {
  const [q, setQ] = useState("Acme");
  return (
    <PortalShell role="admin">
      <PageHeader title="Company Intelligence" subtitle="Live lookup across MCA, GST, ROC, credit bureaus, and sanctions." />
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search company, CIN, GSTIN, PAN…" className="w-full rounded-lg border border-input bg-background py-4 pl-12 pr-4 text-base outline-none ring-ring/40 focus:ring-2" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {["MCA", "GST", "ROC", "Credit Bureau", "Sanctions", "PEP", "Adverse Media"].map((s) => (
            <span key={s} className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 px-2.5 py-1"><CheckCircle2 className="h-3 w-3 text-success" /> {s}</span>
          ))}
        </div>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-base font-semibold">Acme Technologies Pvt Ltd</div>
              <div className="mt-0.5 text-xs text-muted-foreground">CIN: U72200KA2014PTC073321 · Bengaluru, KA</div>
            </div>
            <span className="rounded-full bg-success/15 px-2 py-0.5 text-xs font-semibold text-success">Active</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
            {[["Incorp.", "12 Mar 2014"], ["Paid-up capital", "₹4.2 Cr"], ["Employees", "1,284"], ["Directors", "6"], ["GSTINs", "3"], ["Compliance", "97/100"]].map(([l, v]) => (
              <div key={l} className="rounded-md bg-muted/40 p-2"><div className="text-muted-foreground">{l}</div><div className="mt-0.5 font-semibold">{v}</div></div>
            ))}
          </div>
          <div className="mt-5">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Directors & KMP</div>
            <div className="space-y-2">
              {["Nandini Rao (MD)", "Aditya Kapoor (CFO)", "Rahul Verma (CTO)"].map((d) => (
                <div key={d} className="flex items-center justify-between rounded-md border border-border p-2.5 text-sm"><span>{d}</span><span className="text-xs text-muted-foreground">Clean</span></div>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="mb-3 text-sm font-semibold">Risk signals</div>
          <div className="space-y-2 text-xs">
            {[{ l: "GST filings", t: "success", v: "Up to date" }, { l: "Sanctions", t: "success", v: "Clean" }, { l: "Litigation", t: "warning", v: "1 civil case" }, { l: "Credit rating", t: "info", v: "BBB+" }].map((r) => (
              <div key={r.l} className="flex items-center justify-between rounded-md border border-border p-2.5"><span>{r.l}</span><span className={`font-semibold text-${r.t}`}>{r.v}</span></div>
            ))}
          </div>
        </div>
      </div>
      <ToastHost />
    </PortalShell>
  );
}

// ============================================================================
// OPERATIONS
// ============================================================================
function BillingModule() {
  const invoices = [
    { id: "INV-2026-0781", client: "Acme Technologies", amount: "₹4,28,000", due: "2026-08-01", status: "Paid" },
    { id: "INV-2026-0782", client: "Meridian Bank", amount: "₹5,81,000", due: "2026-08-05", status: "Pending" },
    { id: "INV-2026-0783", client: "Northwind Hospitals", amount: "₹42,000", due: "2026-08-10", status: "Draft" },
    { id: "INV-2026-0784", client: "Zephyr Logistics", amount: "₹3,15,000", due: "2026-07-28", status: "Overdue" },
    { id: "INV-2026-0785", client: "Ironforge Manufacturing", amount: "₹1,83,000", due: "2026-08-14", status: "Pending" },
  ];
  const tone: Record<string, string> = { Paid: "bg-success/15 text-success", Pending: "bg-info/15 text-info", Draft: "bg-muted text-muted-foreground", Overdue: "bg-destructive/15 text-destructive" };
  return (
    <PortalShell role="admin">
      <PageHeader title="Billing & Invoices" subtitle="Revenue, outstanding balances, and invoice management."
        actions={<ActionBar newOptions={[{ label: "Generate invoice" }, { label: "Send reminders" }]} onNew={() => {}} />}
      />
      <div className="mb-6 grid gap-3 sm:grid-cols-4">
        {[["MRR", "₹1.42Cr", "success"], ["Outstanding", "₹18.3L", "warning"], ["Overdue", "₹3.15L", "destructive"], ["Collected (MTD)", "₹94.2L", "info"]].map(([l, v, t]) => (
          <div key={l} className="rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
            <div className="mt-1 text-2xl font-semibold">{v}</div>
            <div className={`mt-1 h-1 rounded-full`} style={{ backgroundColor: `var(--${t})` }} />
          </div>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr><th className="px-5 py-2.5 text-left">Invoice</th><th className="px-5 py-2.5 text-left">Client</th><th className="px-5 py-2.5 text-left">Amount</th><th className="px-5 py-2.5 text-left">Due</th><th className="px-5 py-2.5 text-left">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {invoices.map((i) => (
              <tr key={i.id} className="hover:bg-muted/40">
                <td className="px-5 py-3 font-mono text-xs">{i.id}</td>
                <td className="px-5 py-3 font-medium">{i.client}</td>
                <td className="px-5 py-3 font-semibold">{i.amount}</td>
                <td className="px-5 py-3 text-muted-foreground">{i.due}</td>
                <td className="px-5 py-3"><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tone[i.status]}`}>{i.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function ReportsModule() {
  const reports = [
    { name: "Anaya Sharma — Standard BGV", client: "Acme", verdict: "Clear", tone: "success", size: "412 KB" },
    { name: "Rahul Verma — KYC + AML", client: "Meridian", verdict: "Attention", tone: "warning", size: "618 KB" },
    { name: "Priya Nair — Medical License", client: "Northwind", verdict: "Clear", tone: "success", size: "290 KB" },
    { name: "Vikram Joshi — Executive DD", client: "Zephyr", verdict: "Discrepancy", tone: "destructive", size: "1.2 MB" },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="Reports" subtitle="Signed, exportable verification reports."
        actions={<ActionBar newOptions={[{ label: "Bulk generate" }, { label: "Custom template" }]} onNew={() => {}} />}
      />
      <div className="grid gap-3">
        {reports.map((r) => (
          <div key={r.name} className="flex items-center justify-between rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary"><FileSignature className="h-5 w-5" /></div>
              <div><div className="text-sm font-semibold">{r.name}</div><div className="text-xs text-muted-foreground">{r.client} · {r.size}</div></div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${{success: "bg-success/15 text-success", warning: "bg-warning/15 text-warning", destructive: "bg-destructive/15 text-destructive"}[r.tone]}`}>{r.verdict}</span>
              <button className="rounded-md border border-input bg-background px-3 py-1.5 text-xs">Preview</button>
              <button className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Download</button>
            </div>
          </div>
        ))}
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function NotificationsModule() {
  const feed = [
    { t: "5 new candidates uploaded documents", d: "2m ago", tone: "info" },
    { t: "Vendor Sentinel completed 12 field visits", d: "15m ago", tone: "success" },
    { t: "Discrepancy flagged on BGV-24814", d: "1h ago", tone: "destructive" },
    { t: "Invoice INV-2026-0784 overdue by 3 days", d: "2h ago", tone: "warning" },
    { t: "API key `prod_acme_v2` rotated", d: "5h ago", tone: "info" },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="Notifications" subtitle="Realtime platform events and rules."
        actions={<ActionBar newOptions={[{ label: "Notification rule" }, { label: "Broadcast" }]} onNew={() => {}} />}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-4 shadow-card">
          <div className="mb-3 flex items-center justify-between"><div className="text-sm font-semibold">Live feed</div><span className="inline-flex items-center gap-1 text-xs text-success"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" /> Streaming</span></div>
          <div className="space-y-3">
            {feed.map((f) => (
              <div key={f.t} className="flex items-start gap-3 rounded-md border border-border p-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: `var(--${f.tone})` }} />
                <div className="flex-1"><div className="text-sm">{f.t}</div><div className="mt-0.5 text-xs text-muted-foreground">{f.d}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 shadow-card">
          <div className="mb-3 text-sm font-semibold">Channels</div>
          {[["Email", true], ["Slack", true], ["SMS", false], ["Webhook", true], ["In-app", true]].map(([c, on]) => (
            <div key={c as string} className="flex items-center justify-between border-t border-border py-2 text-sm first:border-t-0">
              <span>{c}</span>
              <span className={`h-5 w-9 rounded-full ${on ? "bg-primary" : "bg-muted"} relative`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${on ? "left-4" : "left-0.5"}`} /></span>
            </div>
          ))}
        </div>
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function AuditModule() {
  const logs = [
    { t: "2026-07-15 22:41:12", who: "ananya@nextcredglobal.com", act: "signed report", tgt: "BGV-24815", ip: "10.4.1.24" },
    { t: "2026-07-15 22:38:04", who: "system", act: "workflow.executed", tgt: "Standard BGV v3", ip: "internal" },
    { t: "2026-07-15 22:35:51", who: "rohit@nextcredglobal.com", act: "assigned case", tgt: "BGV-24816 → Sana", ip: "10.4.1.11" },
    { t: "2026-07-15 22:30:19", who: "sana@nextcredglobal.com", act: "reviewed document", tgt: "aadhaar_9821.pdf", ip: "10.4.1.55" },
    { t: "2026-07-15 22:12:03", who: "webhook", act: "delivered event", tgt: "case.updated", ip: "external" },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="Audit Logs" subtitle="Every action is recorded — immutable and tamper-evident."
        actions={<ActionBar
          filters={[{ key: "actor", label: "Actor", options: ["User", "System", "Webhook"] }, { key: "severity", label: "Severity", options: ["Info", "Warning", "Critical"] }]}
          activeFilters={{}} onFilterChange={() => {}}
        />}
      />
      <div className="overflow-hidden rounded-xl border border-border bg-card font-mono text-xs shadow-card">
        {logs.map((l) => (
          <div key={l.t} className="grid grid-cols-12 gap-3 border-b border-border px-5 py-2.5 last:border-b-0 hover:bg-muted/40">
            <div className="col-span-3 text-muted-foreground">{l.t}</div>
            <div className="col-span-2 text-info">{l.who}</div>
            <div className="col-span-3">{l.act}</div>
            <div className="col-span-3 truncate">{l.tgt}</div>
            <div className="col-span-1 text-right text-muted-foreground">{l.ip}</div>
          </div>
        ))}
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function ApiModule() {
  const keys = [
    { name: "prod_acme_v2", scope: "read+write", created: "12 Mar 2025", last: "2m ago" },
    { name: "prod_meridian_kyc", scope: "read+write", created: "01 Feb 2025", last: "1h ago" },
    { name: "sandbox_default", scope: "read", created: "22 Jun 2026", last: "3d ago" },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="API Management" subtitle="Issue, rotate and monitor API keys."
        actions={<ActionBar newOptions={[{ label: "Generate key" }, { label: "OAuth client" }]} onNew={() => {}} />}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {keys.map((k) => (
          <div key={k.name} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between"><span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs">{k.name}</span><button onClick={() => toast({ title: "Copied key", tone: "success" })} className="text-muted-foreground hover:text-foreground"><Copy className="h-3.5 w-3.5" /></button></div>
            <div className="mt-3 text-xs text-muted-foreground">Scope: <span className="text-foreground font-medium">{k.scope}</span></div>
            <div className="mt-1 text-xs text-muted-foreground">Created: {k.created}</div>
            <div className="mt-1 text-xs text-muted-foreground">Last used: {k.last}</div>
            <div className="mt-4 flex gap-2"><button className="flex-1 rounded-md border border-input py-1.5 text-xs">Rotate</button><button className="flex-1 rounded-md border border-destructive/30 py-1.5 text-xs text-destructive">Revoke</button></div>
          </div>
        ))}
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function TemplatesModule() {
  const templates = [
    { name: "Candidate invite", type: "Email", uses: 4820 },
    { name: "Document reminder", type: "Email + SMS", uses: 2140 },
    { name: "Report ready", type: "Email", uses: 12908 },
    { name: "Vendor assignment", type: "Slack", uses: 1284 },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="Templates" subtitle="Reusable email, SMS and in-app templates."
        actions={<ActionBar newOptions={[{ label: "New email template" }, { label: "New SMS template" }]} onNew={() => {}} />}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-4 shadow-card">
          {templates.map((t) => (
            <div key={t.name} className="flex items-center justify-between border-t border-border py-3 first:border-t-0 first:pt-0">
              <div><div className="text-sm font-medium">{t.name}</div><div className="text-xs text-muted-foreground">{t.type} · {t.uses.toLocaleString()} sent</div></div>
              <button className="text-xs text-primary hover:underline">Edit</button>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <div className="mb-3 text-sm font-semibold">Preview · Candidate invite</div>
          <div className="rounded-lg border border-border bg-background p-5">
            <div className="text-xs text-muted-foreground">Subject</div>
            <div className="mb-3 text-sm font-semibold">Complete your background verification with {"{{client_name}}"}</div>
            <div className="text-sm">Hi {"{{candidate_first_name}}"},</div>
            <div className="mt-2 text-sm text-muted-foreground">You've been invited to complete a background check. Please upload your documents securely at the link below.</div>
            <button className="mt-4 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">Start verification</button>
          </div>
        </div>
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function StorageModule() {
  return (
    <PortalShell role="admin">
      <PageHeader title="Storage" subtitle="Encrypted document vault — S3-compatible, field-level keys."
        actions={<ActionBar newOptions={[{ label: "Upload files" }, { label: "New bucket" }]} onNew={() => {}} />}
      />
      <div className="mb-6 grid gap-3 sm:grid-cols-4">
        {[["Files", "418,214"], ["Storage used", "1.42 TB"], ["Buckets", "12"], ["Encrypted", "100%"]].map(([l, v]) => (
          <div key={l} className="rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
            <div className="mt-1 text-2xl font-semibold">{v}</div>
          </div>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr><th className="px-5 py-2.5 text-left">Bucket</th><th className="px-5 py-2.5 text-left">Region</th><th className="px-5 py-2.5 text-left">Objects</th><th className="px-5 py-2.5 text-left">Size</th><th className="px-5 py-2.5 text-left">Retention</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[
              { b: "candidate-docs-prod", r: "ap-south-1", o: "312,844", s: "1.08 TB", ret: "7 years" },
              { b: "vendor-proofs-prod", r: "ap-south-1", o: "82,110", s: "241 GB", ret: "3 years" },
              { b: "reports-signed", r: "ap-south-1", o: "18,204", s: "94 GB", ret: "10 years" },
              { b: "temp-uploads", r: "ap-south-1", o: "5,056", s: "12 GB", ret: "24 hours" },
            ].map((r) => (
              <tr key={r.b}><td className="px-5 py-3 font-mono text-xs">{r.b}</td><td className="px-5 py-3">{r.r}</td><td className="px-5 py-3">{r.o}</td><td className="px-5 py-3">{r.s}</td><td className="px-5 py-3 text-muted-foreground">{r.ret}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function MasterModule() {
  const lists = [
    { name: "Verification stages", count: 8 },
    { name: "Document types", count: 42 },
    { name: "Discrepancy reasons", count: 26 },
    { name: "Countries", count: 194 },
    { name: "States (India)", count: 36 },
    { name: "ID document types", count: 12 },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="Master Data" subtitle="Central reference data used across the platform."
        actions={<ActionBar newOptions={[{ label: "New list" }, { label: "Import CSV" }]} onNew={() => {}} />}
      />
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {lists.map((l) => (
          <button key={l.name} onClick={() => toast({ title: l.name, desc: "Opening editor" })} className="group text-left rounded-xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5">
            <div className="flex items-center justify-between"><div className="text-sm font-semibold">{l.name}</div><ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" /></div>
            <div className="mt-2 text-xs text-muted-foreground">{l.count} entries</div>
          </button>
        ))}
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function SupportModule() {
  const tickets = [
    { id: "SUP-1024", subj: "Aadhaar OTP failing intermittently", client: "Meridian Bank", priority: "High", tone: "destructive", age: "1h" },
    { id: "SUP-1023", subj: "Bulk upload CSV template", client: "Zephyr Logistics", priority: "Low", tone: "info", age: "3h" },
    { id: "SUP-1022", subj: "Report signing certificate expiry", client: "Acme", priority: "Medium", tone: "warning", age: "5h" },
    { id: "SUP-1021", subj: "Vendor invoice mismatch", client: "Ironforge", priority: "Medium", tone: "warning", age: "1d" },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="Support" subtitle="Client tickets and escalations."
        actions={<ActionBar newOptions={[{ label: "New ticket" }, { label: "Escalation" }]} onNew={() => {}} />}
      />
      <div className="grid gap-3">
        {tickets.map((t) => (
          <div key={t.id} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary"><LifeBuoy className="h-5 w-5" /></div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2"><span className="font-mono text-xs text-muted-foreground">{t.id}</span><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${{destructive: "bg-destructive/15 text-destructive", warning: "bg-warning/15 text-warning", info: "bg-info/15 text-info"}[t.tone]}`}>{t.priority}</span></div>
              <div className="mt-0.5 truncate text-sm font-medium">{t.subj}</div>
              <div className="text-xs text-muted-foreground">{t.client} · {t.age} ago</div>
            </div>
            <button className="rounded-md border border-input bg-background px-3 py-1.5 text-xs">Open</button>
          </div>
        ))}
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function SettingsModule() {
  const [tab, setTab] = useState("General");
  const tabs = ["General", "Branding", "Security", "Integrations", "Billing", "Notifications"];
  return (
    <PortalShell role="admin">
      <PageHeader title="Settings" subtitle="Platform-wide configuration." />
      <div className="mb-5 flex flex-wrap gap-1 border-b border-border">
        {tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`border-b-2 px-3 py-2 text-sm ${tab === t ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{t}</button>)}
      </div>
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        {tab === "General" && (
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Organization name" value="Nextcred Global" />
            <Field label="Support email" value="support@nextcredglobal.com" />
            <Field label="Timezone" value="Asia/Kolkata" />
            <Field label="Default language" value="English (India)" />
          </div>
        )}
        {tab === "Branding" && <div className="text-sm text-muted-foreground">Upload logo, set brand colors, configure email header/footer.</div>}
        {tab === "Security" && <div className="space-y-3 text-sm"><Toggle label="Require MFA for all staff" on /><Toggle label="Enforce SSO (SAML)" on={false} /><Toggle label="IP allowlist" on /><Toggle label="Session timeout after 30 min" on /></div>}
        {tab === "Integrations" && <div className="grid gap-3 sm:grid-cols-3">{["Slack", "Microsoft Teams", "Zapier", "Workday", "Greenhouse", "SAP SuccessFactors"].map((n) => <div key={n} className="flex items-center justify-between rounded-md border border-border p-3 text-sm"><span>{n}</span><button className="text-xs text-primary">Connect</button></div>)}</div>}
        {tab === "Billing" && <div className="text-sm text-muted-foreground">Manage billing plan, payment method, and tax details.</div>}
        {tab === "Notifications" && <div className="text-sm text-muted-foreground">Default notification preferences for new users.</div>}
      </div>
      <ToastHost />
    </PortalShell>
  );
}

function HealthModule() {
  const svc = [
    { n: "API Gateway", s: "Operational", tone: "success", lat: "42ms", icon: Server },
    { n: "Database (Primary)", s: "Operational", tone: "success", lat: "8ms", icon: Database },
    { n: "OCR / AI Workers", s: "Degraded", tone: "warning", lat: "1.2s", icon: Cpu },
    { n: "Webhook Delivery", s: "Operational", tone: "success", lat: "120ms", icon: Wifi },
    { n: "MCA Connector", s: "Operational", tone: "success", lat: "310ms", icon: Zap },
    { n: "Aadhaar OTP", s: "Incident", tone: "destructive", lat: "—", icon: Shield },
  ];
  return (
    <PortalShell role="admin">
      <PageHeader title="System Health" subtitle="Live status of every backend service and integration." />
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {svc.map((s) => (
          <div key={s.n} className="rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><s.icon className="h-4 w-4 text-primary" /><span className="text-sm font-semibold">{s.n}</span></div>
              <span className={`h-2 w-2 rounded-full animate-pulse`} style={{ backgroundColor: `var(--${s.tone})` }} />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs"><span className={`font-semibold text-${s.tone}`}>{s.s}</span><span className="text-muted-foreground">p95 {s.lat}</span></div>
            <div className="mt-3 flex gap-0.5">{Array.from({ length: 40 }).map((_, i) => <div key={i} className="flex-1 h-4 rounded-sm" style={{ backgroundColor: `var(--${i === 22 && s.tone === "destructive" ? "destructive" : i > 30 && s.tone === "warning" ? "warning" : "success"})`, opacity: 0.7 }} />)}</div>
          </div>
        ))}
      </div>
      <ToastHost />
    </PortalShell>
  );
}

// ============================================================================
// Small utils
// ============================================================================
function IconBtn({ icon, tip, onClick }: { icon: React.ReactNode; tip: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} title={tip} className="grid h-7 w-7 place-items-center rounded-md border border-input bg-background text-muted-foreground hover:bg-muted hover:text-foreground">
      {icon}
    </button>
  );
}
function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <input defaultValue={value} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-ring/40 focus:ring-2" />
    </div>
  );
}
function Toggle({ label, on }: { label: string; on: boolean }) {
  const [v, setV] = useState(on);
  return (
    <div className="flex items-center justify-between rounded-md border border-border p-3">
      <span>{label}</span>
      <button onClick={() => setV(!v)} className={`h-5 w-9 rounded-full ${v ? "bg-primary" : "bg-muted"} relative transition-colors`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${v ? "left-4" : "left-0.5"}`} />
      </button>
    </div>
  );
}

// ============================================================================
// Registry
// ============================================================================
const registry: Record<string, () => React.ReactElement> = {
  analytics: AdminAnalytics,
  health: HealthModule,
  users: UsersModule,
  roles: RolesModule,
  clients: ClientsModule,
  employees: EmployeesModule,
  vendors: VendorsModule,
  candidates: CandidatesModule,
  workflows: WorkflowsModule,
  packages: PackagesModule,
  services: ServicesModule,
  intelligence: IntelligenceModule,
  billing: BillingModule,
  reports: ReportsModule,
  notifications: NotificationsModule,
  audit: AuditModule,
  api: ApiModule,
  templates: TemplatesModule,
  storage: StorageModule,
  master: MasterModule,
  support: SupportModule,
  settings: SettingsModule,
};

export function AdminModule({ path }: { path: string }) {
  const key = path.split("/")[0];
  const Comp = registry[key];
  if (Comp) return <Comp />;
  return null;
}

export function hasAdminModule(path: string) {
  return !!registry[path.split("/")[0]];
}
