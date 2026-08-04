export const AUTH_SERVER_CONTRACT = {
  cookies: {
    access:
      "Set short-lived access token as HttpOnly; Secure; SameSite=Lax/Strict; Path=/; Max-Age=900.",
    refresh:
      "Set opaque refresh token as HttpOnly; Secure; SameSite=Lax/Strict; Path=/auth/refresh; rotate on every refresh and revoke the previous token family on reuse.",
    csrf: "Issue non-HttpOnly CSRF token paired to the server session and require x-csrf-token on cookie-authenticated mutations.",
  },
  passwordStorage:
    "Store passwords only as Argon2id hashes with per-user salts. bcrypt is acceptable only where Argon2id is unavailable.",
  jwt: "Sign JWT access tokens server-side with RS256/EdDSA. Include sub, sid, tenant_id, role, permissions, iat, exp, iss, aud, and kid.",
  rbac: "Authorize every API request with both role and fine-grained permission checks; never trust client-side visibility.",
  tenancy:
    "Scope all database reads/writes by tenant_id. Super admin/global sessions may cross tenants only through audited admin APIs.",
  mfa: "Require TOTP/WebAuthn or IdP MFA for admin and verifier/employee roles before issuing privileged sessions.",
  sso: "Support OIDC authorization-code + PKCE for Microsoft Entra ID, Google Workspace, and Okta. Map IdP groups to Nextcred roles and tenant IDs.",
  lockout:
    "Rate-limit login by account, IP, and device fingerprint; lock or step-up after repeated failures.",
  audit:
    "Persist login success/failure, MFA, SSO, refresh rotation, logout, session revoke, IP, user agent, and device ID events append-only.",
  sessions:
    "Store device sessions server-side with hashed refresh token, session ID, tenant ID, role, permissions, IP, user agent, created_at, last_seen_at, and revoked_at.",
} as const;

export const AUTH_API_ENDPOINTS = [
  "POST /auth/login",
  "POST /auth/mfa/verify",
  "POST /auth/refresh",
  "POST /auth/logout",
  "GET /auth/sso/:provider/start",
  "GET /auth/sso/:provider/callback",
  "GET /auth/sessions",
  "DELETE /auth/sessions/:id",
  "GET /auth/audit",
  "POST /auth/tenants/:tenantId",
] as const;
