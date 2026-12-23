import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { Locale, pick, t } from "@/lib/i18n";
import AddToCart from "@/components/AddToCart";
import FavButton from "@/components/FavButton";
import Gallery from "@/components/Gallery";
import Stars from "@/components/Stars";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = await db.product.findUnique({ where: { slug }, select: { nameAr: true, nameEn: true, descAr: true, descEn: true, images: true } });
  if (!p) return {};
  return { title: pick(locale, p.nameAr, p.nameEn), description: pick(locale, p.descAr, p.descEn), openGraph: p.images[0] ? { images: [p.images[0]] } : undefined };
}

const Meter = ({ value }: { value: number }) => (
  <span className="meter" aria-label={`${value}/5`}>{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= value ? "on" : ""} />)}</span>
);

export default async function ProductPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const tr = t(locale);
  const session = await getSession();
  const p = await db.product.findUnique({ where: { slug }, include: { variants: { orderBy: { sizeMl: "asc" } }, notes: true } });
  if (!p || !p.active) notFound();
  const isFav = session ? !!(await db.favorite.findUnique({ where: { userId_productId: { userId: session.id, productId: p.id } } })) : false;

  const name = pick(locale, p.nameAr, p.nameEn);
  const group = (type: string) => p.notes.filter((n) => n.type === type).map((n) => pick(locale, n.nameAr, n.nameEn)).join("، ");

  return (
    <main className="wrap product">
      <Gallery images={p.images} alt={name} />
      <div className="info">
        <div className="titlerow">
          <h1 className="display">{name}</h1>
          <FavButton productId={p.id} initial={isFav} loggedIn={!!session} locale={locale} inline />
        </div>
        <Stars value={p.rating} />
        <p className="muted">{pick(locale, p.descAr, p.descEn)}</p>
        <dl className="notes">
          <dt>{tr.top}</dt><dd>{group("top")}</dd>
          <dt>{tr.heart}</dt><dd>{group("heart")}</dd>
          <dt>{tr.base}</dt><dd>{group("base")}</dd>
          <dt>{tr.longevity}</dt><dd><Meter value={p.longevity} /></dd>
          <dt>{tr.sillage}</dt><dd><Meter value={p.sillage} /></dd>
        </dl>
        <AddToCart locale={locale} product={{ slug: p.slug, name }} variants={p.variants.map((v) => ({ id: v.id, sizeMl: v.sizeMl, concentration: v.concentration, price: v.price, oldPrice: v.oldPrice, stock: v.stock }))} />
        <details className="acc">
          <summary>{tr.delivery}</summary>
          <p className="muted">{pick(locale, p.deliveryAr ?? "", p.deliveryEn ?? "") || tr.deliveryDefault}</p>
        </details>
        <details className="acc">
          <summary>{tr.returns}</summary>
          <p className="muted">{pick(locale, p.returnsAr ?? "", p.returnsEn ?? "") || tr.returnsDefault}</p>
        </details>
      </div>
    </main>
  );
}
