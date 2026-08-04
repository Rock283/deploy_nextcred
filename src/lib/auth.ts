import type { Role } from "@/lib/nav";

const SESSION_KEY = "nextcred.session";
const AUDIT_KEY = "nextcred.audit";
const FAILURE_KEY = "nextcred.loginFailures";
const COOKIE_NAME = "nextcred_role";

const ACCESS_TOKEN_TTL_MS = 15 * 60 * 1000;
const SESSION_TIMEOUT_MS = 30 * 60 * 1000;
const REFRESH_TTL_MS = 8 * 60 * 60 * 1000;
const REMEMBERED_REFRESH_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;

export type Permission =
  | "admin:*"
  | "candidate:view"
  | "candidate:update"
  | "client:view"
  | "client:create"
  | "client:update"
  | "case:view"
  | "case:create"
  | "case:assign"
  | "case:verify"
  | "document:upload"
  | "report:view"
  | "report:download"
  | "vendor:view"
  | "vendor:update"
  | "billing:view"
  | "api:manage"
  | "audit:view";

export type AuthSession = {
  role: Role;
  email: string;
  tenantId: string;
  permissions: Permission[];
  sessionId: string;
  deviceId: string;
  accessToken: string;
  csrfToken: string;
  issuedAt: string;
  lastSeenAt: string;
  expiresAt: string;
  refreshExpiresAt: string;
  userAgent: string;
  ipAddress: string;
  mfaVerified: boolean;
};

export type LoginAuditEvent = {
  id: string;
  type:
    | "login_success"
    | "login_failure"
    | "login_locked"
    | "mfa_challenge"
    | "mfa_success"
    | "logout"
    | "session_expired";
  email: string;
  role?: Role;
  tenantId?: string;
  timestamp: string;
  deviceId?: string;
  userAgent?: string;
  ipAddress?: string;
  detail?: string;
};

type FailedAttemptState = {
  attempts: string[];
  lockedUntil?: string;
};

export type LoginResult =
  | { status: "ok"; session: AuthSession }
  | { status: "mfa_required"; challengeId: string; maskedDestination: string }
  | { status: "locked"; lockedUntil: string }
  | { status: "invalid"; message: string; remainingAttempts: number };

export const loginPathByRole: Record<Role, string> = {
  admin: "/login/admin",
  client: "/login",
  candidate: "/login",
  employee: "/login/verifier",
  vendor: "/login/vendor",
};

export const portalPathByRole: Record<Role, string> = {
  admin: "/admin",
  client: "/client",
  candidate: "/candidate",
  employee: "/employee",
  vendor: "/vendor",
};

export const permissionsByRole: Record<Role, Permission[]> = {
  admin: ["admin:*"],
  client: [
    "candidate:view",
    "client:view",
    "client:create",
    "case:view",
    "case:create",
    "report:view",
    "report:download",
    "billing:view",
    "api:manage",
  ],
  candidate: ["candidate:view", "candidate:update", "document:upload", "report:view"],
  employee: [
    "candidate:view",
    "candidate:update",
    "case:view",
    "case:assign",
    "case:verify",
    "report:view",
    "report:download",
    "vendor:view",
    "audit:view",
  ],
  vendor: ["case:view", "document:upload", "vendor:view", "vendor:update"],
};

const tenantByRole: Record<Role, string> = {
  admin: "global",
  client: "tenant-acme",
  candidate: "tenant-candidate-self-service",
  employee: "tenant-operations",
  vendor: "tenant-trackwell",
};

export function authenticateDemoLogin({
  role,
  email,
  password,
  remember,
  mfaCode,
}: {
  role: Role;
  email: string;
  password: string;
  remember: boolean;
  mfaCode?: string;
}): LoginResult {
  const normalizedEmail = email.trim().toLowerCase();
  const lockout = getLockoutState(normalizedEmail);
  if (lockout.locked) {
    audit({ type: "login_locked", email: normalizedEmail, role, detail: "Account is locked" });
    return { status: "locked", lockedUntil: lockout.lockedUntil };
  }

  if (!isAcceptableDemoPassword(password)) {
    const failed = recordLoginFailure(normalizedEmail);
    audit({ type: "login_failure", email: normalizedEmail, role, detail: "Invalid credentials" });
    if (failed.locked) return { status: "locked", lockedUntil: failed.lockedUntil };
    return {
      status: "invalid",
      message: "Invalid email or password.",
      remainingAttempts: failed.remainingAttempts,
    };
  }

  if (requiresMfa(role) && mfaCode !== "123456") {
    audit({ type: "mfa_challenge", email: normalizedEmail, role, detail: "MFA challenge issued" });
    return {
      status: "mfa_required",
      challengeId: randomId("mfa"),
      maskedDestination: maskEmail(normalizedEmail),
    };
  }

  clearLoginFailures(normalizedEmail);
  const session = createDemoSession(
    role,
    normalizedEmail,
    remember,
    !requiresMfa(role) || mfaCode === "123456",
  );
  audit({
    type: requiresMfa(role) ? "mfa_success" : "login_success",
    email: normalizedEmail,
    role,
    tenantId: session.tenantId,
    deviceId: session.deviceId,
    userAgent: session.userAgent,
    ipAddress: session.ipAddress,
    detail: requiresMfa(role) ? "MFA verified" : "Login successful",
  });
  return { status: "ok", session };
}

export function createDemoSession(
  role: Role,
  email: string,
  remember: boolean,
  mfaVerified = false,
) {
  const now = Date.now();
  const sessionId = randomId("ses");
  const session: AuthSession = {
    role,
    email,
    tenantId: tenantByRole[role],
    permissions: permissionsByRole[role],
    sessionId,
    deviceId: getOrCreateDeviceId(),
    accessToken: issueDemoAccessToken(role, email, sessionId, tenantByRole[role], now),
    csrfToken: randomId("csrf"),
    issuedAt: new Date(now).toISOString(),
    lastSeenAt: new Date(now).toISOString(),
    expiresAt: new Date(now + SESSION_TIMEOUT_MS).toISOString(),
    refreshExpiresAt: new Date(
      now + (remember ? REMEMBERED_REFRESH_TTL_MS : REFRESH_TTL_MS),
    ).toISOString(),
    userAgent: typeof navigator === "undefined" ? "server" : navigator.userAgent,
    ipAddress: "client-redacted",
    mfaVerified,
  };

  if (typeof window === "undefined") return session;

  persistSession(session, remember);
  return session;
}

export function getDemoSession(): AuthSession | null {
  if (typeof window === "undefined") return null;

  const raw =
    window.sessionStorage.getItem(SESSION_KEY) ?? window.localStorage.getItem(SESSION_KEY);

  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as AuthSession;
    if (!isValidSessionShape(parsed)) return null;

    if (Date.now() > Date.parse(parsed.refreshExpiresAt)) {
      audit({
        type: "session_expired",
        email: parsed.email,
        role: parsed.role,
        tenantId: parsed.tenantId,
        deviceId: parsed.deviceId,
        detail: "Refresh window expired",
      });
      clearDemoSession(false);
      return null;
    }

    if (Date.now() > Date.parse(parsed.expiresAt)) {
      const refreshed = rotateDemoRefreshToken(parsed);
      persistSession(refreshed, Boolean(window.localStorage.getItem(SESSION_KEY)));
      return refreshed;
    }

    return parsed;
  } catch {
    clearDemoSession(false);
    return null;
  }
}

export function clearDemoSession(emitAudit = true) {
  if (typeof window === "undefined") return;
  const session = getStoredSession();
  window.sessionStorage.removeItem(SESSION_KEY);
  window.localStorage.removeItem(SESSION_KEY);
  document.cookie = `${COOKIE_NAME}=; path=/; SameSite=Lax; max-age=0`;
  if (emitAudit && session) {
    audit({
      type: "logout",
      email: session.email,
      role: session.role,
      tenantId: session.tenantId,
      deviceId: session.deviceId,
      detail: "User signed out",
    });
  }
  window.dispatchEvent(new CustomEvent("nextcred-auth-change"));
}

export function canAccessRole(session: AuthSession | null, requiredRole: Role) {
  return Boolean(session && session.role === requiredRole && isSessionActive(session));
}

export function hasPermission(session: AuthSession | null, permission: Permission) {
  return Boolean(
    session &&
    isSessionActive(session) &&
    (session.permissions.includes("admin:*") || session.permissions.includes(permission)),
  );
}

export function canAccessTenant(session: AuthSession | null, tenantId: string) {
  return Boolean(
    session &&
    isSessionActive(session) &&
    (session.tenantId === "global" || session.tenantId === tenantId),
  );
}

export function requiresMfa(role: Role) {
  return role === "admin" || role === "employee";
}

export function getLoginAuditEvents() {
  if (typeof window === "undefined") return [] as LoginAuditEvent[];
  try {
    return JSON.parse(window.localStorage.getItem(AUDIT_KEY) ?? "[]") as LoginAuditEvent[];
  } catch {
    return [];
  }
}

export function getLockoutState(email: string) {
  const state = getFailureState(email);
  const lockedUntil = state.lockedUntil ? Date.parse(state.lockedUntil) : 0;
  if (lockedUntil > Date.now()) return { locked: true as const, lockedUntil: state.lockedUntil! };
  if (state.lockedUntil) clearLoginFailures(email);
  return { locked: false as const };
}

function rotateDemoRefreshToken(session: AuthSession): AuthSession {
  const now = Date.now();
  const sessionId = randomId("ses");
  const rotated: AuthSession = {
    ...session,
    sessionId,
    accessToken: issueDemoAccessToken(
      session.role,
      session.email,
      sessionId,
      session.tenantId,
      now,
    ),
    csrfToken: randomId("csrf"),
    lastSeenAt: new Date(now).toISOString(),
    expiresAt: new Date(now + SESSION_TIMEOUT_MS).toISOString(),
  };
  return rotated;
}

function persistSession(session: AuthSession, remember: boolean) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  if (remember) window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else window.localStorage.removeItem(SESSION_KEY);

  document.cookie = `${COOKIE_NAME}=${session.role}; path=/; SameSite=Lax; max-age=${remember ? 60 * 60 * 24 * 30 : 60 * 60 * 8}`;
  window.dispatchEvent(new CustomEvent("nextcred-auth-change"));
}

function issueDemoAccessToken(
  role: Role,
  email: string,
  sessionId: string,
  tenantId: string,
  issuedAt: number,
) {
  const header = base64Url({ alg: "RS256", typ: "JWT", kid: "demo-key-placeholder" });
  const payload = base64Url({
    sub: email,
    role,
    tenant_id: tenantId,
    sid: sessionId,
    permissions: permissionsByRole[role],
    iat: Math.floor(issuedAt / 1000),
    exp: Math.floor((issuedAt + ACCESS_TOKEN_TTL_MS) / 1000),
    iss: "nextcred-demo-auth",
    aud: "nextcred-web",
  });
  return `${header}.${payload}.server_signature_required`;
}

function isSessionActive(session: AuthSession) {
  return Date.now() <= Date.parse(session.refreshExpiresAt);
}

function isAcceptableDemoPassword(password: string) {
  return password.trim().length >= 8;
}

function recordLoginFailure(email: string) {
  const state = getFailureState(email);
  const now = Date.now();
  const attempts = state.attempts
    .map((d) => Date.parse(d))
    .filter((d) => now - d < LOCKOUT_WINDOW_MS)
    .concat(now);
  const next: FailedAttemptState = {
    attempts: attempts.map((d) => new Date(d).toISOString()),
  };
  if (attempts.length >= MAX_FAILED_ATTEMPTS) {
    next.lockedUntil = new Date(now + LOCKOUT_DURATION_MS).toISOString();
  }
  setFailureState(email, next);
  return {
    locked: Boolean(next.lockedUntil),
    lockedUntil: next.lockedUntil ?? "",
    remainingAttempts: Math.max(MAX_FAILED_ATTEMPTS - attempts.length, 0),
  };
}

function getFailureState(email: string): FailedAttemptState {
  if (typeof window === "undefined") return { attempts: [] };
  try {
    const all = JSON.parse(window.localStorage.getItem(FAILURE_KEY) ?? "{}") as Record<
      string,
      FailedAttemptState
    >;
    return all[email.toLowerCase()] ?? { attempts: [] };
  } catch {
    return { attempts: [] };
  }
}

function setFailureState(email: string, state: FailedAttemptState) {
  if (typeof window === "undefined") return;
  const all = JSON.parse(window.localStorage.getItem(FAILURE_KEY) ?? "{}") as Record<
    string,
    FailedAttemptState
  >;
  all[email.toLowerCase()] = state;
  window.localStorage.setItem(FAILURE_KEY, JSON.stringify(all));
}

function clearLoginFailures(email: string) {
  if (typeof window === "undefined") return;
  const all = JSON.parse(window.localStorage.getItem(FAILURE_KEY) ?? "{}") as Record<
    string,
    FailedAttemptState
  >;
  delete all[email.toLowerCase()];
  window.localStorage.setItem(FAILURE_KEY, JSON.stringify(all));
}

function audit(
  event: Omit<LoginAuditEvent, "id" | "timestamp" | "userAgent" | "ipAddress"> & {
    userAgent?: string;
    ipAddress?: string;
  },
) {
  if (typeof window === "undefined") return;
  const events = getLoginAuditEvents();
  const next: LoginAuditEvent = {
    id: randomId("audit"),
    timestamp: new Date().toISOString(),
    userAgent: event.userAgent ?? navigator.userAgent,
    ipAddress: event.ipAddress ?? "client-redacted",
    ...event,
  };
  window.localStorage.setItem(AUDIT_KEY, JSON.stringify([next, ...events].slice(0, 100)));
}

function getStoredSession() {
  if (typeof window === "undefined") return null;
  const raw =
    window.sessionStorage.getItem(SESSION_KEY) ?? window.localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

function getOrCreateDeviceId() {
  if (typeof window === "undefined") return "server-device";
  const key = "nextcred.deviceId";
  const existing = window.localStorage.getItem(key);
  if (existing) return existing;
  const created = randomId("dev");
  window.localStorage.setItem(key, created);
  return created;
}

function isValidSessionShape(value: Partial<AuthSession>): value is AuthSession {
  return (
    isRole(value.role) &&
    typeof value.email === "string" &&
    typeof value.tenantId === "string" &&
    Array.isArray(value.permissions) &&
    typeof value.sessionId === "string" &&
    typeof value.expiresAt === "string" &&
    typeof value.refreshExpiresAt === "string"
  );
}

function isRole(value: unknown): value is Role {
  return (
    value === "admin" ||
    value === "client" ||
    value === "candidate" ||
    value === "employee" ||
    value === "vendor"
  );
}

function base64Url(value: unknown) {
  const text = JSON.stringify(value);
  if (typeof btoa === "function") {
    return btoa(text).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  return text;
}

function randomId(prefix: string) {
  const cryptoApi = typeof crypto !== "undefined" ? crypto : undefined;
  if (cryptoApi?.randomUUID) return `${prefix}_${cryptoApi.randomUUID()}`;
  return `${prefix}_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`;
}

function maskEmail(email: string) {
  const [name, domain] = email.split("@");
  if (!domain) return "your registered device";
  return `${name.slice(0, 2)}***@${domain}`;
}
