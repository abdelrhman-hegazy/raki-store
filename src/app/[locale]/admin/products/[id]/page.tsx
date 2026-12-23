import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import ProductForm, { ProductFormData } from "@/components/ProductForm";
import { formatNotes } from "@/lib/product";
import { Locale, pick } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function EditProduct({ params }: { params: Promise<{ locale: Locale; id: string }> }) {
  const { locale, id } = await params;
  const p = await db.product.findUnique({ where: { id }, include: { notes: true, variants: { orderBy: { sizeMl: "asc" } } } });
  if (!p) notFound();
  const initial: ProductFormData = {
    nameAr: p.nameAr, nameEn: p.nameEn, descAr: p.descAr, descEn: p.descEn, category: p.category, family: p.family,
    rating: p.rating, longevity: p.longevity, sillage: p.sillage, active: p.active, images: p.images,
    deliveryAr: p.deliveryAr ?? "", deliveryEn: p.deliveryEn ?? "", returnsAr: p.returnsAr ?? "", returnsEn: p.returnsEn ?? "",
    notesTop: formatNotes(p.notes, "top"), notesHeart: formatNotes(p.notes, "heart"), notesBase: formatNotes(p.notes, "base"),
    variants: p.variants.map((v) => ({ id: v.id, sizeMl: v.sizeMl, concentration: v.concentration, price: v.price / 100, oldPrice: v.oldPrice ? v.oldPrice / 100 : null, stock: v.stock })),
  };
  return (
    <>
      <h1 className="display" style={{ marginBlockEnd: "1.25rem" }}>{pick(locale, "تعديل", "Edit")}: {pick(locale, p.nameAr, p.nameEn)}</h1>
      <ProductForm locale={locale} initial={initial} productId={p.id} />
    </>
  );
}
