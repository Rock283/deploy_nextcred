import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Shield, Users, Truck, ArrowRight, Lock, Eye, EyeOff, Building2 } from "lucide-react";
import type { Role } from "@/lib/nav";
import { authenticateDemoLogin, portalPathByRole } from "@/lib/auth";
import { apiStartSso, type SsoProvider } from "@/lib/auth-api";

/** Shared, role-agnostic login shell. Each role page below mounts it with its own props. */
export function LoginShell({
  role,
  title,
  subtitle,
  accent,
  icon: Icon,
  helper,
  otherLinks,
}: {
  role: Role;
  title: string;
  subtitle: string;
  accent: string; // css color var name from theme
  icon: React.ComponentType<{ className?: string }>;
  helper: string;
  otherLinks: { label: string; href: string; icon: React.ComponentType<{ className?: string }> }[];
}) {
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [email, setEmail] = useState("you@company.com");
  const [password, setPassword] = useState("password123");
  const [mfaCode, setMfaCode] = useState("");
  const [mfaDestination, setMfaDestination] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [ssoPending, setSsoPending] = useState<SsoProvider | null>(null);
  const navigate = useNavigate();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const result = authenticateDemoLogin({
      role,
      email,
      password,
      remember,
      mfaCode: mfaDestination ? mfaCode : undefined,
    });

    if (result.status === "ok") {
      navigate({ to: portalPathByRole[role] ?? "/login" });
      return;
    }

    if (result.status === "mfa_required") {
      setMfaDestination(result.maskedDestination);
      setAuthError("Enter MFA code 123456 to continue in this demo environment.");
      return;
    }

    if (result.status === "locked") {
      setAuthError(`Account locked until ${new Date(result.lockedUntil).toLocaleTimeString()}.`);
      return;
    }

    setAuthError(`${result.message} ${result.remainingAttempts} attempts remaining.`);
  };
  const startSso = async (provider: SsoProvider) => {
    setAuthError(null);
    setSsoPending(provider);
    try {
      const { redirectUrl } = await apiStartSso(provider, role, portalPathByRole[role]);
      window.location.assign(redirectUrl);
    } catch {
      setAuthError(
        "SSO is ready for backend connection. Set VITE_AUTH_API_BASE_URL and enable the provider callback.",
      );
      setSsoPending(null);
    }
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <div className="grid min-h-screen lg:grid-cols-2">
        <div
          className="relative hidden overflow-hidden p-10 text-white lg:flex lg:flex-col"
          style={{
            background: `linear-gradient(135deg, var(--${accent}), color-mix(in oklch, var(--${accent}) 60%, #0f172a))`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-mesh opacity-40" />
          <a href="/" className="relative flex items-center gap-2 font-bold">
            <div className="grid h-9 w-9 place-items-center rounded-md bg-white/15 backdrop-blur">
              N
            </div>
            <span style={{ fontFamily: "Space Grotesk, sans-serif" }}>Nextcred Global</span>
          </a>
          <div className="relative mt-auto max-w-md">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs">
              <Icon className="h-3.5 w-3.5" /> {title}
            </div>
            <h2
              className="mt-4 text-balance text-3xl font-bold"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              {subtitle}
            </h2>
            <p className="mt-4 text-white/80">{helper}</p>
          </div>
        </div>

        <div className="flex flex-col p-6 md:p-10">
          <a href="/" className="flex items-center gap-2 font-bold lg:hidden">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-gradient-primary text-white">
              N
            </div>
            <span style={{ fontFamily: "Space Grotesk, sans-serif" }}>Nextcred Global</span>
          </a>
          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
            <div
              className="inline-flex items-center gap-2 self-start rounded-full px-3 py-1 text-xs font-semibold text-white"
              style={{ backgroundColor: `var(--${accent})` }}
            >
              <Icon className="h-3.5 w-3.5" /> {title}
            </div>
            <h1
              className="mt-4 text-2xl font-bold tracking-tight md:text-3xl"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Sign in to your workspace
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Use your organisation credentials to continue.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <Field label="Work email">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm outline-none ring-ring/40 focus:ring-2"
                />
              </Field>
              <Field
                label="Password"
                hint={
                  <a href="/login" className="text-primary hover:underline">
                    Forgot?
                  </a>
                }
              >
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md border border-input bg-card px-3 py-2.5 pr-10 text-sm outline-none ring-ring/40 focus:ring-2"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                    aria-label="Toggle password"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </Field>

              {mfaDestination && (
                <Field
                  label="MFA code"
                  hint={<span className="text-muted-foreground">Sent to {mfaDestination}</span>}
                >
                  <input
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={6}
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    className="w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm outline-none ring-ring/40 focus:ring-2"
                    placeholder="123456"
                  />
                </Field>
              )}

              {authError && (
                <div className="rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-warning">
                  {authError}
                </div>
              )}

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-input"
                />
                Remember this device
              </label>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold text-white shadow-elegant hover:opacity-95"
                style={{ backgroundColor: `var(--${accent})` }}
              >
                {mfaDestination ? "Verify MFA" : "Continue"}{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Lock className="h-3 w-3" /> Protected with 2FA, SSO & device intelligence.
              </div>
            </form>

            <div className="mt-5 grid gap-2 sm:grid-cols-3">
              {[
                ["entra", "Entra ID"],
                ["google", "Google"],
                ["okta", "Okta"],
              ].map(([provider, label]) => (
                <button
                  key={provider}
                  type="button"
                  onClick={() => startSso(provider as SsoProvider)}
                  disabled={ssoPending === provider}
                  className="rounded-md border border-input bg-card px-3 py-2 text-xs font-semibold hover:bg-muted disabled:opacity-60"
                >
                  {ssoPending === provider ? "Connecting" : label}
                </button>
              ))}
            </div>

            <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
              <div className="h-px flex-1 bg-border" />
              Not a {role}? Sign in as
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {otherLinks.map((o) => (
                <Link
                  key={o.href}
                  to={o.href}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-input bg-card px-3 py-2 text-xs font-semibold hover:bg-muted"
                >
                  <o.icon className="h-3.5 w-3.5" /> {o.label}
                </Link>
              ))}
            </div>

            <div className="mt-8 text-center text-sm text-muted-foreground">
              New to Nextcred Global?{" "}
              <a href="/contact" className="font-semibold text-primary hover:underline">
                Request access
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-muted-foreground">
        <span>{label}</span>
        {hint}
      </div>
      {children}
    </label>
  );
}

export const clientOtherLinks = [
  { label: "Admin", href: "/login/admin", icon: Shield },
  { label: "Verifier", href: "/login/verifier", icon: Users },
  { label: "Vendor", href: "/login/vendor", icon: Truck },
];

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Client sign in — Nextcred Global" },
      {
        name: "description",
        content:
          "Sign in to your Nextcred Global client workspace to create verification requests, review reports and manage candidates.",
      },
    ],
  }),
  component: LoginRouteComponent,
});

function LoginRouteComponent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  if (pathname === "/login") {
    return (
      <LoginShell
        role="client"
        title="Client portal"
        accent="role-client"
        icon={Building2}
        subtitle="Trigger, track and sign every background check from one workspace."
        helper="Nextcred Global gives HR and TA teams a single console for BGV requests, candidate progress and signed reports."
        otherLinks={clientOtherLinks}
      />
    );
  }

  return <Outlet />;
}
