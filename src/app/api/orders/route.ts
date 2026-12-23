import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^[0-9+]{10,15}$/),
  city: z.string().min(2),
  address: z.string().min(5),
  items: z.array(z.object({ variantId: z.string(), qty: z.number().int().min(1).max(10) })).min(1),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "invalid_data" }, { status: 400 });
  const { items, ...customer } = parsed.data;
  const session = await getSession(); // guests can still order; logged-in clients get it in "My orders"

  try {
    const order = await db.$transaction(async (tx) => {
      const variants = await tx.variant.findMany({ where: { id: { in: items.map((i) => i.variantId) }, product: { active: true } } });
      let total = 0;
      const lines = items.map((i) => {
        const v = variants.find((x) => x.id === i.variantId);
        if (!v || v.stock < i.qty) throw new Error("out_of_stock");
        total += v.price * i.qty; // price always comes from the DB, never the client
        return { variantId: v.id, qty: i.qty, unitPrice: v.price };
      });
      for (const l of lines) {
        await tx.variant.update({ where: { id: l.variantId }, data: { stock: { decrement: l.qty } } });
      }
      return tx.order.create({ data: { ...customer, userId: session?.id, total, items: { create: lines } } });
    });
    return NextResponse.json({ number: order.number });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "error";
    return NextResponse.json({ error: msg }, { status: msg === "out_of_stock" ? 409 : 500 });
  }
}
