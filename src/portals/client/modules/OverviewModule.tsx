import { EnterpriseModule } from "@/portals/shared/EnterpriseModule";

interface Req { id: string; candidate: string; package: string; stage: string; status: string; sla: string; updated: string }

const seed: Req[] = [
  { id: "REQ-24118", candidate: "Anaya Sharma", package: "Standard+", stage: "Employment", status: "In Progress", sla: "On track", updated: "2m ago" },
  { id: "REQ-24117", candidate: "Rahul Verma", package: "Executive", stage: "Court", status: "Attention", sla: "Breach risk", updated: "12m ago" },
  { id: "REQ-24116", candidate: "Priya Nair", package: "Basic", stage: "Address", status: "Awaiting", sla: "On track", updated: "1h ago" },
  { id: "REQ-24115", candidate: "Vikram Joshi", package: "Standard", stage: "Education", status: "Completed", sla: "Met", updated: "3h ago" },
  { id: "REQ-24114", candidate: "Meera Patel", package: "Standard+", stage: "Report", status: "Completed", sla: "Met", updated: "5h ago" },
  { id: "REQ-24113", candidate: "Arjun Reddy", package: "Executive", stage: "Employment", status: "In Progress", sla: "On track", updated: "7h ago" },
];

export function ClientOverviewModule() {
  return (
    <EnterpriseModule<Req>
      role="client"
      breadcrumb={["Overview"]}
      title="Dashboard"
      subtitle="Every request you've raised — track status, SLAs and reports in real time."
      kpis={[
        { label: "Active", value: "86", tone: "info" },
        { label: "Completed (30d)", value: "412", tone: "success" },
        { label: "SLA breaches", value: "3", tone: "destructive" },
        { label: "Avg TAT", value: "3.4d" },
      ]}
      columns={[
        { key: "id", label: "Request" },
        { key: "candidate", label: "Candidate" },
        { key: "package", label: "Package" },
        { key: "stage", label: "Stage" },
        { key: "status", label: "Status", render: (r) => (
          <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
            r.status === "Completed" ? "bg-success/15 text-success" :
            r.status === "Attention" ? "bg-destructive/15 text-destructive" :
            r.status === "Awaiting"  ? "bg-warning/15 text-warning" : "bg-info/15 text-info"
          }`}>{r.status}</span>
        ) },
        { key: "sla", label: "SLA" },
        { key: "updated", label: "Updated", align: "right" },
      ]}
      initialRows={seed}
      filters={[
        { key: "status", label: "Status", options: ["In Progress", "Awaiting", "Completed", "Attention"] },
        { key: "package", label: "Package", options: ["Basic", "Standard", "Standard+", "Executive"] },
      ]}
      filterMatch={(r, a) =>
        (!a.status?.length || a.status.includes(r.status)) &&
        (!a.package?.length || a.package.includes(r.package))
      }
      newOptions={[
        { label: "New BGV Request", hint: "Single candidate",
          fields: [
            { name: "candidate", label: "Candidate name", required: true },
            { name: "package", label: "Package", type: "select", options: ["Basic", "Standard", "Standard+", "Executive"], required: true },
            { name: "priority", label: "Priority", type: "select", options: ["Normal", "High", "Rush"] },
            { name: "email", label: "Candidate email", type: "email", required: true },
          ],
          toRow: (v) => ({ id: `REQ-${24200 + Math.floor(Math.random() * 900)}`, candidate: v.candidate, package: v.package, stage: "Intake", status: "Awaiting", sla: "On track", updated: "just now" }),
        },
        { label: "Draft from template", hint: "Reuse a saved package",
          fields: [
            { name: "template", label: "Template", type: "select", options: ["Standard Corporate", "Executive Hire", "Blue-collar"], required: true },
            { name: "candidate", label: "Candidate name", required: true },
          ],
          toRow: (v) => ({ id: `REQ-${24300 + Math.floor(Math.random() * 900)}`, candidate: v.candidate, package: v.template, stage: "Intake", status: "Awaiting", sla: "On track", updated: "just now" }),
        },
      ]}
      renderDetail={(r) => (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Kv k="Request" v={r.id} /><Kv k="Candidate" v={r.candidate} />
            <Kv k="Package" v={r.package} /><Kv k="Stage" v={r.stage} />
            <Kv k="Status" v={r.status} /><Kv k="SLA" v={r.sla} />
          </div>
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Verification pipeline</div>
            <ol className="space-y-2">
              {["Identity", "Document", "Address", "Education", "Employment", "Court", "Report"].map((s, i) => (
                <li key={s} className="flex items-center gap-3 rounded-md border border-border p-2">
                  <span className={`h-2 w-2 rounded-full ${i < 4 ? "bg-success" : i === 4 ? "bg-info" : "bg-muted-foreground/30"}`} />
                  <span className="text-sm">{s}</span>
                  <span className="ml-auto text-xs text-muted-foreground">{i < 4 ? "Cleared" : i === 4 ? "In progress" : "Pending"}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    />
  );
}

function Kv({ k, v }: { k: string; v: string }) {
  return <div><div className="text-[11px] uppercase tracking-wider text-muted-foreground">{k}</div><div className="mt-0.5 font-medium">{v}</div></div>;
}
