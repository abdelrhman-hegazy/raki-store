import Link from "next/link";
import { db } from "@/lib/db";
import Bottle from "@/components/Bottle";
import { Locale, money, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tr = t(locale);
  const products = await db.product.findMany({ where: { active: true }, include: { variants: true }, orderBy: { createdAt: "desc" } });

  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">Raki Perfume · راقي للعطور</p>
            <h1 className="display">{locale === "ar" ? "راقي" : "Raki"}</h1>
            <p className="lead">{tr.tagline}</p>
            <div className="actions">
              <Link href={`/${locale}/quiz`} className="btn">{tr.findScent}</Link>
              <a href="#shop" className="btn ghost">{tr.shop}</a>
            </div>
          </div>
          <div className="hero-art"><Bottle /></div>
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
          {products.map((p) => {
            const from = Math.min(...p.variants.map((v) => v.price));
            return (
              <Link key={p.id} href={`/${locale}/products/${p.slug}`} className="card">
                <div className="img"><Bottle /></div>
                <div className="body">
                  <h3 className="display">{pick(locale, p.nameAr, p.nameEn)}</h3>
                  <p className="muted">{money(from, locale)}</p>
                </div>
              </Link>
            );
          })}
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
