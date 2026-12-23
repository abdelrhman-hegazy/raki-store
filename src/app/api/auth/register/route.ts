import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, hashPassword } from "@/lib/auth";

const schema = z.object({ name: z.string().trim().min(2).max(80), email: z.string().trim().toLowerCase().email(), password: z.string().min(8).max(100) });

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const weak = typeof body?.password === "string" && body.password.length < 8;
    return NextResponse.json({ error: weak ? "weak_password" : "invalid_data" }, { status: 400 });
  }
  const { name, email, password } = parsed.data;
  if (await db.user.findUnique({ where: { email }, select: { id: true } })) return NextResponse.json({ error: "email_taken" }, { status: 409 });
  // Self-registration always creates a CLIENT. Admins are created by the seed script or by changing the role in the database.
  const user = await db.user.create({ data: { name, email, passwordHash: await hashPassword(password), role: "CLIENT" } });
  await createSession({ id: user.id, name: user.name, email: user.email, role: "CLIENT" });
  return NextResponse.json({ ok: true });
}
