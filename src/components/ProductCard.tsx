import Link from "next/link";
import Bottle from "./Bottle";
import Stars from "./Stars";
import FavButton from "./FavButton";
import { Locale, money, pick } from "@/lib/i18n";
import { priceInfo } from "@/lib/product";

type P = { id: string; slug: string; nameAr: string; nameEn: string; rating: number; images: string[]; variants: { price: number; oldPrice: number | null; stock: number }[] };

export default function ProductCard({ p, locale, fav, loggedIn }: { p: P; locale: Locale; fav: boolean; loggedIn: boolean }) {
  const { from, old, percent } = priceInfo(p.variants);
  const name = pick(locale, p.nameAr, p.nameEn);
  return (
    <div className="card pcard">
      <Link href={`/${locale}/products/${p.slug}`} className="plink">
        <div className="img">
          {p.images[0] ? <img src={p.images[0]} alt={name} loading="lazy" /> : <Bottle />}
          {percent ? <span className="tag">-{percent}%</span> : null}
        </div>
        <div className="body">
          <h3 className="display">{name}</h3>
          <Stars value={p.rating} />
          <p className="price">{money(from, locale)}{old ? <s>{money(old, locale)}</s> : null}</p>
        </div>
      </Link>
      <FavButton productId={p.id} initial={fav} loggedIn={loggedIn} locale={locale} />
    </div>
  );
}
