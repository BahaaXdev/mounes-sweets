import crypto from "node:crypto";

export const ADMIN_COOKIE = "mounes_admin";

const DEV_SECRET = "mounes-local-dev-session-secret-change-me";

function sessionSecret() {
  return process.env.SESSION_SECRET || DEV_SECRET;
}

export function hmac(payload: string) {
  return crypto
    .createHmac("sha256", sessionSecret())
    .update(payload)
    .digest("base64url");
}

export function sha256(value: string) {
  return crypto.createHash("sha256").update(value).digest();
}

export function safeEqual(a: Buffer, b: Buffer) {
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/**
 * Verifies the signed admin session token.
 * Safe to call from Proxy (no request-scoped APIs).
 */
export function verifyToken(token: string | undefined): boolean {
  if (!token) return false;

  const separator = token.lastIndexOf(".");
  if (separator <= 0) return false;

  const payload = token.slice(0, separator);
  const signature = token.slice(separator + 1);

  if (!safeEqual(Buffer.from(signature), Buffer.from(hmac(payload)))) {
    return false;
  }

  const expiresAt = Number(payload);
  return Number.isFinite(expiresAt) && expiresAt > Date.now();
}
