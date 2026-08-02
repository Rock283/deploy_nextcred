import { EnterpriseModule } from "@/portals/shared/EnterpriseModule";
import { PortalShell, PageHeader } from "@/components/portal-shell";
import { toast } from "@/portals/shared/ui";
import { useState } from "react";

interface Invoice { id: string; period: string; amount: string; status: string; due: string }
export function ClientBillingModule() {
  return (
    <EnterpriseModule<Invoice>
      role="client"
      breadcrumb={["Account", "Billing & Invoices"]}
      title="Billing & Invoices"
      subtitle="Track invoices, credits and payment status."
      kpis={[
        { label: "Outstanding", value: "₹2.4L", tone: "warning" },
        { label: "Paid (YTD)", value: "₹28.6L", tone: "success" },
        { label: "Avg / month", value: "₹3.1L" },
        { label: "Credits", value: "₹18k", tone: "info" },
      ]}
      columns={[
        { key: "id", label: "Invoice" },
        { key: "period", label: "Period" },
        { key: "amount", label: "Amount", align: "right" },
        { key: "status", label: "Status", render: (r) => (
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${r.status === "Paid" ? "bg-success/15 text-success" : r.status === "Overdue" ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning"}`}>{r.status}</span>
        ) },
        { key: "due", label: "Due", align: "right" },
      ]}
      initialRows={[
        { id: "INV-2401", period: "Jul 2026", amount: "₹3,12,000", status: "Due", due: "Aug 5" },
        { id: "INV-2400", period: "Jun 2026", amount: "₹2,86,000", status: "Paid", due: "Jul 5" },
        { id: "INV-2399", period: "May 2026", amount: "₹3,04,000", status: "Paid", due: "Jun 5" },
        { id: "INV-2398", period: "Apr 2026", amount: "₹41,000", status: "Overdue", due: "May 5" },
      ]}
      filters={[{ key: "status", label: "Status", options: ["Paid", "Due", "Overdue"] }]}
      filterMatch={(r, a) => !a.status?.length || a.status.includes(r.status)}
      newOptions={[
        { label: "Add payment", hint: "Record a bank transfer",
          fields: [{ name: "invoice", label: "Invoice", required: true }, { name: "amount", label: "Amount", required: true, type: "number" }, { name: "ref", label: "Reference / UTR" }],
          toRow: (v) => ({ id: `PAY-${Math.floor(Math.random() * 900)}`, period: "—", amount: `₹${v.amount}`, status: "Paid", due: "—" }) },
        { label: "Request credit note", hint: "For refunds & adjustments",
          fields: [{ name: "invoice", label: "Invoice", required: true }, { name: "reason", label: "Reason", type: "textarea", required: true }],
          toRow: () => ({ id: `CN-${Math.floor(Math.random() * 900)}`, period: "—", amount: "—", status: "Due", due: "—" }) },
      ]}
    />
  );
}

interface ApiKey { id: string; label: string; scope: string; created: string; lastUsed: string; status: string }
export function ClientApiModule() {
  return (
    <EnterpriseModule<ApiKey>
      role="client"
      breadcrumb={["Account", "API Usage"]}
      title="API Usage"
      subtitle="Manage API keys, monitor calls, and inspect webhook deliveries."
      kpis={[
        { label: "Calls (24h)", value: "12,481", tone: "info" },
        { label: "Errors", value: "0.2%", tone: "success" },
        { label: "Active keys", value: "4" },
        { label: "Webhooks OK", value: "99.8%", tone: "success" },
      ]}
      columns={[
        { key: "label", label: "Key" },
        { key: "scope", label: "Scope" },
        { key: "created", label: "Created" },
        { key: "lastUsed", label: "Last used" },
        { key: "status", label: "Status" },
      ]}
      initialRows={[
        { id: "k1", label: "Production", scope: "read+write", created: "Apr 2, 2026", lastUsed: "12s ago", status: "Active" },
        { id: "k2", label: "Staging", scope: "read+write", created: "Feb 12, 2026", lastUsed: "5m ago", status: "Active" },
        { id: "k3", label: "ATS integration", scope: "read", created: "Jan 4, 2026", lastUsed: "2h ago", status: "Active" },
        { id: "k4", label: "Legacy", scope: "read", created: "Nov 8, 2025", lastUsed: "24d ago", status: "Revoked" },
      ]}
      filters={[{ key: "status", label: "Status", options: ["Active", "Revoked"] }]}
      filterMatch={(r, a) => !a.status?.length || a.status.includes(r.status)}
      newOptions={[
        { label: "New API key", hint: "Generate a scoped key",
          fields: [{ name: "label", label: "Label", required: true }, { name: "scope", label: "Scope", type: "select", options: ["read", "read+write"], required: true }],
          toRow: (v) => ({ id: `k-${Math.random().toString(36).slice(2, 7)}`, label: v.label, scope: v.scope, created: new Date().toDateString(), lastUsed: "never", status: "Active" }) },
        { label: "New webhook", hint: "Subscribe to events",
          fields: [{ name: "url", label: "URL", required: true }, { name: "events", label: "Events", type: "select", options: ["case.updated", "report.signed", "discrepancy.raised"], required: true }],
          toRow: (v) => ({ id: `wh-${Math.random().toString(36).slice(2, 7)}`, label: v.url, scope: v.events, created: new Date().toDateString(), lastUsed: "never", status: "Active" }) },
      ]}
      rowActions={(r, _, remove) => (
        <div className="flex justify-end gap-1">
          <button onClick={() => toast({ title: "Key rotated", desc: r.label, tone: "success" })} className="rounded-md border border-input bg-background px-2 py-1 text-xs">Rotate</button>
          <button onClick={() => { remove(); toast({ title: "Key revoked", tone: "warning" }); }} className="rounded-md border border-input bg-background px-2 py-1 text-xs text-destructive">Revoke</button>
        </div>
      )}
    />
  );
}

interface UserRow { id: string; name: string; email: string; role: string; status: string }
export function ClientUsersModule() {
  return (
    <EnterpriseModule<UserRow>
      role="client"
      breadcrumb={["Account", "Users"]}
      title="Users"
      subtitle="Invite teammates and control what they can see."
      columns={[
        { key: "name", label: "Name" }, { key: "email", label: "Email" },
        { key: "role", label: "Role" }, { key: "status", label: "Status" },
      ]}
      initialRows={[
        { id: "u1", name: "Aisha Kapoor", email: "aisha@acme.com", role: "Owner", status: "Active" },
        { id: "u2", name: "Rohan Das", email: "rohan@acme.com", role: "HR Manager", status: "Active" },
        { id: "u3", name: "Nikita Menon", email: "nikita@acme.com", role: "Recruiter", status: "Invited" },
      ]}
      filters={[{ key: "role", label: "Role", options: ["Owner", "HR Manager", "Recruiter", "Viewer"] }, { key: "status", label: "Status", options: ["Active", "Invited", "Suspended"] }]}
      filterMatch={(r, a) => (!a.role?.length || a.role.includes(r.role)) && (!a.status?.length || a.status.includes(r.status))}
      newOptions={[
        { label: "Invite user", hint: "Email an invitation",
          fields: [{ name: "name", label: "Name", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "role", label: "Role", type: "select", options: ["Owner", "HR Manager", "Recruiter", "Viewer"], required: true }],
          toRow: (v) => ({ id: `u-${Math.random().toString(36).slice(2, 7)}`, name: v.name, email: v.email, role: v.role, status: "Invited" }) },
      ]}
      rowActions={(r, update, remove) => (
        <div className="flex justify-end gap-1">
          <button onClick={() => update({ ...r, status: r.status === "Suspended" ? "Active" : "Suspended" })} className="rounded-md border border-input bg-background px-2 py-1 text-xs">{r.status === "Suspended" ? "Reactivate" : "Suspend"}</button>
          <button onClick={() => { remove(); toast({ title: "User removed", tone: "warning" }); }} className="rounded-md border border-input bg-background px-2 py-1 text-xs text-destructive">Remove</button>
        </div>
      )}
    />
  );
}

export function ClientNotificationsModule() {
  const [prefs, setPrefs] = useState({ report: true, sla: true, discrepancy: true, weekly: false, marketing: false });
  return (
    <PortalShell role="client">
      <PageHeader title="Notifications" subtitle="Choose what to hear about and how." />
      <div className="max-w-2xl space-y-2 rounded-xl border border-border bg-card p-5 shadow-card">
        {[
          ["report", "Report signed"], ["sla", "SLA at risk"], ["discrepancy", "Discrepancy raised"],
          ["weekly", "Weekly digest"], ["marketing", "Product updates"],
        ].map(([k, l]) => (
          <label key={k} className="flex items-center justify-between rounded-md border border-border p-3 text-sm">
            <span>{l}</span>
            <input type="checkbox" checked={prefs[k as keyof typeof prefs]} onChange={(e) => { setPrefs((s) => ({ ...s, [k]: e.target.checked })); toast({ title: e.target.checked ? "Enabled" : "Disabled", desc: l as string, tone: "info" }); }} />
          </label>
        ))}
      </div>
    </PortalShell>
  );
}

export function ClientSettingsModule() {
  return (
    <PortalShell role="client">
      <PageHeader title="Settings" subtitle="Company profile, SSO, security and data residency." />
      <div className="grid gap-4 lg:grid-cols-2">
        {[
          { t: "Company profile", d: "Legal name, GSTIN, addresses" },
          { t: "Single sign-on (SSO)", d: "Okta / Azure AD / Google Workspace" },
          { t: "Security", d: "MFA enforcement, session policy" },
          { t: "Data residency", d: "Region selection & retention" },
        ].map((s) => (
          <button key={s.t} onClick={() => toast({ title: `${s.t} — opened`, tone: "info" })} className="rounded-xl border border-border bg-card p-5 text-left shadow-card hover:bg-muted">
            <div className="text-sm font-semibold">{s.t}</div>
            <div className="mt-1 text-xs text-muted-foreground">{s.d}</div>
          </button>
        ))}
      </div>
    </PortalShell>
  );
}
