import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";
import { slugify } from "@/lib/product";
import { defaultProfile, notesFrom, productData, productSchema } from "@/lib/productSchema";

export async function POST(req: Request) {
  if (!(await requireAdminApi())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const parsed = productSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "invalid_data", issues: parsed.error.flatten() }, { status: 400 });
  const d = parsed.data;

  const base = slugify(d.nameEn);
  let slug = base, n = 1;
  while (await db.product.findUnique({ where: { slug }, select: { id: true } })) slug = `${base}-${++n}`;

  const p = await db.product.create({
    data: {
      ...productData(d), slug, profile: defaultProfile(d.family),
      notes: { create: notesFrom(d.notes) },
      variants: { create: d.variants.map(({ id: _id, ...v }) => v) },
    },
  });
  return NextResponse.json({ id: p.id });
}
