"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { addLine } from "@/lib/cart";
import { Locale, money, t } from "@/lib/i18n";

type V = { id: string; sizeMl: number; concentration: string; price: number; oldPrice: number | null; stock: number };

export default function AddToCart({ locale, product, variants }: { locale: Locale; product: { slug: string; name: string }; variants: V[] }) {
  const tr = t(locale);
  const router = useRouter();
  const [id, setId] = useState(variants.find((v) => v.stock > 0)?.id ?? variants[0]?.id);
  const [added, setAdded] = useState(false);
  const v = variants.find((x) => x.id === id);
  if (!v) return null;
  const line = () => ({ variantId: v.id, name: product.name, sizeMl: v.sizeMl, price: v.price, qty: 1 });
  const sold = v.stock === 0;

  return (
    <div>
      <p>{tr.size}</p>
      <div className="sizes">
        {variants.map((x) => (
          <button key={x.id} aria-pressed={x.id === id} disabled={x.stock === 0} onClick={() => { setId(x.id); setAdded(false); }}>
            {x.sizeMl} ml · {x.concentration}
          </button>
        ))}
      </div>
      {added && <p role="status"><Link href={`/${locale}/cart`} className="link-btn">{tr.viewCart} →</Link></p>}
      <div className="buybar">
        <p className="price">{money(v.price, locale)}{v.oldPrice && v.oldPrice > v.price ? <s>{money(v.oldPrice, locale)}</s> : null}</p>
        <div className="buyactions">
          <button className="btn ghost" disabled={sold} onClick={() => { addLine(line()); setAdded(true); }}>{sold ? tr.outOfStock : tr.add}</button>
          <button className="btn" disabled={sold} onClick={() => { addLine(line()); router.push(`/${locale}/cart`); }}>{tr.buyNow}</button>
        </div>
      </div>
    </div>
  );
}
