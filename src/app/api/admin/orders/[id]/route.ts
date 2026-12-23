import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";

const schema = z.object({ status: z.enum(["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"]) });

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await requireAdminApi())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const { id } = await params;
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "invalid_data" }, { status: 400 });

  try {
    await db.$transaction(async (tx) => {
      const order = await tx.order.findUnique({ where: { id }, include: { items: true } });
      if (!order) throw new Error("not_found");
      if (order.status === "CANCELLED" && parsed.data.status !== "CANCELLED") throw new Error("cancelled_is_final");
      if (parsed.data.status === "CANCELLED" && order.status !== "CANCELLED") {
        for (const it of order.items) await tx.variant.update({ where: { id: it.variantId }, data: { stock: { increment: it.qty } } }); // put stock back
      }
      await tx.order.update({ where: { id }, data: { status: parsed.data.status } });
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "error";
    return NextResponse.json({ error: msg }, { status: msg === "not_found" ? 404 : msg === "cancelled_is_final" ? 409 : 500 });
  }
}
