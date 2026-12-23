import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { db } from "./db";

const COOKIE = "raki_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days
export type Role = "ADMIN" | "CLIENT";
export type Session = { id: string; name: string; email: string; role: Role };

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s && process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(s ?? "dev-only-secret-change-me");
}

export const hashPassword = (p: string) => bcrypt.hash(p, 10);
export const verifyPassword = (p: string, hash: string) => bcrypt.compare(p, hash);

export async function createSession(user: Session) {
  const token = await new SignJWT({ ...user }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(`${MAX_AGE}s`).sign(secret());
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: MAX_AGE });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { id: String(payload.id), name: String(payload.name), email: String(payload.email), role: payload.role === "ADMIN" ? "ADMIN" : "CLIENT" };
  } catch {
    return null;
  }
}

/** Only allow same-site relative redirects. */
export const safeNext = (n?: string | null) => (n && n.startsWith("/") && !n.startsWith("//") ? n : null);

export async function requireUser(locale: string, next: string) {
  const s = await getSession();
  if (!s) redirect(`/${locale}/auth?next=${encodeURIComponent(next)}`);
  return s;
}

/** The role is re-read from the database, so demoting an admin takes effect immediately. */
export async function requireAdmin(locale: string) {
  const s = await requireUser(locale, `/${locale}/admin`);
  const u = await db.user.findUnique({ where: { id: s.id }, select: { role: true } });
  if (u?.role !== "ADMIN") redirect(`/${locale}`);
  return s;
}

export async function requireAdminApi() {
  const s = await getSession();
  if (!s) return null;
  const u = await db.user.findUnique({ where: { id: s.id }, select: { role: true } });
  return u?.role === "ADMIN" ? s : null;
}
