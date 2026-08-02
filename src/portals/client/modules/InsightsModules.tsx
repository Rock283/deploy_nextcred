import { EnterpriseModule } from "@/portals/shared/EnterpriseModule";

interface IntelRow { company: string; sector: string; risk: string; watchlist: string; registered: string; lastReview: string }
export function ClientIntelligenceModule() {
  return (
    <EnterpriseModule<IntelRow>
      role="client"
      breadcrumb={["Insights", "Company Intelligence"]}
      title="Company Intelligence"
      subtitle="Vet prior employers, vendors and partners — corporate footprint, sanctions and litigation."
      kpis={[
        { label: "Companies indexed", value: "8.4M" },
        { label: "Live watchlists", value: "42", tone: "info" },
        { label: "Flagged this week", value: "17", tone: "warning" },
        { label: "Cases with risk", value: "3.1%", tone: "destructive" },
      ]}
      columns={[
        { key: "company", label: "Company" }, { key: "sector", label: "Sector" },
        { key: "risk", label: "Risk", render: (r) => (
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${r.risk === "High" ? "bg-destructive/15 text-destructive" : r.risk === "Medium" ? "bg-warning/15 text-warning" : "bg-success/15 text-success"}`}>{r.risk}</span>
        ) },
        { key: "watchlist", label: "Watchlist" }, { key: "registered", label: "Registered" }, { key: "lastReview", label: "Last review", align: "right" },
      ]}
      initialRows={[
        { company: "Northwind Systems", sector: "IT Services", risk: "Low", watchlist: "None", registered: "Bengaluru, IN", lastReview: "3d ago" },
        { company: "Helix Pharma", sector: "Pharma", risk: "Medium", watchlist: "USFDA — 2023", registered: "Hyderabad, IN", lastReview: "2w ago" },
        { company: "Meridian Capital", sector: "BFSI", risk: "High", watchlist: "SEBI adjudication", registered: "Mumbai, IN", lastReview: "1w ago" },
      ]}
      filters={[{ key: "risk", label: "Risk", options: ["Low", "Medium", "High"] }, { key: "sector", label: "Sector", options: ["IT Services", "Pharma", "BFSI", "Manufacturing"] }]}
      filterMatch={(r, a) => (!a.risk?.length || a.risk.includes(r.risk)) && (!a.sector?.length || a.sector.includes(r.sector))}
      newOptions={[
        { label: "Lookup company", hint: "Instant intelligence report",
          fields: [{ name: "company", label: "Company", required: true }, { name: "country", label: "Country", type: "select", options: ["India", "United States", "United Kingdom", "Singapore", "UAE"], required: true }],
          toRow: (v) => ({ company: v.company, sector: "—", risk: "Low", watchlist: "Scanning…", registered: v.country, lastReview: "just now" }) },
      ]}
    />
  );
}

interface ReportRow { id: string; candidate: string; package: string; verdict: string; signed: string }
export function ClientReportsModule() {
  return (
    <EnterpriseModule<ReportRow>
      role="client"
      breadcrumb={["Insights", "Reports"]}
      title="Reports"
      subtitle="Signed reports ready to download or share with candidates."
      kpis={[
        { label: "Signed (30d)", value: "412", tone: "success" },
        { label: "Awaiting signature", value: "18", tone: "warning" },
        { label: "Rework", value: "4", tone: "destructive" },
        { label: "Avg pages", value: "12" },
      ]}
      columns={[
        { key: "id", label: "Report" }, { key: "candidate", label: "Candidate" },
        { key: "package", label: "Package" },
        { key: "verdict", label: "Verdict", render: (r) => (
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${r.verdict === "Clear" ? "bg-success/15 text-success" : r.verdict === "Discrepant" ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning"}`}>{r.verdict}</span>
        ) },
        { key: "signed", label: "Signed", align: "right" },
      ]}
      initialRows={[
        { id: "RPT-24188", candidate: "Anaya Sharma", package: "Standard+", verdict: "Clear", signed: "2h ago" },
        { id: "RPT-24187", candidate: "Rahul Verma", package: "Executive", verdict: "Discrepant", signed: "5h ago" },
        { id: "RPT-24186", candidate: "Meera Patel", package: "Standard", verdict: "Clear", signed: "1d ago" },
      ]}
      filters={[{ key: "verdict", label: "Verdict", options: ["Clear", "Discrepant", "Insufficient"] }, { key: "package", label: "Package", options: ["Basic", "Standard", "Standard+", "Executive"] }]}
      filterMatch={(r, a) => (!a.verdict?.length || a.verdict.includes(r.verdict)) && (!a.package?.length || a.package.includes(r.package))}
      newOptions={[
        { label: "Re-run verification", hint: "Regenerate a specific check",
          fields: [{ name: "report", label: "Report ID", required: true }, { name: "check", label: "Check", type: "select", options: ["Identity", "Address", "Education", "Employment", "Court"], required: true }],
          toRow: (v) => ({ id: `RPT-${Math.floor(Math.random() * 900) + 24200}`, candidate: "Re-run", package: v.check, verdict: "Insufficient", signed: "queued" }) },
      ]}
    />
  );
}

interface Pkg { name: string; checks: string; tat: string; price: string; active: boolean }
export function ClientPackagesModule() {
  return (
    <EnterpriseModule<Pkg>
      role="client"
      breadcrumb={["Requests", "Packages & Services"]}
      title="Packages & Services"
      subtitle="Configure the verification bundles your team can select at request time."
      columns={[
        { key: "name", label: "Package" }, { key: "checks", label: "Checks" },
        { key: "tat", label: "TAT" }, { key: "price", label: "Price / check", align: "right" },
        { key: "active", label: "Active", render: (r) => r.active ? "Yes" : "No" },
      ]}
      initialRows={[
        { name: "Basic", checks: "ID · Address · Education", tat: "2–3d", price: "₹450", active: true },
        { name: "Standard", checks: "+ Employment × 2", tat: "3–4d", price: "₹780", active: true },
        { name: "Standard+", checks: "+ Court · Reference", tat: "3–5d", price: "₹1,150", active: true },
        { name: "Executive", checks: "+ Global watchlist · Deep court", tat: "5–7d", price: "₹2,400", active: true },
      ]}
      filters={[{ key: "active", label: "Active", options: ["true", "false"] }]}
      filterMatch={(r, a) => !a.active?.length || a.active.includes(String(r.active))}
      newOptions={[
        { label: "New package", hint: "Custom bundle",
          fields: [{ name: "name", label: "Name", required: true }, { name: "checks", label: "Checks (comma-separated)", required: true }, { name: "tat", label: "TAT", placeholder: "3–5d" }, { name: "price", label: "Price / check" }],
          toRow: (v) => ({ name: v.name, checks: v.checks, tat: v.tat, price: v.price, active: true }) },
      ]}
    />
  );
}
