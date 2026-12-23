import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import ProductCard from "@/components/ProductCard";
import { Locale, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function Favorites({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tr = t(locale);
  const s = await requireUser(locale, `/${locale}/favorites`);
  const rows = await db.favorite.findMany({ where: { userId: s.id, product: { active: true } }, include: { product: { include: { variants: true } } }, orderBy: { createdAt: "desc" } });
  return (
    <main className="wrap section">
      <h1 className="display" style={{ marginBlockEnd: "1.5rem" }}>{tr.favorites}</h1>
      {rows.length === 0 ? <p>{tr.noFavs}</p> : (
        <div className="grid">{rows.map((r) => <ProductCard key={r.id} p={r.product} locale={locale} fav loggedIn />)}</div>
      )}
    </main>
  );
}
