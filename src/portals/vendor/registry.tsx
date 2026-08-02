import React from "react";
import { EnterpriseModule } from "@/portals/shared/EnterpriseModule";
import { PortalShell, PageHeader } from "@/components/portal-shell";
import { toast } from "@/portals/shared/ui";

interface Job { id: string; candidate: string; type: string; region: string; deadline: string; status: string; payout: string }

const jobSeed: Job[] = [
  { id: "J-4021", candidate: "Anaya Sharma", type: "Address", region: "Mumbai · Andheri", deadline: "Tomorrow", status: "Accepted", payout: "₹450" },
  { id: "J-4020", candidate: "Rahul Verma", type: "Employment", region: "Pune · Hinjewadi", deadline: "Today", status: "New", payout: "₹600" },
  { id: "J-4019", candidate: "Priya Nair", type: "Address", region: "Bengaluru · HSR", deadline: "In 2 days", status: "In Field", payout: "₹450" },
  { id: "J-4018", candidate: "Vikram Joshi", type: "Reference", region: "Remote", deadline: "Yesterday", status: "Uploaded", payout: "₹300" },
];

function VendorJobs() {
  return (
    <EnterpriseModule<Job>
      role="vendor" breadcrumb={["Field Work", "Assigned Requests"]}
      title="Assigned Requests" subtitle="Accept, complete and upload proofs for field checks."
      kpis={[
        { label: "New", value: "3", tone: "info" },
        { label: "In field", value: "5", tone: "warning" },
        { label: "Completed (30d)", value: "184", tone: "success" },
        { label: "Rating", value: "4.8", tone: "success" },
      ]}
      columns={[
        { key: "id", label: "Job" }, { key: "candidate", label: "Candidate" },
        { key: "type", label: "Type" }, { key: "region", label: "Region" },
        { key: "deadline", label: "Deadline" },
        { key: "status", label: "Status", render: (r) => (
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
            r.status === "Uploaded" ? "bg-success/15 text-success" : r.status === "New" ? "bg-info/15 text-info" : r.status === "In Field" ? "bg-warning/15 text-warning" : "bg-muted text-foreground"
          }`}>{r.status}</span>
        ) },
        { key: "payout", label: "Payout", align: "right" },
      ]}
      initialRows={jobSeed}
      filters={[
        { key: "status", label: "Status", options: ["New", "Accepted", "In Field", "Uploaded"] },
        { key: "type", label: "Type", options: ["Address", "Employment", "Reference", "Education"] },
      ]}
      filterMatch={(r, a) => (!a.status?.length || a.status.includes(r.status)) && (!a.type?.length || a.type.includes(r.type))}
      newOptions={[
        { label: "New availability slot", hint: "Tell dispatch when you're free",
          fields: [{ name: "day", label: "Day", type: "select", options: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], required: true }, { name: "hours", label: "Hours", required: true }],
          toRow: (v) => ({ id: `SLOT-${Math.random().toString(36).slice(2, 6)}`, candidate: "—", type: "Availability", region: v.day, deadline: v.hours, status: "New", payout: "—" }) },
      ]}
      rowActions={(r, update) => (
        <div className="flex justify-end gap-1">
          {r.status === "New" && <button onClick={() => { update({ ...r, status: "Accepted" }); toast({ title: "Job accepted", desc: r.id, tone: "success" }); }} className="rounded-md border border-input bg-background px-2 py-1 text-xs">Accept</button>}
          {r.status !== "Uploaded" && <button onClick={() => { update({ ...r, status: "Uploaded" }); toast({ title: "Marked uploaded", tone: "success" }); }} className="rounded-md border border-input bg-background px-2 py-1 text-xs">Complete</button>}
        </div>
      )}
    />
  );
}

interface Proof { id: string; job: string; kind: string; ts: string; geo: string; status: string }
function VendorUploads() {
  return (
    <EnterpriseModule<Proof>
      role="vendor" breadcrumb={["Field Work", "Upload Proof"]}
      title="Upload Proof" subtitle="Photos, signatures, OTP-verified attestations — all with geo/time metadata."
      columns={[
        { key: "id", label: "Proof" }, { key: "job", label: "Job" },
        { key: "kind", label: "Kind" }, { key: "ts", label: "Captured" },
        { key: "geo", label: "Geo" }, { key: "status", label: "Status" },
      ]}
      initialRows={[
        { id: "P-1", job: "J-4021", kind: "Address photo", ts: "10:12 today", geo: "19.11N, 72.85E", status: "Accepted" },
        { id: "P-2", job: "J-4021", kind: "Neighbour signature", ts: "10:14 today", geo: "19.11N, 72.85E", status: "Accepted" },
        { id: "P-3", job: "J-4020", kind: "HR letter", ts: "yesterday", geo: "—", status: "Under review" },
      ]}
      filters={[{ key: "kind", label: "Kind", options: ["Address photo", "Neighbour signature", "HR letter", "ID photo"] }, { key: "status", label: "Status", options: ["Accepted", "Under review", "Rejected"] }]}
      filterMatch={(r, a) => (!a.kind?.length || a.kind.includes(r.kind)) && (!a.status?.length || a.status.includes(r.status))}
      newOptions={[
        { label: "Upload photo proof", hint: "Camera / gallery",
          fields: [{ name: "job", label: "Job ID", required: true }, { name: "note", label: "Note" }],
          toRow: (v) => ({ id: `P-${Math.floor(Math.random() * 900)}`, job: v.job, kind: "Address photo", ts: "just now", geo: "captured", status: "Under review" }) },
        { label: "Upload signature", hint: "Digital signature capture",
          fields: [{ name: "job", label: "Job ID", required: true }, { name: "signer", label: "Signed by", required: true }],
          toRow: (v) => ({ id: `P-${Math.floor(Math.random() * 900)}`, job: v.job, kind: "Neighbour signature", ts: "just now", geo: "captured", status: "Under review" }) },
      ]}
    />
  );
}

interface Visit { id: string; job: string; place: string; when: string; km: string; status: string }
function VendorVisits() {
  return (
    <EnterpriseModule<Visit>
      role="vendor" breadcrumb={["Field Work", "Geo-tagged Visits"]}
      title="Geo-tagged Visits" subtitle="Every visit with GPS trail and time stamp."
      columns={[{ key: "id", label: "Visit" }, { key: "job", label: "Job" }, { key: "place", label: "Place" }, { key: "when", label: "When" }, { key: "km", label: "Distance", align: "right" }, { key: "status", label: "Status" }]}
      initialRows={[
        { id: "VZ-1", job: "J-4021", place: "Andheri West, Mumbai", when: "Today 10:12", km: "8.4 km", status: "Complete" },
        { id: "VZ-2", job: "J-4019", place: "HSR Layout, Bengaluru", when: "Yesterday 15:30", km: "12.2 km", status: "Complete" },
      ]}
      filters={[{ key: "status", label: "Status", options: ["Complete", "Pending"] }]}
      filterMatch={(r, a) => !a.status?.length || a.status.includes(r.status)}
      newOptions={[{ label: "Log visit", hint: "Manual entry",
        fields: [{ name: "job", label: "Job", required: true }, { name: "place", label: "Place", required: true }],
        toRow: (v) => ({ id: `VZ-${Math.floor(Math.random() * 900)}`, job: v.job, place: v.place, when: "just now", km: "—", status: "Complete" }) }]}
    />
  );
}

interface Invoice { id: string; period: string; amount: string; status: string }
function VendorInvoices() {
  return (
    <EnterpriseModule<Invoice>
      role="vendor" breadcrumb={["Account", "Invoices"]}
      title="Invoices" subtitle="Earnings, payouts and TDS statements."
      kpis={[
        { label: "Pending payout", value: "₹42,300", tone: "warning" },
        { label: "Paid (YTD)", value: "₹4.2L", tone: "success" },
        { label: "Avg / month", value: "₹35k" },
        { label: "TDS deducted", value: "₹18k" },
      ]}
      columns={[{ key: "id", label: "Invoice" }, { key: "period", label: "Period" }, { key: "amount", label: "Amount", align: "right" }, { key: "status", label: "Status" }]}
      initialRows={[
        { id: "VINV-3401", period: "Jul 2026", amount: "₹42,300", status: "Due" },
        { id: "VINV-3400", period: "Jun 2026", amount: "₹38,900", status: "Paid" },
        { id: "VINV-3399", period: "May 2026", amount: "₹41,200", status: "Paid" },
      ]}
      filters={[{ key: "status", label: "Status", options: ["Paid", "Due", "Overdue"] }]}
      filterMatch={(r, a) => !a.status?.length || a.status.includes(r.status)}
      newOptions={[{ label: "Raise payout request", hint: "Ask for early settlement",
        fields: [{ name: "amount", label: "Amount", required: true, type: "number" }, { name: "note", label: "Note" }],
        toRow: (v) => ({ id: `REQ-${Math.floor(Math.random() * 900)}`, period: "—", amount: `₹${v.amount}`, status: "Due" }) }]}
    />
  );
}

function VendorMessages() {
  return (
    <PortalShell role="vendor">
      <PageHeader title="Communications" subtitle="Talk to dispatch, verifiers and support." />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 shadow-card lg:col-span-1">
          <div className="text-sm font-semibold">Threads</div>
          <ul className="mt-2 divide-y divide-border">
            {["Dispatch", "Verifier · Aditi", "Support"].map((t) => (
              <li key={t} className="py-2 text-sm hover:bg-muted"><button className="w-full text-left">{t}</button></li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-card lg:col-span-2">
          <div className="text-sm font-semibold">Dispatch</div>
          <div className="mt-3 space-y-2 text-sm">
            <div className="rounded-md bg-muted p-2">Please prioritise J-4020 today.</div>
            <div className="rounded-md bg-primary/10 p-2 text-right">On it — reaching Hinjewadi by 11 AM.</div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); toast({ title: "Message sent", tone: "success" }); }} className="mt-4 flex gap-2">
            <input className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Type a message…" />
            <button className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">Send</button>
          </form>
        </div>
      </div>
    </PortalShell>
  );
}

function VendorCompliance() {
  return (
    <EnterpriseModule<{ id: string; doc: string; expires: string; status: string }>
      role="vendor" breadcrumb={["Account", "Compliance"]}
      title="Compliance" subtitle="Keep your KYC and licences up to date."
      columns={[{ key: "doc", label: "Document" }, { key: "expires", label: "Expires" }, { key: "status", label: "Status" }]}
      initialRows={[
        { id: "1", doc: "PAN Card", expires: "—", status: "OK" },
        { id: "2", doc: "GST Certificate", expires: "Mar 2027", status: "OK" },
        { id: "3", doc: "Police Verification", expires: "Aug 2026", status: "Renew soon" },
      ]}
      filters={[{ key: "status", label: "Status", options: ["OK", "Renew soon", "Expired"] }]}
      filterMatch={(r, a) => !a.status?.length || a.status.includes(r.status)}
      newOptions={[{ label: "Upload document", hint: "PDF or image",
        fields: [{ name: "doc", label: "Document name", required: true }, { name: "expires", label: "Expires on" }],
        toRow: (v) => ({ id: `d-${Math.random().toString(36).slice(2, 6)}`, doc: v.doc, expires: v.expires || "—", status: "OK" }) }]}
    />
  );
}

function VendorKpi() {
  return (
    <PortalShell role="vendor">
      <PageHeader title="Awards & KPI" subtitle="Your performance vs the vendor network." />
      <section className="grid gap-4 sm:grid-cols-4">
        {[{ l: "Completion", v: "98%" }, { l: "On-time", v: "95%" }, { l: "Quality", v: "4.8" }, { l: "Rejections", v: "1.1%" }].map((k) => (
          <div key={k.l} className="rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{k.l}</div>
            <div className="mt-2 text-2xl font-semibold">{k.v}</div>
          </div>
        ))}
      </section>
    </PortalShell>
  );
}

function VendorSettings() {
  return (
    <PortalShell role="vendor">
      <PageHeader title="Settings" subtitle="Profile, coverage areas, notification preferences and bank details." />
      <div className="max-w-2xl rounded-xl border border-border bg-card p-5 shadow-card">
        <div className="text-sm">Configure your coverage regions, availability and payout account here.</div>
      </div>
    </PortalShell>
  );
}

export const vendorRegistry: Record<string, React.ComponentType> = {
  "requests": VendorJobs,
  "upload": VendorUploads,
  "visits": VendorVisits,
  "invoices": VendorInvoices,
  "messages": VendorMessages,
  "compliance": VendorCompliance,
  "kpi": VendorKpi,
  "settings": VendorSettings,
};
export function hasVendorModule(path: string) { return path in vendorRegistry; }
