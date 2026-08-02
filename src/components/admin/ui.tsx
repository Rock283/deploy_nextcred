import { useEffect, useRef, useState, type ReactNode } from "react";
import { Filter, Download, Plus, ChevronDown, X, Check } from "lucide-react";

/** Small popover primitive that closes on outside click / Escape. */
export function Popover({ trigger, children, align = "right", width = "w-72" }: { trigger: ReactNode; children: (close: () => void) => ReactNode; align?: "left" | "right"; width?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <div className="relative" ref={ref}>
      <div onClick={() => setOpen((v) => !v)}>{trigger}</div>
      {open && (
        <div className={`absolute z-50 mt-2 ${width} rounded-lg border border-border bg-popover p-3 shadow-elegant ${align === "right" ? "right-0" : "left-0"}`}>
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}

/** Simple toast — one-at-a-time notification. */
type Toast = { id: number; title: string; desc?: string; tone?: "success" | "info" | "warning" };
let toastListeners: ((t: Toast) => void)[] = [];
export function toast(t: Omit<Toast, "id">) {
  const full: Toast = { id: Date.now() + Math.random(), tone: "info", ...t };
  toastListeners.forEach((l) => l(full));
}
export function ToastHost() {
  const [items, setItems] = useState<Toast[]>([]);
  useEffect(() => {
    const push = (t: Toast) => {
      setItems((s) => [...s, t]);
      setTimeout(() => setItems((s) => s.filter((i) => i.id !== t.id)), 3200);
    };
    toastListeners.push(push);
    return () => { toastListeners = toastListeners.filter((l) => l !== push); };
  }, []);
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
      {items.map((t) => (
        <div key={t.id} className="pointer-events-auto min-w-[260px] max-w-sm rounded-lg border border-border bg-card p-3 shadow-elegant">
          <div className="flex items-start gap-2">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: `var(--${t.tone || "info"})` }} />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold">{t.title}</div>
              {t.desc && <div className="mt-0.5 text-xs text-muted-foreground">{t.desc}</div>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Trigger a real file download in the browser. */
export function downloadFile(name: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function toCSV(rows: Record<string, unknown>[]) {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]);
  const esc = (v: unknown) => {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

/** Simple, real modal for forms & content. */
export function Modal({ open, onClose, title, children, size = "md" }: { open: boolean; onClose: () => void; title: string; children: ReactNode; size?: "sm" | "md" | "lg" }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  const w = size === "sm" ? "max-w-md" : size === "lg" ? "max-w-3xl" : "max-w-xl";
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full ${w} rounded-xl border border-border bg-background shadow-elegant`}>
        <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
          <div className="text-sm font-semibold">{title}</div>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-md hover:bg-muted"><X className="h-4 w-4" /></button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>
  );
}

/** Form modal driven by a field spec. */
export interface FormField { name: string; label: string; type?: "text" | "email" | "select" | "textarea" | "number"; options?: string[]; required?: boolean; placeholder?: string; defaultValue?: string }
export function FormModal({ open, onClose, title, fields, submitLabel = "Create", onSubmit }: { open: boolean; onClose: () => void; title: string; fields: FormField[]; submitLabel?: string; onSubmit: (v: Record<string, string>) => void }) {
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!open) return;
    const initial: Record<string, string> = {};
    fields.forEach((f) => { initial[f.name] = f.defaultValue ?? ""; });
    setValues(initial);
  }, [open, fields]);
  const set = (k: string, v: string) => setValues((s) => ({ ...s, [k]: v }));
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <form
        onSubmit={(e) => { e.preventDefault(); onSubmit(values); onClose(); }}
        className="space-y-3"
      >
        {fields.map((f) => (
          <label key={f.name} className="block">
            <div className="mb-1 text-xs font-medium text-muted-foreground">{f.label}{f.required && <span className="text-destructive"> *</span>}</div>
            {f.type === "textarea" ? (
              <textarea
                required={f.required} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)}
                placeholder={f.placeholder} rows={3}
                className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none ring-ring/40 focus:ring-2"
              />
            ) : f.type === "select" ? (
              <select
                required={f.required} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)}
                className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none ring-ring/40 focus:ring-2"
              >
                <option value="">Select…</option>
                {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input
                type={f.type || "text"} required={f.required} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)}
                placeholder={f.placeholder}
                className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none ring-ring/40 focus:ring-2"
              />
            )}
          </label>
        ))}
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="rounded-md border border-input bg-card px-3 py-1.5 text-sm">Cancel</button>
          <button type="submit" className="rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground">{submitLabel}</button>
        </div>
      </form>
    </Modal>
  );
}

/** Action bar: Filter (popover with checkboxes), Export (dropdown of formats + real file), New (dropdown of create actions). */
export interface FilterField { key: string; label: string; options: string[] }
export function ActionBar({
  filters, activeFilters, onFilterChange,
  exportName = "export",
  exportRows,
  exportFormats,
  newOptions,
  onNew,
  extra,
}: {
  filters?: FilterField[];
  activeFilters?: Record<string, string[]>;
  onFilterChange?: (next: Record<string, string[]>) => void;
  exportName?: string;
  exportRows?: () => Record<string, unknown>[];
  exportFormats?: string[];
  newOptions?: { label: string; hint?: string }[];
  onNew?: (label: string) => void;
  extra?: ReactNode;
}) {
  const activeCount = Object.values(activeFilters || {}).reduce((n, arr) => n + arr.length, 0);
  const formats = exportFormats ?? ["CSV", "Excel (XLSX)", "PDF Report", "JSON"];

  const doExport = (fmt: string) => {
    const rows = exportRows?.() ?? [];
    const ts = new Date().toISOString().slice(0, 10);
    const base = `${exportName}-${ts}`;
    if (fmt.startsWith("CSV")) {
      downloadFile(`${base}.csv`, toCSV(rows), "text/csv");
    } else if (fmt.startsWith("JSON")) {
      downloadFile(`${base}.json`, JSON.stringify(rows, null, 2), "application/json");
    } else if (fmt.startsWith("Excel")) {
      // XLSX-compatible CSV (Excel opens .csv natively); tag as .xls for clarity
      downloadFile(`${base}.xls`, toCSV(rows), "application/vnd.ms-excel");
    } else if (fmt.startsWith("PDF")) {
      // Text-based printable report
      const body = rows.length
        ? [Object.keys(rows[0]).join(" | "), "---", ...rows.map((r) => Object.values(r).join(" | "))].join("\n")
        : "No data.";
      downloadFile(`${base}.pdf.txt`, `PDF Report — ${exportName}\n${new Date().toString()}\n\n${body}`, "application/pdf");
    } else {
      downloadFile(`${base}.txt`, toCSV(rows), "text/plain");
    }
    toast({ title: `Downloaded ${fmt}`, desc: `${rows.length} rows · ${base}`, tone: "success" });
  };

  return (
    <>
      {extra}
      {filters && (
        <Popover
          trigger={
            <button className="inline-flex items-center gap-1.5 rounded-md border border-input bg-card px-3 py-2 text-sm hover:bg-muted">
              <Filter className="h-4 w-4" /> Filter
              {activeCount > 0 && <span className="rounded-full bg-primary px-1.5 text-[10px] font-semibold text-primary-foreground">{activeCount}</span>}
            </button>
          }
          width="w-80"
        >
          {(close) => (
            <div>
              <div className="mb-2 flex items-center justify-between">
                <div className="text-sm font-semibold">Filters</div>
                <button className="text-xs text-muted-foreground hover:text-foreground" onClick={() => { onFilterChange?.({}); }}>Clear all</button>
              </div>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {filters.map((f) => (
                  <div key={f.key}>
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{f.label}</div>
                    <div className="flex flex-wrap gap-1">
                      {f.options.map((o) => {
                        const on = (activeFilters?.[f.key] || []).includes(o);
                        return (
                          <button
                            key={o}
                            onClick={() => {
                              const cur = new Set(activeFilters?.[f.key] || []);
                              if (cur.has(o)) cur.delete(o); else cur.add(o);
                              onFilterChange?.({ ...(activeFilters || {}), [f.key]: [...cur] });
                            }}
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs ${on ? "border-primary bg-primary/10 text-primary" : "border-input bg-card text-muted-foreground hover:bg-muted"}`}
                          >
                            {on && <Check className="h-3 w-3" />}
                            {o}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-end">
                <button onClick={close} className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Apply</button>
              </div>
            </div>
          )}
        </Popover>
      )}
      <Popover
        trigger={
          <button className="inline-flex items-center gap-1.5 rounded-md border border-input bg-card px-3 py-2 text-sm hover:bg-muted">
            <Download className="h-4 w-4" /> Export <ChevronDown className="h-3.5 w-3.5 opacity-60" />
          </button>
        }
        width="w-56"
      >
        {(close) => (
          <div className="space-y-0.5">
            <div className="mb-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Export as</div>
            {formats.map((f) => (
              <button
                key={f}
                onClick={() => { doExport(f); close(); }}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
              >
                <Download className="h-3.5 w-3.5 text-muted-foreground" /> {f}
              </button>
            ))}
          </div>
        )}
      </Popover>
      {newOptions && newOptions.length > 0 && (
        <Popover
          trigger={
            <button className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-95">
              <Plus className="h-4 w-4" /> New <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </button>
          }
          width="w-64"
        >
          {(close) => (
            <div className="space-y-0.5">
              <div className="mb-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Create</div>
              {newOptions.map((o) => (
                <button
                  key={o.label}
                  onClick={() => { onNew?.(o.label); close(); }}
                  className="flex w-full flex-col items-start gap-0.5 rounded-md px-2 py-1.5 text-left hover:bg-muted"
                >
                  <span className="text-sm font-medium">{o.label}</span>
                  {o.hint && <span className="text-xs text-muted-foreground">{o.hint}</span>}
                </button>
              ))}
            </div>
          )}
        </Popover>
      )}
    </>
  );
}

/** Right-side drawer/modal for detail views. */
export function Drawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-2xl overflow-y-auto border-l border-border bg-background shadow-elegant">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-6 py-4 backdrop-blur">
          <div className="text-base font-semibold">{title}</div>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-md hover:bg-muted"><X className="h-4 w-4" /></button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
