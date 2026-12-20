import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Locale, pick, t } from "@/lib/i18n";
import Bottle from "@/components/Bottle";
import AddToCart from "@/components/AddToCart";

export const dynamic = "force-dynamic";

const Meter = ({ value }: { value: number }) => (
  <span className="meter" aria-label={`${value}/5`}>{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= value ? "on" : ""} />)}</span>
);

export default async function ProductPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const tr = t(locale);
  const p = await db.product.findUnique({ where: { slug }, include: { variants: { orderBy: { sizeMl: "asc" } }, notes: true } });
  if (!p || !p.active) notFound();

  const group = (type: string) => p.notes.filter((n) => n.type === type).map((n) => pick(locale, n.nameAr, n.nameEn)).join("، ");

  return (
    <main className="wrap product">
      <div className="img"><Bottle /></div>
      <div className="info">
        <h1 className="display">{pick(locale, p.nameAr, p.nameEn)}</h1>
        <p className="muted">{pick(locale, p.descAr, p.descEn)}</p>
        <dl className="notes">
          <dt>{tr.top}</dt><dd>{group("top")}</dd>
          <dt>{tr.heart}</dt><dd>{group("heart")}</dd>
          <dt>{tr.base}</dt><dd>{group("base")}</dd>
          <dt>{tr.longevity}</dt><dd><Meter value={p.longevity} /></dd>
          <dt>{tr.sillage}</dt><dd><Meter value={p.sillage} /></dd>
        </dl>
        <AddToCart
          locale={locale}
          product={{ slug: p.slug, name: pick(locale, p.nameAr, p.nameEn) }}
          variants={p.variants.map((v) => ({ id: v.id, sizeMl: v.sizeMl, concentration: v.concentration, price: v.price, stock: v.stock }))}
        />
      </div>
    </main>
  );
}
