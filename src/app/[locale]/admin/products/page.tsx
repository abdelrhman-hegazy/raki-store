import Link from "next/link";
import { db } from "@/lib/db";
import DeleteProduct from "@/components/DeleteProduct";
import { priceInfo } from "@/lib/product";
import { Locale, money, pick } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function AdminProducts({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (ar: string, en: string) => pick(locale, ar, en);
  const products = await db.product.findMany({ orderBy: { createdAt: "desc" }, include: { variants: true } });
  const cat: Record<string, string> = { niche: L("نيش", "Niche"), men: L("رجالي", "Men's"), women: L("حريمي", "Women's") };
  return (
    <>
      <div className="toolbar">
        <h1 className="display">{L("المنتجات", "Products")}</h1>
        <Link className="btn" href={`/${locale}/admin/products/new`}>+ {L("إضافة منتج", "Add product")}</Link>
      </div>
      <div className="tablewrap">
        <table>
          <thead><tr><th></th><th>{L("الاسم", "Name")}</th><th>{L("القسم", "Category")}</th><th>{L("السعر", "Price")}</th><th>{L("المخزون", "Stock")}</th><th>{L("الحالة", "State")}</th><th></th></tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.images[0] ? <img className="thumb" src={p.images[0]} alt="" /> : null}</td>
                <td>{pick(locale, p.nameAr, p.nameEn)}</td>
                <td>{cat[p.category] ?? p.category}</td>
                <td>{money(priceInfo(p.variants).from, locale)}</td>
                <td>{p.variants.reduce((s, v) => s + v.stock, 0)}</td>
                <td>{p.active ? L("ظاهر", "Visible") : L("مخفي", "Hidden")}</td>
                <td><Link className="link-btn" href={`/${locale}/admin/products/${p.id}`}>{L("تعديل", "Edit")}</Link> <DeleteProduct id={p.id} locale={locale} /></td>
              </tr>
            ))}
            {products.length === 0 && <tr><td colSpan={7}>{L("لا توجد منتجات.", "No products.")}</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
