import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { questions, buildProfile } from "@/lib/quiz";
import { rank, Profile } from "@/lib/recommend";

const schema = z.object({ answers: z.record(z.string(), z.number().int().min(0).max(5)) });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success || Object.keys(parsed.data.answers).length < questions.length)
    return NextResponse.json({ error: "answer_all_questions" }, { status: 400 });

  const profile = buildProfile(parsed.data.answers);
  const [products, references] = await Promise.all([
    db.product.findMany({ where: { active: true }, include: { variants: true } }),
    db.referencePerfume.findMany(),
  ]);

  const ours = rank(profile, products.filter((p) => p.profile).map((p) => ({ ...p, profile: p.profile as Partial<Profile> })), 5)
    .map(({ item, match }) => ({ slug: item.slug, nameAr: item.nameAr, nameEn: item.nameEn, from: Math.min(...item.variants.map((v) => v.price)), match }));
  const others = rank(profile, references.map((r) => ({ ...r, profile: r.profile as Partial<Profile> })), 4)
    .map(({ item, match }) => ({ name: item.name, brand: item.brand, notesAr: item.notesAr, notesEn: item.notesEn, match }));

  await db.quizResult.create({ data: { answers: parsed.data.answers, profile } }).catch(() => {}); // analytics must never break the quiz
  return NextResponse.json({ profile, ours, others });
}
