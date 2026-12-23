import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "login_required" }, { status: 401 });
  const parsed = z.object({ productId: z.string() }).safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "invalid_data" }, { status: 400 });
  const { productId } = parsed.data;
  if (!(await db.product.findUnique({ where: { id: productId }, select: { id: true } }))) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const key = { userId_productId: { userId: session.id, productId } };
  if (await db.favorite.findUnique({ where: key })) {
    await db.favorite.delete({ where: key });
    return NextResponse.json({ favorite: false });
  }
  await db.favorite.create({ data: { userId: session.id, productId } });
  return NextResponse.json({ favorite: true });
}
