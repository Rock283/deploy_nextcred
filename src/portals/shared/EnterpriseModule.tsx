import { useMemo, useState, type ReactNode } from "react";
import { PortalShell, PageHeader } from "@/components/portal-shell";
import type { Role } from "@/lib/nav";
import { ActionBar, Drawer, FormModal, toast, type FilterField, type FormField } from "@/portals/shared/ui";
import { ChevronRight, Search } from "lucide-react";

/**
 * Enterprise, reusable data-module for every non-admin portal page.
 *
 * A module = header + KPI strip + searchable/filterable data table +
 * detail drawer, all connected to real local state so Filter / Export
 * / New actually change what the user sees and produce real downloads.
 *
 * Modules elsewhere in the code (bulk upload, analytics dashboards)
 * compose this by passing custom `beforeTable` or `afterTable` slots.
 */

export interface Column<T> {
  key: keyof T & string;
  label: string;
  align?: "left" | "right";
  render?: (row: T) => ReactNode;
}

export interface Kpi {
  label: string;
  value: string;
  tone?: "default" | "success" | "warning" | "info" | "destructive";
}

export interface NewOptionSpec {
  label: string;
  hint?: string;
  fields: FormField[];
  toRow: (values: Record<string, string>) => Record<string, unknown>;
}

export interface EnterpriseModuleProps<T> {
  role: Role;
  breadcrumb: string[];
  title: string;
  subtitle?: string;
  kpis?: Kpi[];
  columns: Column<T>[];
  initialRows: T[];
  /** Server-agnostic filter definition — options render as chips in the popover. */
  filters?: FilterField[];
  /** Rows accessor a filter uses: return true to keep the row. */
  filterMatch?: (row: T, active: Record<string, string[]>) => boolean;
  /** Free-text search predicate (default: stringify all row values). */
  searchMatch?: (row: T, query: string) => boolean;
  /** Options shown in the "New ▾" dropdown. Each opens a real form modal. */
  newOptions?: NewOptionSpec[];
  /** Optional export formats override. */
  exportFormats?: string[];
  exportName?: string;
  /** Extra content rendered above/below the table. */
  beforeTable?: ReactNode;
  afterTable?: ReactNode;
  /** Detail drawer content — table rows become clickable when provided. */
  renderDetail?: (row: T, close: () => void) => ReactNode;
  /** Row-level actions rendered in the last column. */
  rowActions?: (row: T, update: (next: T) => void, remove: () => void) => ReactNode;
  /** Optional right-side rail (e.g. activity feed, tips). */
  rightRail?: ReactNode;
}

export function EnterpriseModule<T extends object>({
  role, breadcrumb, title, subtitle, kpis, columns, initialRows,
  filters, filterMatch, searchMatch, newOptions, exportFormats, exportName,
  beforeTable, afterTable, renderDetail, rowActions, rightRail,
}: EnterpriseModuleProps<T>) {
  const [rows, setRows] = useState<T[]>(initialRows);
  const [q, setQ] = useState("");
  const [active, setActive] = useState<Record<string, string[]>>({});
  const [openNew, setOpenNew] = useState<NewOptionSpec | null>(null);
  const [detail, setDetail] = useState<T | null>(null);

  const filtered = useMemo(() => {
    const anyActive = Object.values(active).some((a) => a.length > 0);
    return rows.filter((r) => {
      if (q.trim()) {
        const hit = searchMatch
          ? searchMatch(r, q)
          : Object.values(r).some((v) => String(v ?? "").toLowerCase().includes(q.toLowerCase()));
        if (!hit) return false;
      }
      if (anyActive && filterMatch && !filterMatch(r, active)) return false;
      return true;
    });
  }, [rows, q, active, filterMatch, searchMatch]);

  const kpiRows = kpis ?? [];
  const rootBase = `/${role === "admin" ? "admin" : role}`;

  return (
    <PortalShell role={role}>
      <nav className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <a href={rootBase} className="hover:text-foreground">Dashboard</a>
        {breadcrumb.map((b, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <ChevronRight className="h-3 w-3" />
            <span className={i === breadcrumb.length - 1 ? "text-foreground" : ""}>{b}</span>
          </span>
        ))}
      </nav>
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          <ActionBar
            filters={filters}
            activeFilters={active}
            onFilterChange={setActive}
            exportName={exportName ?? title.toLowerCase().replace(/\s+/g, "-")}
            exportFormats={exportFormats}
            exportRows={() => filtered as unknown as Record<string, unknown>[]}
            newOptions={newOptions?.map((n) => ({ label: n.label, hint: n.hint }))}
            onNew={(label) => {
              const spec = newOptions?.find((n) => n.label === label);
              if (spec) setOpenNew(spec);
            }}
          />
        }
      />

      {kpiRows.length > 0 && (
        <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpiRows.map((k) => (
            <div key={k.label} className="rounded-xl border border-border bg-card p-4 shadow-card">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{k.label}</div>
              <div className="mt-2 text-2xl font-semibold tracking-tight">{k.value}</div>
              {k.tone && k.tone !== "default" && (
                <div className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold bg-${k.tone}/15 text-${k.tone}`}>
                  Live
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {beforeTable}

      <section className={`grid gap-6 ${rightRail ? "lg:grid-cols-3" : ""}`}>
        <div className={`${rightRail ? "lg:col-span-2" : ""} overflow-hidden rounded-xl border border-border bg-card shadow-card`}>
          <div className="flex flex-wrap items-center gap-3 border-b border-border px-5 py-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={`Search ${title.toLowerCase()}…`}
                className="w-full rounded-md border border-input bg-background py-1.5 pl-9 pr-3 text-sm outline-none ring-ring/40 focus:ring-2"
              />
            </div>
            <div className="text-xs text-muted-foreground">
              {filtered.length} of {rows.length}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  {columns.map((c) => (
                    <th key={c.key} className={`px-4 py-2.5 font-medium ${c.align === "right" ? "text-right" : "text-left"}`}>{c.label}</th>
                  ))}
                  {rowActions && <th className="px-4 py-2.5 text-right font-medium">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((r, i) => (
                  <tr
                    key={i}
                    className={`hover:bg-muted/40 ${renderDetail ? "cursor-pointer" : ""}`}
                    onClick={() => renderDetail && setDetail(r)}
                  >
                    {columns.map((c) => (
                      <td key={c.key} className={`px-4 py-2.5 ${c.align === "right" ? "text-right" : ""}`}>
                        {c.render ? c.render(r) : String(r[c.key] ?? "")}
                      </td>
                    ))}
                    {rowActions && (
                      <td className="px-4 py-2.5 text-right" onClick={(e) => e.stopPropagation()}>
                        {rowActions(
                          r,
                          (next) => setRows((s) => s.map((x) => (x === r ? next : x))),
                          () => setRows((s) => s.filter((x) => x !== r)),
                        )}
                      </td>
                    )}
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={columns.length + (rowActions ? 1 : 0)} className="px-4 py-10 text-center text-sm text-muted-foreground">
                      No records match the current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {rightRail && (
          <div className="rounded-xl border border-border bg-card shadow-card">
            {rightRail}
          </div>
        )}
      </section>

      {afterTable}

      {openNew && (
        <FormModal
          open={!!openNew}
          onClose={() => setOpenNew(null)}
          title={openNew.label}
          fields={openNew.fields}
          onSubmit={(values) => {
            const created = openNew.toRow(values) as T;
            setRows((s) => [created, ...s]);
            toast({ title: `${openNew.label} created`, desc: "Added to the top of the list.", tone: "success" });
          }}
        />
      )}

      {renderDetail && (
        <Drawer open={!!detail} onClose={() => setDetail(null)} title={detail ? String(detail[columns[0].key]) : ""}>
          {detail && renderDetail(detail, () => setDetail(null))}
        </Drawer>
      )}
    </PortalShell>
  );
}
