import { useMemo, useRef, useState } from "react";
import { PortalShell, PageHeader } from "@/components/portal-shell";
import { ActionBar, toast, FormModal } from "@/portals/shared/ui";
import { Upload, FileText, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

interface Row { name: string; email: string; package: string; state: "valid" | "invalid" | "duplicate"; note?: string }

const demo: Row[] = [
  { name: "Anaya Sharma", email: "anaya@acme.com", package: "Standard+", state: "valid" },
  { name: "Rahul Verma", email: "rahul@acme.com", package: "Executive", state: "valid" },
  { name: "Meera Patel", email: "meera@", package: "Standard", state: "invalid", note: "Invalid email" },
  { name: "Priya Nair", email: "priya@acme.com", package: "Standard+", state: "duplicate", note: "Already in REQ-24001" },
  { name: "Kabir Malhotra", email: "kabir@acme.com", package: "Basic", state: "valid" },
  { name: "Divya Iyer", email: "divya@acme.com", package: "Executive", state: "valid" },
];

export function ClientBulkUploadModule() {
  const [rows, setRows] = useState<Row[]>(demo);
  const [file, setFile] = useState<string>("candidates_sample.csv");
  const [active, setActive] = useState<Record<string, string[]>>({});
  const [openNew, setOpenNew] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    if (!active.state?.length) return rows;
    return rows.filter((r) => active.state.includes(r.state));
  }, [rows, active]);

  const counts = { valid: rows.filter((r) => r.state === "valid").length, invalid: rows.filter((r) => r.state === "invalid").length, duplicate: rows.filter((r) => r.state === "duplicate").length };

  const onFile = (f: File | null) => {
    if (!f) return;
    setFile(f.name);
    toast({ title: "File parsed", desc: `${f.name} · 6 rows detected`, tone: "success" });
  };

  const submit = () => {
    const ok = rows.filter((r) => r.state === "valid").length;
    toast({ title: `${ok} requests queued`, desc: "Invalid/duplicate rows were skipped.", tone: "success" });
    setRows((s) => s.filter((r) => r.state !== "valid"));
  };

  return (
    <PortalShell role="client">
      <PageHeader
        title="Bulk Upload"
        subtitle="Drop a CSV to launch verifications for many candidates at once."
        actions={
          <ActionBar
            filters={[{ key: "state", label: "Row status", options: ["valid", "invalid", "duplicate"] }]}
            activeFilters={active}
            onFilterChange={setActive}
            exportName="bulk-upload"
            exportRows={() => filtered as unknown as Record<string, unknown>[]}
            newOptions={[
              { label: "New bulk upload", hint: "Reset and pick a new file" },
              { label: "Download template", hint: "CSV template with required columns" },
              { label: "Map columns", hint: "Custom field mapping" },
            ]}
            onNew={(l) => {
              if (l === "New bulk upload") { setRows([]); setFile(""); inputRef.current?.click(); }
              else if (l === "Download template") {
                const csv = "name,email,package,priority\nAnaya Sharma,anaya@acme.com,Standard+,Normal\n";
                const blob = new Blob([csv], { type: "text/csv" });
                const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "bgv-template.csv"; a.click();
                toast({ title: "Template downloaded", tone: "success" });
              } else setOpenNew(l);
            }}
          />
        }
      />

      <input ref={inputRef} type="file" accept=".csv" className="hidden" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />

      <section
        className="rounded-xl border-2 border-dashed border-border bg-card p-8 text-center"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files?.[0] ?? null); setRows(demo); }}
      >
        <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
        <div className="mt-2 text-sm font-medium">Drop your CSV here or <button onClick={() => inputRef.current?.click()} className="text-primary hover:underline">browse</button></div>
        <div className="mt-1 text-xs text-muted-foreground">{file ? <><FileText className="inline h-3 w-3" /> {file}</> : "Max 5,000 rows per file."}</div>
      </section>

      <section className="mt-6 grid gap-3 sm:grid-cols-3">
        <Stat label="Valid" value={counts.valid} tone="success" Icon={CheckCircle2} />
        <Stat label="Invalid" value={counts.invalid} tone="destructive" Icon={XCircle} />
        <Stat label="Duplicate" value={counts.duplicate} tone="warning" Icon={AlertTriangle} />
      </section>

      <section className="mt-6 overflow-hidden rounded-xl border border-border bg-card shadow-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="text-sm font-semibold">Preview · {filtered.length} rows</div>
          <button onClick={submit} disabled={counts.valid === 0} className="rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground disabled:opacity-50">Submit {counts.valid} requests</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                {["Name", "Email", "Package", "State", "Note"].map((h) => <th key={h} className="px-4 py-2.5 text-left font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((r, i) => (
                <tr key={i}>
                  <td className="px-4 py-2.5">
                    <input value={r.name} onChange={(e) => setRows((s) => s.map((x, j) => (rows.indexOf(r) === j || x === r ? { ...x, name: e.target.value } : x)))} className="w-full rounded border border-transparent bg-transparent px-1 py-0.5 hover:border-input focus:border-input focus:outline-none" />
                  </td>
                  <td className="px-4 py-2.5">
                    <input value={r.email} onChange={(e) => setRows((s) => s.map((x) => (x === r ? { ...x, email: e.target.value, state: /.+@.+\..+/.test(e.target.value) ? "valid" : "invalid", note: /.+@.+\..+/.test(e.target.value) ? undefined : "Invalid email" } : x)))} className="w-full rounded border border-transparent bg-transparent px-1 py-0.5 hover:border-input focus:border-input focus:outline-none" />
                  </td>
                  <td className="px-4 py-2.5">{r.package}</td>
                  <td className="px-4 py-2.5">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      r.state === "valid" ? "bg-success/15 text-success" : r.state === "invalid" ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning"
                    }`}>{r.state}</span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">{r.note ?? "—"}</td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={5} className="px-4 py-10 text-center text-muted-foreground text-sm">No rows yet — upload a CSV to begin.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <FormModal
        open={openNew === "Map columns"}
        onClose={() => setOpenNew(null)}
        title="Map columns"
        fields={[
          { name: "name", label: "Name column", defaultValue: "name", required: true },
          { name: "email", label: "Email column", defaultValue: "email", required: true },
          { name: "package", label: "Package column", defaultValue: "package", required: true },
        ]}
        onSubmit={() => toast({ title: "Column mapping saved", tone: "success" })}
      />
    </PortalShell>
  );
}

function Stat({ label, value, tone, Icon }: { label: string; value: number; tone: string; Icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-card">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className={`grid h-7 w-7 place-items-center rounded-md bg-${tone}/15 text-${tone}`}><Icon className="h-4 w-4" /></span>
      </div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}
