import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const gender = searchParams.get("gender");
  const family = searchParams.get("family");
  const q = searchParams.get("q");
  const products = await db.product.findMany({
    where: {
      active: true,
      ...(gender && { gender }),
      ...(family && { family }),
      ...(q && { OR: [{ nameAr: { contains: q, mode: "insensitive" } }, { nameEn: { contains: q, mode: "insensitive" } }] }),
    },
    include: { variants: true, notes: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(products);
}
