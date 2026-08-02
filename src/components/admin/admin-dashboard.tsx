import { useMemo, useState } from "react";
import { PortalShell, PageHeader, StatCard } from "@/components/portal-shell";
import { ActionBar, Drawer, Modal, FormModal, ToastHost, toast } from "@/components/admin/ui";
import { clients, activeCases, type ClientRecord } from "@/lib/admin-data";
import {
  Search, CheckCircle2, Clock, AlertTriangle, Users, ChevronRight, Mail, Phone,
  Building2, TrendingUp, ExternalLink, ShieldCheck, Package, Send, MessageCircle,
} from "lucide-react";

const toneClass: Record<string, string> = {
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  info: "bg-info/15 text-info",
  destructive: "bg-destructive/15 text-destructive",
};

type NewKind =
  | "New BGV Case"
  | "New Client"
  | "New Verifier"
  | "New Vendor"
  | "New Workflow";

const newFieldSpecs: Record<NewKind, { title: string; fields: import("@/components/admin/ui").FormField[] }> = {
  "New BGV Case": {
    title: "Create BGV case",
    fields: [
      { name: "candidate", label: "Candidate name", required: true, placeholder: "Full legal name" },
      { name: "email", label: "Candidate email", type: "email", required: true },
      { name: "client", label: "Client", type: "select", required: true, options: clients.map((c) => c.name) },
      { name: "package", label: "Package", type: "select", required: true, options: ["Standard BGV", "Executive Deep Dive", "KYC + AML", "Rapid Onboarding"] },
      { name: "priority", label: "Priority", type: "select", options: ["Normal", "High", "Critical"], defaultValue: "Normal" },
    ],
  },
  "New Client": {
    title: "Onboard new client",
    fields: [
      { name: "name", label: "Company name", required: true },
      { name: "industry", label: "Industry", type: "select", required: true, options: ["IT & ITES", "Banking & NBFC", "Healthcare", "Gig & Delivery", "Manufacturing", "Staffing & RPO"] },
      { name: "contact", label: "Primary contact", required: true },
      { name: "email", label: "Contact email", type: "email", required: true },
      { name: "sla", label: "SLA (hours)", type: "number", defaultValue: "48" },
    ],
  },
  "New Verifier": {
    title: "Add internal verifier",
    fields: [
      { name: "name", label: "Full name", required: true },
      { name: "email", label: "Work email", type: "email", required: true },
      { name: "role", label: "Role", type: "select", required: true, options: ["Verifier", "Sr. Verifier", "Analyst", "Ops Manager"] },
      { name: "region", label: "Region", type: "select", options: ["North", "South", "East", "West", "Central"] },
    ],
  },
  "New Vendor": {
    title: "Register field vendor",
    fields: [
      { name: "name", label: "Vendor name", required: true },
      { name: "city", label: "Base city", required: true },
      { name: "coverage", label: "State coverage (comma sep)", placeholder: "KA, TN, AP" },
      { name: "contact", label: "Contact person", required: true },
      { name: "phone", label: "Phone", required: true },
    ],
  },
  "New Workflow": {
    title: "Compose a workflow",
    fields: [
      { name: "name", label: "Workflow name", required: true, placeholder: "Standard BGV v2" },
      { name: "template", label: "Start from", type: "select", options: ["Blank", "Standard BGV", "Executive Deep Dive", "KYC + AML"] },
      { name: "sla", label: "Target SLA (hours)", type: "number", defaultValue: "48" },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },
};

export function AdminDashboard() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ClientRecord | null>(null);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [newKind, setNewKind] = useState<NewKind | null>(null);
  const [messageOpen, setMessageOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeCases.filter((c) => {
      if (q && !(`${c.candidate} ${c.client} ${c.id} ${c.stage}`.toLowerCase().includes(q))) return false;
      const status = activeFilters.status;
      const stage = activeFilters.stage;
      if (status?.length && !status.includes(c.status)) return false;
      if (stage?.length && !stage.includes(c.stage)) return false;
      return true;
    });
  }, [query, activeFilters]);

  return (
    <PortalShell role="admin">
      <PageHeader
        title="Super Admin · Dashboard"
        subtitle="Monitoring & Control Center — every case, every client, every risk in one view."
        actions={
          <ActionBar
            filters={[
              { key: "status", label: "Status", options: ["In Progress", "Completed", "Awaiting Vendor", "Discrepancy"] },
              { key: "stage", label: "Stage", options: ["Identity", "Document", "Address", "Education", "Employment", "Reference", "Court", "Report"] },
              { key: "tier", label: "Client Tier", options: ["Enterprise", "Growth", "Trial"] },
            ]}
            activeFilters={activeFilters}
            onFilterChange={setActiveFilters}
            exportName="admin-active-cases"
            exportRows={() => filtered.map((c) => ({ id: c.id, candidate: c.candidate, client: c.client, stage: c.stage, status: c.status, updated: c.time }))}
            newOptions={[
              { label: "New BGV Case", hint: "Create a case for an existing client" },
              { label: "New Client", hint: "Onboard an enterprise account" },
              { label: "New Verifier", hint: "Add an internal employee" },
              { label: "New Vendor", hint: "Register a field partner" },
              { label: "New Workflow", hint: "Compose a verification pipeline" },
            ]}
            onNew={(l) => setNewKind(l as NewKind)}
          />
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active clients" value="1,284" delta="+18 this month" tone="info" icon={Users} />
        <StatCard label="Cases in pipeline" value="8,412" delta="3,204 waiting on vendors" tone="warning" icon={Clock} />
        <StatCard label="Reports signed (30d)" value="12,908" delta="+9.4% vs last month" tone="success" icon={CheckCircle2} />
        <StatCard label="Risk flags open" value="27" delta="5 high severity" tone="destructive" icon={AlertTriangle} />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div>
              <div className="text-sm font-semibold">Active cases</div>
              <div className="text-xs text-muted-foreground">Click a client name to open full details</div>
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search case, candidate, client…"
                className="w-64 rounded-md border border-input bg-background py-1.5 pl-8 pr-2 text-xs outline-none ring-ring/40 focus:ring-2"
              />
            </div>
          </div>
          <div className="divide-y divide-border">
            {filtered.length === 0 && (
              <div className="px-5 py-10 text-center text-sm text-muted-foreground">
                No cases match your search or filters.
              </div>
            )}
            {filtered.slice(0, 10).map((c) => {
              const client = clients.find((cl) => cl.id === c.clientId)!;
              return (
                <div key={c.id} className="grid grid-cols-12 items-center gap-3 px-5 py-3 text-sm hover:bg-muted/40">
                  <div className="col-span-3 font-mono text-xs text-muted-foreground">{c.id}</div>
                  <div className="col-span-4 flex items-center gap-2">
                    <span className="font-medium">{c.candidate}</span>
                    <span className="text-muted-foreground">·</span>
                    <button
                      onClick={() => setSelected(client)}
                      className="inline-flex items-center gap-1 rounded-md text-xs font-medium text-primary hover:underline"
                    >
                      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.clientColor }} />
                      {c.client}
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="col-span-3 hidden text-xs text-muted-foreground md:block">{c.stage}</div>
                  <div className="col-span-1 hidden md:block">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneClass[c.tone]}`}>{c.status}</span>
                  </div>
                  <div className="col-span-1 text-right text-xs text-muted-foreground">{c.time}</div>
                </div>
              );
            })}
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

      <Drawer open={!!selected} onClose={() => setSelected(null)} title={selected ? `${selected.name} · ${selected.id}` : ""}>
        {selected && <ClientDetail c={selected} onOpenProfile={() => setProfileOpen(true)} onMessage={() => setMessageOpen(true)} />}
      </Drawer>

      {/* Open full profile — modal */}
      <Modal open={profileOpen} onClose={() => setProfileOpen(false)} title={selected ? `Full profile · ${selected.name}` : "Full profile"} size="lg">
        {selected && <FullProfile c={selected} />}
      </Modal>

      {/* Message client — modal form */}
      <Modal open={messageOpen} onClose={() => setMessageOpen(false)} title={selected ? `Message · ${selected.contact.name}` : "Message client"}>
        {selected && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              toast({ title: "Message sent", desc: `${fd.get("subject")} → ${selected.contact.email}`, tone: "success" });
              setMessageOpen(false);
            }}
            className="space-y-3"
          >
            <div className="rounded-md border border-border bg-muted/30 px-3 py-2 text-xs">
              <div className="text-muted-foreground">To</div>
              <div className="font-medium">{selected.contact.name} · {selected.contact.email}</div>
            </div>
            <label className="block">
              <div className="mb-1 text-xs font-medium text-muted-foreground">Channel</div>
              <select name="channel" defaultValue="Email" className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm">
                <option>Email</option><option>SMS</option><option>WhatsApp</option><option>In-app</option>
              </select>
            </label>
            <label className="block">
              <div className="mb-1 text-xs font-medium text-muted-foreground">Subject</div>
              <input name="subject" required defaultValue="BGV update — action requested" className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm" />
            </label>
            <label className="block">
              <div className="mb-1 text-xs font-medium text-muted-foreground">Message</div>
              <textarea name="message" required rows={4} defaultValue={`Hi ${selected.contact.name.split(" ")[0]}, quick update on your BGV pipeline…`} className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm" />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setMessageOpen(false)} className="rounded-md border border-input bg-card px-3 py-1.5 text-sm">Cancel</button>
              <button type="submit" className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground">
                <Send className="h-3.5 w-3.5" /> Send
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* New form modal */}
      {newKind && (
        <FormModal
          open
          onClose={() => setNewKind(null)}
          title={newFieldSpecs[newKind].title}
          fields={newFieldSpecs[newKind].fields}
          submitLabel="Create"
          onSubmit={(v) => toast({ title: `${newKind} created`, desc: Object.values(v).filter(Boolean).slice(0, 2).join(" · "), tone: "success" })}
        />
      )}

      <ToastHost />
    </PortalShell>
  );
}

function ClientDetail({ c, onOpenProfile, onMessage }: { c: ClientRecord; onOpenProfile: () => void; onMessage: () => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-xl text-lg font-bold text-white" style={{ backgroundColor: c.color }}>
          {c.logo}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-lg font-semibold">{c.name}</div>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${c.status === "Active" ? "bg-success/15 text-success" : c.status === "Trial" ? "bg-info/15 text-info" : "bg-muted text-muted-foreground"}`}>{c.status}</span>
          </div>
          <div className="mt-0.5 text-xs text-muted-foreground">{c.industry} · Onboarded {c.onboarded}</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <MetricCard label="Cases" value={c.cases.toLocaleString()} icon={<Building2 className="h-3.5 w-3.5" />} />
        <MetricCard label="Spend" value={c.spend} icon={<TrendingUp className="h-3.5 w-3.5" />} />
        <MetricCard label="TAT median" value={c.tat} icon={<Clock className="h-3.5 w-3.5" />} />
        <MetricCard label="Accuracy" value={c.accuracy} icon={<ShieldCheck className="h-3.5 w-3.5" />} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-border p-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Primary contact</div>
          <div className="text-sm font-semibold">{c.contact.name}</div>
          <div className="mt-2 space-y-1 text-xs text-muted-foreground">
            <div className="flex items-center gap-2"><Mail className="h-3 w-3" />{c.contact.email}</div>
            <div className="flex items-center gap-2"><Phone className="h-3 w-3" />{c.contact.phone}</div>
          </div>
        </div>
        <div className="rounded-lg border border-border p-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Agreement</div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between"><span className="text-muted-foreground">SLA</span><span className="font-medium">{c.sla}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Risk flags</span><span className="font-medium">{c.risk}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Packages</span><span className="font-medium">{c.packages.length}</span></div>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Package className="h-3.5 w-3.5" /> Enabled packages</div>
        <div className="flex flex-wrap gap-1.5">
          {c.packages.map((p) => (
            <span key={p} className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs">{p}</span>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-border">
        <div className="border-b border-border px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Verification pipeline</div>
        <div className="space-y-2 p-4">
          {c.pipeline.map((p) => (
            <div key={p.stage}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span>{p.stage}</span><span className="font-semibold">{p.count}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, p.count)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-border">
        <div className="border-b border-border px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recent cases</div>
        <div className="divide-y divide-border">
          {c.recent.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-4 py-2.5 text-sm">
              <div>
                <div className="font-medium">{r.candidate}</div>
                <div className="text-xs text-muted-foreground">{r.id} · {r.stage}</div>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${toneClass[r.tone]}`}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <button onClick={onOpenProfile} className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Open full profile <ChevronRight className="h-3.5 w-3.5" />
        </button>
        <button onClick={onMessage} className="inline-flex items-center gap-1.5 rounded-md border border-input bg-card px-4 py-2 text-sm">
          <MessageCircle className="h-3.5 w-3.5" /> Message client
        </button>
      </div>
    </div>
  );
}

function FullProfile({ c }: { c: ClientRecord }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Legal entity</div>
          <div className="mt-2 space-y-1 text-sm">
            <div>{c.name} Pvt. Ltd.</div>
            <div className="text-xs text-muted-foreground">CIN · U72900KA2018PTC{c.id.slice(-4)}</div>
            <div className="text-xs text-muted-foreground">GSTIN · 29AABCA{c.id.slice(-4)}L1Z2</div>
          </div>
        </div>
        <div className="rounded-lg border border-border p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Commercials</div>
          <div className="mt-2 space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Plan</span><span>Enterprise · Annual</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">MRR</span><span>{c.spend}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Renewal</span><span>Jan 2027</span></div>
          </div>
        </div>
        <div className="rounded-lg border border-border p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Performance</div>
          <div className="mt-2 space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">TAT</span><span>{c.tat}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Accuracy</span><span>{c.accuracy}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Risk</span><span>{c.risk} flags</span></div>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Team & stakeholders</div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[c.contact, { name: "Ops SPOC", email: "ops@" + c.name.toLowerCase().replace(/[^a-z]/g, "") + ".com", phone: "+91 98xxx xxxxx" }, { name: "Finance SPOC", email: "billing@" + c.name.toLowerCase().replace(/[^a-z]/g, "") + ".com", phone: "+91 98xxx xxxxx" }].map((p) => (
            <div key={p.name} className="rounded-lg border border-border p-3 text-sm">
              <div className="font-semibold">{p.name}</div>
              <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><Mail className="h-3 w-3" /> {p.email}</div>
              <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground"><Phone className="h-3 w-3" /> {p.phone}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-border">
        <div className="border-b border-border px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Activity timeline</div>
        <ol className="relative space-y-3 p-4 pl-8">
          {[
            { t: "Contract renewed — 3-year term", d: "Feb 12, 2026" },
            { t: "Package expanded — Executive Deep Dive", d: "Nov 04, 2025" },
            { t: "SLA tightened to 24h", d: "Aug 18, 2025" },
            { t: "Onboarded", d: c.onboarded },
          ].map((e) => (
            <li key={e.t} className="relative">
              <span className="absolute -left-6 top-1.5 h-2 w-2 rounded-full bg-primary" />
              <div className="text-sm font-medium">{e.t}</div>
              <div className="text-xs text-muted-foreground">{e.d}</div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function MetricCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border p-3">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{icon}{label}</div>
      <div className="mt-1 text-lg font-semibold">{value}</div>
    </div>
  );
}
