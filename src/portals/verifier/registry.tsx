import React from "react";
import { EnterpriseModule } from "@/portals/shared/EnterpriseModule";
import { PortalShell, PageHeader } from "@/components/portal-shell";
import { toast } from "@/portals/shared/ui";

interface Case { id: string; candidate: string; client: string; check: string; priority: string; sla: string; status: string; assigned: string }

const caseSeed: Case[] = [
  { id: "BGV-24118", candidate: "Anaya Sharma", client: "Acme Corp", check: "Employment", priority: "High", sla: "6h left", status: "In Progress", assigned: "You" },
  { id: "BGV-24117", candidate: "Rahul Verma", client: "Northwind", check: "Court", priority: "Rush", sla: "2h left", status: "Attention", assigned: "You" },
  { id: "BGV-24116", candidate: "Priya Nair", client: "Meridian", check: "Address", priority: "Normal", sla: "1d left", status: "Awaiting Docs", assigned: "You" },
  { id: "BGV-24115", candidate: "Vikram Joshi", client: "Helix Pharma", check: "Education", priority: "Normal", sla: "Cleared", status: "Completed", assigned: "You" },
  { id: "BGV-24114", candidate: "Meera Patel", client: "Acme Corp", check: "Identity", priority: "High", sla: "Cleared", status: "Completed", assigned: "You" },
];

function caseColumns() {
  return [
    { key: "id" as const, label: "Case" },
    { key: "candidate" as const, label: "Candidate" },
    { key: "client" as const, label: "Client" },
    { key: "check" as const, label: "Check" },
    { key: "priority" as const, label: "Priority", render: (r: Case) => (
      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${r.priority === "Rush" ? "bg-destructive/15 text-destructive" : r.priority === "High" ? "bg-warning/15 text-warning" : "bg-info/15 text-info"}`}>{r.priority}</span>
    ) },
    { key: "sla" as const, label: "SLA" },
    { key: "status" as const, label: "Status" },
  ];
}

function CaseWorkspace(role: "assigned" | "pending" | "completed" | "all") {
  const initial = role === "completed" ? caseSeed.filter((c) => c.status === "Completed") : role === "pending" ? caseSeed.filter((c) => c.status !== "Completed") : caseSeed;
  return () => (
    <EnterpriseModule<Case>
      role="employee"
      breadcrumb={["Cases", role === "assigned" ? "Assigned" : role === "pending" ? "Pending" : role === "completed" ? "Completed" : "Queue"]}
      title={role === "assigned" ? "Assigned cases" : role === "pending" ? "Pending cases" : role === "completed" ? "Completed cases" : "All cases"}
      subtitle="Work every case end-to-end. Click a row to open the case workspace."
      kpis={[
        { label: "Open", value: "24", tone: "info" },
        { label: "Breach risk", value: "3", tone: "destructive" },
        { label: "Cleared today", value: "18", tone: "success" },
        { label: "Avg TAT", value: "3.1d" },
      ]}
      columns={caseColumns()}
      initialRows={initial}
      filters={[
        { key: "priority", label: "Priority", options: ["Normal", "High", "Rush"] },
        { key: "status", label: "Status", options: ["In Progress", "Awaiting Docs", "Attention", "Completed"] },
        { key: "check", label: "Check", options: ["Identity", "Document", "Address", "Education", "Employment", "Reference", "Court"] },
      ]}
      filterMatch={(r, a) =>
        (!a.priority?.length || a.priority.includes(r.priority)) &&
        (!a.status?.length || a.status.includes(r.status)) &&
        (!a.check?.length || a.check.includes(r.check))
      }
      newOptions={[
        { label: "Pull from pool", hint: "Grab an unassigned case",
          fields: [{ name: "priority", label: "Priority", type: "select", options: ["Any", "High", "Rush"], required: true }],
          toRow: () => ({ id: `BGV-${Math.floor(Math.random() * 900) + 24200}`, candidate: "New candidate", client: "Pool", check: "Identity", priority: "Normal", sla: "1d left", status: "In Progress", assigned: "You" }) },
        { label: "Draft report", hint: "Start a report from scratch",
          fields: [{ name: "case", label: "Case ID", required: true }, { name: "verdict", label: "Verdict", type: "select", options: ["Clear", "Discrepant", "Insufficient"], required: true }],
          toRow: (v) => ({ id: v.case, candidate: "Draft", client: "—", check: "Report", priority: "Normal", sla: "—", status: "In Progress", assigned: "You" }) },
      ]}
      renderDetail={(r) => (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Kv k="Case" v={r.id} /><Kv k="Candidate" v={r.candidate} />
            <Kv k="Client" v={r.client} /><Kv k="Check" v={r.check} />
            <Kv k="Priority" v={r.priority} /><Kv k="SLA" v={r.sla} />
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => toast({ title: "Marked in progress", tone: "info" })} className="rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground">Start work</button>
            <button onClick={() => toast({ title: "Vendor dispatched", desc: "TrackWell India · assigned", tone: "success" })} className="rounded-md border border-input bg-card px-3 py-1.5 text-sm">Dispatch vendor</button>
            <button onClick={() => toast({ title: "Discrepancy raised", tone: "warning" })} className="rounded-md border border-input bg-card px-3 py-1.5 text-sm">Raise discrepancy</button>
            <button onClick={() => toast({ title: "Report signed", desc: r.id, tone: "success" })} className="rounded-md border border-input bg-card px-3 py-1.5 text-sm">Sign report</button>
          </div>
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Case timeline</div>
            <ol className="space-y-2">
              {["Intake received", "Documents verified", "Vendor visit scheduled", "Report drafted"].map((t, i) => (
                <li key={t} className="flex items-center gap-3 rounded-md border border-border p-2 text-sm">
                  <span className={`h-2 w-2 rounded-full ${i < 2 ? "bg-success" : "bg-info"}`} />{t}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    />
  );
}

const Kv = ({ k, v }: { k: string; v: string }) => (
  <div><div className="text-[11px] uppercase tracking-wider text-muted-foreground">{k}</div><div className="mt-0.5 font-medium">{v}</div></div>
);

interface Vendor { id: string; name: string; region: string; rating: string; jobsOpen: number; status: string }
function VerifierVendorsModule() {
  return (
    <EnterpriseModule<Vendor>
      role="employee" breadcrumb={["Operations", "Vendor Assignment"]}
      title="Vendor Assignment" subtitle="Dispatch field checks and track proofs."
      columns={[
        { key: "id", label: "ID" }, { key: "name", label: "Vendor" }, { key: "region", label: "Region" },
        { key: "rating", label: "Rating" }, { key: "jobsOpen", label: "Open jobs", align: "right" }, { key: "status", label: "Status" },
      ]}
      initialRows={[
        { id: "V-101", name: "TrackWell India", region: "West · Mumbai", rating: "4.8", jobsOpen: 12, status: "Active" },
        { id: "V-102", name: "FieldPro Verify", region: "South · Bengaluru", rating: "4.6", jobsOpen: 7, status: "Active" },
        { id: "V-103", name: "NorthCheck", region: "North · Delhi NCR", rating: "4.3", jobsOpen: 3, status: "Paused" },
      ]}
      filters={[{ key: "status", label: "Status", options: ["Active", "Paused"] }, { key: "region", label: "Region", options: ["West · Mumbai", "South · Bengaluru", "North · Delhi NCR", "East · Kolkata"] }]}
      filterMatch={(r, a) => (!a.status?.length || a.status.includes(r.status)) && (!a.region?.length || a.region.includes(r.region))}
      newOptions={[
        { label: "Dispatch job", hint: "Send to a vendor",
          fields: [{ name: "vendor", label: "Vendor", required: true }, { name: "case", label: "Case ID", required: true }, { name: "type", label: "Type", type: "select", options: ["Address", "Employment", "Education", "Reference"], required: true }],
          toRow: (v) => ({ id: `J-${Math.floor(Math.random() * 900)}`, name: v.vendor, region: "Assigned", rating: "—", jobsOpen: 1, status: "Active" }) },
      ]}
    />
  );
}

interface CheckRow { id: string; candidate: string; source: string; status: string; verdict: string }
function verifyChecksModule(check: string) {
  return () => (
    <EnterpriseModule<CheckRow>
      role="employee" breadcrumb={["Verifications", check]}
      title={`${check} verification`} subtitle={`Review, cross-check and resolve ${check.toLowerCase()} evidence.`}
      columns={[
        { key: "id", label: "Case" }, { key: "candidate", label: "Candidate" },
        { key: "source", label: "Source" }, { key: "status", label: "Status" },
        { key: "verdict", label: "Verdict", render: (r) => (
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${r.verdict === "Clear" ? "bg-success/15 text-success" : r.verdict === "Discrepant" ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning"}`}>{r.verdict}</span>
        ) },
      ]}
      initialRows={[
        { id: "BGV-24118", candidate: "Anaya Sharma", source: "DigiLocker", status: "In Progress", verdict: "Pending" },
        { id: "BGV-24117", candidate: "Rahul Verma", source: "HR Email", status: "Attention", verdict: "Discrepant" },
        { id: "BGV-24116", candidate: "Priya Nair", source: "Registrar", status: "Cleared", verdict: "Clear" },
      ]}
      filters={[{ key: "verdict", label: "Verdict", options: ["Clear", "Discrepant", "Pending"] }]}
      filterMatch={(r, a) => !a.verdict?.length || a.verdict.includes(r.verdict)}
      newOptions={[
        { label: `New ${check} check`, hint: "Request from candidate",
          fields: [{ name: "case", label: "Case ID", required: true }, { name: "note", label: "Note to candidate", type: "textarea" }],
          toRow: (v) => ({ id: v.case, candidate: "Pending", source: "Request sent", status: "Awaiting", verdict: "Pending" }) },
      ]}
      rowActions={(r, update) => (
        <div className="flex justify-end gap-1">
          <button onClick={() => update({ ...r, verdict: "Clear", status: "Cleared" })} className="rounded-md border border-input bg-background px-2 py-1 text-xs text-success">Clear</button>
          <button onClick={() => update({ ...r, verdict: "Discrepant", status: "Attention" })} className="rounded-md border border-input bg-background px-2 py-1 text-xs text-destructive">Flag</button>
        </div>
      )}
    />
  );
}

interface Report { id: string; candidate: string; verdict: string; signed: string }
function VerifierReportsModule() {
  return (
    <EnterpriseModule<Report>
      role="employee" breadcrumb={["Operations", "Reports"]}
      title="Reports" subtitle="Drafts, sign-offs and published reports."
      columns={[{ key: "id", label: "Report" }, { key: "candidate", label: "Candidate" }, { key: "verdict", label: "Verdict" }, { key: "signed", label: "Signed", align: "right" }]}
      initialRows={[
        { id: "RPT-24188", candidate: "Anaya Sharma", verdict: "Clear", signed: "2h ago" },
        { id: "RPT-24187", candidate: "Rahul Verma", verdict: "Discrepant", signed: "draft" },
      ]}
      filters={[{ key: "verdict", label: "Verdict", options: ["Clear", "Discrepant", "Insufficient"] }]}
      filterMatch={(r, a) => !a.verdict?.length || a.verdict.includes(r.verdict)}
      newOptions={[{ label: "New draft report", hint: "Start a fresh draft",
        fields: [{ name: "case", label: "Case ID", required: true }, { name: "template", label: "Template", type: "select", options: ["Standard", "Executive"], required: true }],
        toRow: (v) => ({ id: `RPT-${Math.floor(Math.random() * 900) + 24200}`, candidate: v.case, verdict: "Insufficient", signed: "draft" }) }]}
    />
  );
}

function VerifierSettings() {
  return (
    <PortalShell role="employee">
      <PageHeader title="Settings" subtitle="Availability, notification preferences and credentials." />
      <div className="max-w-2xl rounded-xl border border-border bg-card p-5 shadow-card">
        <div className="text-sm">Configure your working hours, capacity and notification channels here.</div>
      </div>
    </PortalShell>
  );
}

function VerifierAudit() {
  return (
    <EnterpriseModule<{ id: string; ts: string; actor: string; action: string; target: string }>
      role="employee" breadcrumb={["Operations", "Audit Trail"]}
      title="Audit Trail" subtitle="Every action you've taken, immutable and time-stamped."
      columns={[{ key: "ts", label: "Time" }, { key: "actor", label: "Actor" }, { key: "action", label: "Action" }, { key: "target", label: "Target" }]}
      initialRows={[
        { id: "1", ts: "10:02", actor: "You", action: "signed report", target: "RPT-24188" },
        { id: "2", ts: "09:41", actor: "You", action: "raised discrepancy", target: "BGV-24117" },
      ]}
    />
  );
}

export const verifierRegistry: Record<string, React.ComponentType> = {
  "cases/assigned": CaseWorkspace("assigned"),
  "cases/pending": CaseWorkspace("pending"),
  "cases/completed": CaseWorkspace("completed"),
  "vendors": VerifierVendorsModule,
  "verify/identity": verifyChecksModule("Identity"),
  "verify/document": verifyChecksModule("Document"),
  "verify/education": verifyChecksModule("Education"),
  "verify/employment": verifyChecksModule("Employment"),
  "verify/reference": verifyChecksModule("Reference"),
  "verify/address": verifyChecksModule("Address"),
  "verify/court": verifyChecksModule("Court"),
  "verify/social": verifyChecksModule("Social"),
  "reports": VerifierReportsModule,
  "audit": VerifierAudit,
  "settings": VerifierSettings,
};
export function hasVerifierModule(path: string) { return path in verifierRegistry; }
