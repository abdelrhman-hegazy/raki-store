import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { getFavIds } from "@/lib/favorites";
import { priceInfo } from "@/lib/product";
import ProductCard from "@/components/ProductCard";
import { Locale, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";
type SP = Record<string, string | undefined>;

export default async function Products({ params, searchParams }: { params: Promise<{ locale: Locale }>; searchParams: Promise<SP> }) {
  const { locale } = await params;
  const sp = await searchParams;
  const tr = t(locale);
  const session = await getSession();

  const q = sp.q?.trim();
  const category = ["niche", "men", "women"].includes(sp.category ?? "") ? sp.category : undefined;
  const family = Object.keys(tr.fam).includes(sp.family ?? "") ? sp.family : undefined;
  const min = sp.min ? Math.round(Number(sp.min) * 100) : NaN;
  const max = sp.max ? Math.round(Number(sp.max) * 100) : NaN;
  const sort = sp.sort ?? "newest";

  const and: Prisma.ProductWhereInput[] = [{ active: true }];
  if (q) {
    const c = { contains: q, mode: "insensitive" as const };
    and.push({ OR: [{ nameAr: c }, { nameEn: c }, { descAr: c }, { descEn: c }, { notes: { some: { OR: [{ nameAr: c }, { nameEn: c }] } } }] });
  }
  if (category) and.push({ category });
  if (family) and.push({ family });
  if (sp.offers) and.push({ variants: { some: { oldPrice: { not: null } } } });
  if (sp.inStock) and.push({ variants: { some: { stock: { gt: 0 } } } });
  if (!Number.isNaN(min)) and.push({ variants: { some: { price: { gte: min } } } });
  if (!Number.isNaN(max)) and.push({ variants: { some: { price: { lte: max } } } });

  const [found, favs] = await Promise.all([
    db.product.findMany({ where: { AND: and }, include: { variants: true }, orderBy: { createdAt: "desc" } }),
    getFavIds(session?.id),
  ]);
  // Small catalog: sort in memory (price is per-variant, so "cheapest variant" is used).
  const products = [...found].sort((a, b) =>
    sort === "priceAsc" ? priceInfo(a.variants).from - priceInfo(b.variants).from
    : sort === "priceDesc" ? priceInfo(b.variants).from - priceInfo(a.variants).from
    : sort === "rating" ? b.rating - a.rating : 0);

  const active = !!(q || category || family || sp.offers || sp.inStock || sp.min || sp.max);

  return (
    <main className="wrap section">
      <div className="toolbar">
        <h1 className="display">{q ? `“${q}”` : category ? (tr as Record<string, unknown>)[category] as string : sp.offers ? tr.offers : tr.allProducts}</h1>
        <p className="muted">{products.length} {tr.results}</p>
      </div>

      <details className="filters" open={active}>
        <summary>{tr.filters}{active ? " •" : ""}</summary>
        <form method="get">
          <label className="field">{tr.search}<input name="q" defaultValue={q} type="search" /></label>
          <label className="field">{tr.category}
            <select name="category" defaultValue={category ?? ""}>
              <option value="">{tr.all}</option><option value="niche">{tr.niche}</option><option value="men">{tr.men}</option><option value="women">{tr.women}</option>
            </select>
          </label>
          <label className="field">{tr.family}
            <select name="family" defaultValue={family ?? ""}>
              <option value="">{tr.all}</option>
              {Object.entries(tr.fam).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label className="field">{tr.minPrice}<input name="min" type="number" inputMode="numeric" min={0} defaultValue={sp.min} /></label>
          <label className="field">{tr.maxPrice}<input name="max" type="number" inputMode="numeric" min={0} defaultValue={sp.max} /></label>
          <label className="field">{tr.sort}
            <select name="sort" defaultValue={sort}>
              <option value="newest">{tr.newest}</option><option value="priceAsc">{tr.priceAsc}</option><option value="priceDesc">{tr.priceDesc}</option><option value="rating">{tr.topRated}</option>
            </select>
          </label>
          <label className="check"><input type="checkbox" name="offers" value="1" defaultChecked={!!sp.offers} /> {tr.offersOnly}</label>
          <label className="check"><input type="checkbox" name="inStock" value="1" defaultChecked={!!sp.inStock} /> {tr.inStockOnly}</label>
          <div className="actions"><button className="btn">{tr.apply}</button><Link href={`/${locale}/products`} className="btn ghost">{tr.reset}</Link></div>
        </form>
      </details>

      {products.length === 0 ? <p>{tr.noResults}</p> : (
        <div className="grid">
          {products.map((p) => <ProductCard key={p.id} p={p} locale={locale} fav={favs.has(p.id)} loggedIn={!!session} />)}
        </div>
      )}
    </main>
  );
}
