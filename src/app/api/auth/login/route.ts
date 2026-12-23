import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, verifyPassword } from "@/lib/auth";

const schema = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1) });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "invalid_credentials" }, { status: 400 });
  const user = await db.user.findUnique({ where: { email: parsed.data.email } });
  const ok = user ? await verifyPassword(parsed.data.password, user.passwordHash) : false;
  if (!user || !ok) return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  await createSession({ id: user.id, name: user.name, email: user.email, role: user.role === "ADMIN" ? "ADMIN" : "CLIENT" });
  return NextResponse.json({ ok: true });
}
