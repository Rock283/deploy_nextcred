import type { Role } from "@/lib/nav";
import type { AuthSession, LoginAuditEvent, Permission } from "@/lib/auth";

const API_BASE = import.meta.env.VITE_AUTH_API_BASE_URL ?? "";

export type SsoProvider = "entra" | "google" | "okta";

export type AuthApiLoginPayload = {
  role: Role;
  email: string;
  password: string;
  mfaCode?: string;
  remember: boolean;
  csrfToken?: string;
};

export type AuthApiLoginResponse =
  | { status: "ok"; session: AuthSession }
  | { status: "mfa_required"; challengeId: string; maskedDestination: string }
  | { status: "locked"; lockedUntil: string }
  | { status: "invalid"; message: string; remainingAttempts: number };

export type AuthApiSession = {
  id: string;
  deviceId: string;
  userAgent: string;
  ipAddress: string;
  createdAt: string;
  lastSeenAt: string;
  current: boolean;
};

export type TenantScopedRequest = {
  tenantId: string;
  permission: Permission;
};

export async function apiLogin(payload: AuthApiLoginPayload) {
  return authRequest<AuthApiLoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
    csrfToken: payload.csrfToken,
  });
}

export async function apiRefresh(csrfToken: string) {
  return authRequest<AuthSession>("/auth/refresh", {
    method: "POST",
    csrfToken,
  });
}

export async function apiLogout(csrfToken: string) {
  return authRequest<void>("/auth/logout", {
    method: "POST",
    csrfToken,
  });
}

export async function apiStartSso(provider: SsoProvider, role: Role, returnTo: string) {
  const params = new URLSearchParams({ provider, role, returnTo });
  return authRequest<{ redirectUrl: string }>(`/auth/sso/start?${params.toString()}`);
}

export async function apiListSessions(csrfToken: string) {
  return authRequest<AuthApiSession[]>("/auth/sessions", { csrfToken });
}

export async function apiRevokeSession(sessionId: string, csrfToken: string) {
  return authRequest<void>(`/auth/sessions/${encodeURIComponent(sessionId)}`, {
    method: "DELETE",
    csrfToken,
  });
}

export async function apiListLoginAudit(csrfToken: string) {
  return authRequest<LoginAuditEvent[]>("/auth/audit", { csrfToken });
}

export async function apiAssertTenantAccess(request: TenantScopedRequest, csrfToken: string) {
  return authRequest<{ allowed: boolean }>(
    `/auth/tenants/${encodeURIComponent(request.tenantId)}`,
    {
      method: "POST",
      body: JSON.stringify({ permission: request.permission }),
      csrfToken,
    },
  );
}

async function authRequest<T>(
  path: string,
  init: RequestInit & { csrfToken?: string } = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("accept", "application/json");
  if (init.body) headers.set("content-type", "application/json");
  if (init.csrfToken) headers.set("x-csrf-token", init.csrfToken);

  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    credentials: "include",
    headers,
  });

  if (!response.ok) {
    throw new Error(`Auth API request failed (${response.status})`);
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
