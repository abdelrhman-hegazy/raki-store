import Link from "next/link";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { getFavIds } from "@/lib/favorites";
import ProductCard from "@/components/ProductCard";
import { Locale, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tr = t(locale);
  const session = await getSession();
  const [products, favs] = await Promise.all([
    db.product.findMany({ where: { active: true }, include: { variants: true }, orderBy: { createdAt: "desc" }, take: 12 }),
    getFavIds(session?.id),
  ]);

  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">Raki Perfume · راقي للعطور</p>
            <h1 className="display">{locale === "ar" ? "راقي" : "Raki"}</h1>
            <p className="lead slogan">{tr.slogan}</p>
            <div className="actions">
              <Link href={`/${locale}/quiz`} className="btn">{tr.findScent}</Link>
              <Link href={`/${locale}/products`} className="btn ghost">{tr.shop}</Link>
            </div>
          </div>
          <div className="hero-art"><img src="/logo.png" alt="Raki Perfume" /></div>
        </div>
      </section>

      <section className="trust">
        <div className="wrap">
          {[tr.trust1, tr.trust2, tr.trust3].map((x, i) => <div key={i}><b aria-hidden="true">✦</b><span>{x}</span></div>)}
        </div>
      </section>

      <section className="section wrap" id="shop">
        <h2 className="display">{tr.bestsellers}</h2>
        <div className="grid">
          {products.map((p) => <ProductCard key={p.id} p={p} locale={locale} fav={favs.has(p.id)} loggedIn={!!session} />)}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div><h2 className="display">{tr.bandTitle}</h2><p>{tr.bandText}</p></div>
          <div><Link href={`/${locale}/quiz`} className="btn">{tr.start}</Link></div>
        </div>
      </section>
    </main>
  );
}
