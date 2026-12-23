// Framework-free helpers (safe to import from client and server code).
export type PV = { price: number; oldPrice: number | null; stock: number };

export function priceInfo(variants: PV[]) {
  const v = [...variants].sort((a, b) => a.price - b.price)[0];
  const old = v?.oldPrice && v.oldPrice > v.price ? v.oldPrice : null;
  return { from: v?.price ?? 0, old, percent: old ? Math.round((1 - v.price / old) * 100) : null };
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "perfume";
}

/** "عود|Oud, ورد|Rose" -> notes. Without "|" the same text is used for both languages. */
export function parseNotes(type: string, text: string) {
  return text.split(/[,،]/).map((x) => x.trim()).filter(Boolean).map((x) => {
    const [ar, en] = x.split("|").map((y) => y.trim());
    return { type, nameAr: ar, nameEn: en || ar };
  });
}
export function formatNotes(notes: { type: string; nameAr: string; nameEn: string }[], type: string) {
  return notes.filter((n) => n.type === type).map((n) => `${n.nameAr}|${n.nameEn}`).join(", ");
}

// Default quiz profile for a new product, by fragrance family (admin can fine-tune later).
export const familyProfile: Record<string, Record<string, number>> = {
  oud:    { sweet: 2, fresh: 1, woody: 5, floral: 2, warm: 5, strength: 5, formal: 4, night: 5 },
  floral: { sweet: 3, fresh: 3, woody: 1, floral: 5, warm: 2, strength: 3, formal: 3, night: 2 },
  woody:  { sweet: 1, fresh: 3, woody: 5, floral: 0, warm: 3, strength: 4, formal: 4, night: 3 },
  fresh:  { sweet: 1, fresh: 5, woody: 1, floral: 2, warm: 1, strength: 2, formal: 2, night: 1 },
  amber:  { sweet: 4, fresh: 1, woody: 2, floral: 1, warm: 5, strength: 4, formal: 3, night: 4 },
};
