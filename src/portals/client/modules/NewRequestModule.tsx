import { useState } from "react";
import { PortalShell, PageHeader } from "@/components/portal-shell";
import { toast } from "@/portals/shared/ui";
import { Link } from "@tanstack/react-router";

export function ClientNewRequestModule() {
  const [pkg, setPkg] = useState("Standard+");
  const [priority, setPriority] = useState("Normal");

  return (
    <PortalShell role="client">
      <PageHeader title="Create BGV Request" subtitle="Launch a single-candidate verification. For many at once use Bulk Upload." />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast({ title: "Request created", desc: "You'll get a confirmation email in a moment.", tone: "success" });
        }}
        className="grid gap-6 lg:grid-cols-3"
      >
        <div className="lg:col-span-2 space-y-4 rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Candidate name" required><input required className="input" /></Field>
            <Field label="Candidate email" required><input required type="email" className="input" /></Field>
            <Field label="Phone"><input className="input" /></Field>
            <Field label="Job role"><input className="input" placeholder="e.g. Senior Engineer" /></Field>
          </div>
          <Field label="Package" required>
            <div className="grid gap-2 sm:grid-cols-4">
              {["Basic", "Standard", "Standard+", "Executive"].map((p) => (
                <label key={p} className={`cursor-pointer rounded-md border p-3 text-sm ${pkg === p ? "border-primary bg-primary/5" : "border-border"}`}>
                  <input type="radio" name="pkg" className="sr-only" checked={pkg === p} onChange={() => setPkg(p)} />
                  <div className="font-semibold">{p}</div>
                  <div className="text-xs text-muted-foreground">{p === "Executive" ? "9 checks" : p === "Standard+" ? "7 checks" : p === "Standard" ? "5 checks" : "3 checks"}</div>
                </label>
              ))}
            </div>
          </Field>
          <Field label="Priority">
            <div className="flex gap-2">
              {["Normal", "High", "Rush"].map((p) => (
                <button key={p} type="button" onClick={() => setPriority(p)} className={`rounded-md border px-3 py-1.5 text-xs ${priority === p ? "border-primary bg-primary/10 text-primary" : "border-border"}`}>{p}</button>
              ))}
            </div>
          </Field>
          <Field label="Notes for verifier"><textarea rows={3} className="input" /></Field>
          <div className="flex justify-end gap-2 pt-2">
            <Link to="/client" className="rounded-md border border-input bg-card px-4 py-2 text-sm">Cancel</Link>
            <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Create request</button>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Estimated</div>
            <div className="mt-2 text-2xl font-semibold">{pkg === "Executive" ? "5–7 days" : pkg === "Standard+" ? "3–4 days" : "2–3 days"}</div>
            <div className="mt-1 text-xs text-muted-foreground">Priority "{priority}" applies SLA rules automatically.</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="text-sm font-semibold">What we'll verify</div>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {["Identity & face match", "Address (physical / digital)", "Education", pkg === "Basic" ? null : "Employment (last 2)", pkg === "Executive" ? "Court & criminal (national)" : null, pkg === "Executive" ? "Global watchlist" : null].filter(Boolean).map((s) => (
                <li key={String(s)}>• {s}</li>
              ))}
            </ul>
          </div>
        </aside>
      </form>

      <style>{`.input{width:100%;border:1px solid hsl(var(--input));background:hsl(var(--card));padding:.5rem .75rem;font-size:.875rem;border-radius:.375rem}`}</style>
    </PortalShell>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mb-1 text-xs font-medium text-muted-foreground">{label}{required && <span className="text-destructive"> *</span>}</div>
      {children}
    </label>
  );
}
