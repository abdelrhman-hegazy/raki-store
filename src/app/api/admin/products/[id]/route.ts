import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";
import { notesFrom, productData, productSchema } from "@/lib/productSchema";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await requireAdminApi())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const { id } = await params;
  const parsed = productSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "invalid_data", issues: parsed.error.flatten() }, { status: 400 });
  const d = parsed.data;

  await db.$transaction(async (tx) => {
    await tx.product.update({ where: { id }, data: productData(d) });
    await tx.note.deleteMany({ where: { productId: id } });
    await tx.note.createMany({ data: notesFrom(d.notes).map((n) => ({ ...n, productId: id })) });

    // Variants: update existing, create new, remove the ones dropped (or zero their stock if orders reference them).
    const existing = await tx.variant.findMany({ where: { productId: id }, select: { id: true } });
    const keep = new Set(d.variants.flatMap((v) => (v.id ? [v.id] : [])));
    for (const e of existing) {
      if (keep.has(e.id)) continue;
      const used = await tx.orderItem.count({ where: { variantId: e.id } });
      if (used) await tx.variant.update({ where: { id: e.id }, data: { stock: 0 } });
      else await tx.variant.delete({ where: { id: e.id } });
    }
    for (const { id: vid, ...data } of d.variants) {
      if (vid && existing.some((e) => e.id === vid)) await tx.variant.update({ where: { id: vid }, data });
      else await tx.variant.create({ data: { ...data, productId: id } });
    }
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  if (!(await requireAdminApi())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const { id } = await params;
  try {
    await db.product.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch {
    // Products that appear in past orders cannot be deleted; hide them instead.
    await db.product.update({ where: { id }, data: { active: false } });
    return NextResponse.json({ archived: true });
  }
}
