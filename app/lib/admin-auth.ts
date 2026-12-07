import crypto from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  hmac,
  safeEqual,
  sha256,
  verifyToken,
} from "./session-token";

const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const DEFAULT_PASSWORD = "mounes2026";

/** True when the admin password still comes from the built-in demo value. */
export function usingDemoPassword() {
  return !process.env.ADMIN_PASSWORD && !process.env.ADMIN_PASSWORD_HASH;
}

export function verifyPassword(input: string): boolean {
  const hash = process.env.ADMIN_PASSWORD_HASH;

  if (hash) {
    const [algorithm, salt, expected] = hash.split("$");
    if (algorithm !== "scrypt" || !salt || !expected) return false;

    const actual = crypto.scryptSync(input, salt, 64).toString("hex");
    return safeEqual(Buffer.from(actual, "hex"), Buffer.from(expected, "hex"));
  }

  const expected = process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD;
  return safeEqual(sha256(input), sha256(expected));
}

async function isHttps() {
  const override = process.env.ADMIN_SECURE_COOKIE;
  if (override === "true") return true;
  if (override === "false") return false;

  const headerList = await headers();
  const proto = headerList.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0]?.trim() === "https";
  return false;
}

export async function createSession() {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = String(expiresAt);
  const token = `${payload}.${hmac(payload)}`;

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: await isHttps(),
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function isAdmin(): Promise<boolean> {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  return verifyToken(token);
}

/** Redirects unauthenticated visitors to the login screen. */
export async function requireAdmin() {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }
}

export async function clientKey(): Promise<string> {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "local"
  );
}

type Attempt = { count: number; resetAt: number };

const attempts = new Map<string, Attempt>();
const MAX_ATTEMPTS = 6;
const WINDOW_MS = 10 * 60 * 1000;

export function allowAttempt(key: string): boolean {
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < Date.now()) {
    attempts.delete(key);
    return true;
  }
  return entry.count < MAX_ATTEMPTS;
}

export function recordFailure(key: string) {
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }

  entry.count += 1;
}

export function clearFailures(key: string) {
  attempts.delete(key);
}
