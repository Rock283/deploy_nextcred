import { useRouterState } from "@tanstack/react-router";
import { Bell, LogOut, Search, Moon, Sun, User, Settings as Cog, CheckCheck } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { nav, roleMeta, type Role } from "@/lib/nav";
import {
  canAccessRole,
  clearDemoSession,
  getDemoSession,
  loginPathByRole,
  portalPathByRole,
  type AuthSession,
} from "@/lib/auth";
import { cn } from "@/lib/utils";
import { Popover } from "@/components/admin/ui";

/** Module-level shared theme so state survives route unmount/remount without a class flash. */
let sharedDark: boolean | null = null;
const themeListeners: ((v: boolean) => void)[] = [];
function initTheme(): boolean {
  if (sharedDark !== null) return sharedDark;
  if (typeof window === "undefined") return false;
  const stored = localStorage.getItem("theme");
  const dark = stored
    ? stored === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  sharedDark = dark;
  document.documentElement.classList.toggle("dark", dark);
  return dark;
}
function useTheme() {
  const [dark, setDark] = useState<boolean>(() => initTheme());
  useEffect(() => {
    const l = (v: boolean) => setDark(v);
    themeListeners.push(l);
    return () => {
      const i = themeListeners.indexOf(l);
      if (i >= 0) themeListeners.splice(i, 1);
    };
  }, []);
  const toggle = () => {
    const next = !sharedDark;
    sharedDark = next;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    themeListeners.forEach((l) => l(next));
  };
  return { dark, toggle };
}

function useAuthSession() {
  const [session, setSession] = useState<AuthSession | null>(() => getDemoSession());

  useEffect(() => {
    const sync = () => setSession(getDemoSession());
    window.addEventListener("storage", sync);
    window.addEventListener("nextcred-auth-change", sync);
    sync();
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("nextcred-auth-change", sync);
    };
  }, []);

  return session;
}
const sampleNotifications = [
  {
    id: 1,
    title: "New report signed",
    desc: "BGV-24013 · Anaya Sharma",
    time: "2m ago",
    tone: "success",
  },
  {
    id: 2,
    title: "Vendor delayed",
    desc: "TrackWell India · Mumbai visit",
    time: "18m ago",
    tone: "warning",
  },
  {
    id: 3,
    title: "Discrepancy flagged",
    desc: "BGV-24007 · Employment mismatch",
    time: "1h ago",
    tone: "destructive",
  },
  {
    id: 4,
    title: "New client onboarded",
    desc: "Northwind Hospitals · Trial",
    time: "3h ago",
    tone: "info",
  },
];

export function PortalShell({ role, children }: { role: Role; children: ReactNode }) {
  const meta = roleMeta[role];
  const groups = nav[role];
  const { pathname } = useRouterState({ select: (s) => s.location });
  const { dark, toggle } = useTheme();
  const session = useAuthSession();
  const signOutHref = loginPathByRole[role];
  const handleSignOut = () => clearDemoSession();

  if (!canAccessRole(session, role)) {
    return <PortalAccessGate role={role} session={session} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-5">
          <div
            className={cn("grid h-9 w-9 place-items-center rounded-lg font-bold text-white")}
            style={{ backgroundColor: `var(--${meta.color})` }}
          >
            N
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">Nextcred Global</div>
            <div className="truncate text-[11px] text-sidebar-foreground/60">{meta.title}</div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {groups.map((g) => (
            <div key={g.label}>
              <div className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/50">
                {g.label}
              </div>
              <ul className="space-y-0.5">
                {g.items.map((it) => {
                  const active = pathname === it.to;
                  const Icon = it.icon;
                  return (
                    <li key={it.to}>
                      <a
                        href={it.to}
                        className={cn(
                          "group flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                          active
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0 opacity-80" />
                        <span className="truncate">{it.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <a
            href={signOutHref}
            onClick={handleSignOut}
            className="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </a>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur md:px-6">
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder={`Search in ${meta.title}...`}
              className="w-full rounded-md border border-input bg-card py-2 pl-9 pr-3 text-sm outline-none ring-ring/40 focus:ring-2"
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={toggle}
              className="grid h-9 w-9 place-items-center rounded-md border border-border bg-card hover:bg-muted"
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Popover
              trigger={
                <button
                  className="relative grid h-9 w-9 place-items-center rounded-md border border-border bg-card hover:bg-muted"
                  aria-label="Notifications"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
                </button>
              }
              width="w-80"
            >
              {(close) => (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="text-sm font-semibold">Notifications</div>
                    <button
                      onClick={close}
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                    >
                      <CheckCheck className="h-3 w-3" /> Mark all read
                    </button>
                  </div>
                  <div className="divide-y divide-border">
                    {sampleNotifications.map((n) => (
                      <div key={n.id} className="flex items-start gap-2 py-2.5">
                        <span
                          className="mt-1 h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: `var(--${n.tone})` }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-medium">{n.title}</div>
                          <div className="text-xs text-muted-foreground">{n.desc}</div>
                        </div>
                        <div className="text-[10px] text-muted-foreground">{n.time}</div>
                      </div>
                    ))}
                  </div>
                  <a
                    href="#"
                    className="mt-2 block rounded-md bg-primary/10 py-1.5 text-center text-xs font-semibold text-primary"
                  >
                    See all activity
                  </a>
                </div>
              )}
            </Popover>

            <Popover
              trigger={
                <button
                  className="grid h-9 w-9 place-items-center rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: `var(--${meta.color})` }}
                  aria-label="Profile"
                >
                  {meta.title.slice(0, 2).toUpperCase()}
                </button>
              }
              width="w-64"
            >
              {(close) => (
                <div>
                  <div className="flex items-center gap-3 border-b border-border px-1 pb-3">
                    <div
                      className="grid h-10 w-10 place-items-center rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: `var(--${meta.color})` }}
                    >
                      {meta.title.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{meta.title}</div>
                      <div className="truncate text-xs text-muted-foreground">{session!.email}</div>
                    </div>
                  </div>
                  <div className="mt-2 space-y-0.5">
                    <a
                      href="#"
                      onClick={close}
                      className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
                    >
                      <User className="h-4 w-4" /> My profile
                    </a>
                    <a
                      href="#"
                      onClick={close}
                      className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
                    >
                      <Cog className="h-4 w-4" /> Preferences
                    </a>
                    <a
                      href={signOutHref}
                      onClick={() => {
                        handleSignOut();
                        close();
                      }}
                      className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-destructive hover:bg-destructive/10"
                    >
                      <LogOut className="h-4 w-4" /> Sign out
                    </a>
                  </div>
                </div>
              )}
            </Popover>
          </div>
        </header>
        <main className="px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}

function PortalAccessGate({ role, session }: { role: Role; session: AuthSession | null }) {
  const meta = roleMeta[role];
  const requestedLoginPath = loginPathByRole[role];
  const activePortalPath = session ? portalPathByRole[session.role] : null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 text-center shadow-card">
        <div
          className="mx-auto grid h-12 w-12 place-items-center rounded-lg font-bold text-white"
          style={{ backgroundColor: `var(--${meta.color})` }}
        >
          N
        </div>
        <h1 className="mt-4 text-xl font-semibold">Sign in required</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {session
            ? `Your current session is for ${roleMeta[session.role].title}. Switch accounts to open ${meta.title}.`
            : `Sign in to access ${meta.title}.`}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <a
            href={requestedLoginPath}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Sign in
          </a>
          {activePortalPath && (
            <a
              href={activePortalPath}
              className="rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Return to workspace
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta,
  tone = "default",
  icon: Icon,
}: {
  label: string;
  value: string;
  delta?: string;
  tone?: "default" | "success" | "warning" | "info" | "destructive";
  icon?: React.ComponentType<{ className?: string }>;
}) {
  const toneMap = {
    default: "bg-muted text-foreground",
    success: "bg-success/15 text-success",
    warning: "bg-warning/15 text-warning",
    info: "bg-info/15 text-info",
    destructive: "bg-destructive/15 text-destructive",
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        {Icon && (
          <div className={cn("grid h-8 w-8 place-items-center rounded-md", toneMap[tone])}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <div className="mt-3 text-2xl font-semibold tracking-tight">{value}</div>
      {delta && <div className="mt-1 text-xs text-muted-foreground">{delta}</div>}
    </div>
  );
}
