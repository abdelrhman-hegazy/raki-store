"use client";
import { useState } from "react";
import Link from "next/link";
import { addLine } from "@/lib/cart";
import { Locale, money, t } from "@/lib/i18n";

type V = { id: string; sizeMl: number; concentration: string; price: number; stock: number };

export default function AddToCart({ locale, product, variants }: { locale: Locale; product: { slug: string; name: string }; variants: V[] }) {
  const tr = t(locale);
  const [id, setId] = useState(variants.find((v) => v.stock > 0)?.id ?? variants[0]?.id);
  const [added, setAdded] = useState(false);
  const v = variants.find((x) => x.id === id);
  if (!v) return null;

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
      <p className="price">{money(v.price, locale)}</p>
      <button className="btn" disabled={v.stock === 0} onClick={() => { addLine({ variantId: v.id, name: product.name, sizeMl: v.sizeMl, price: v.price, qty: 1 }); setAdded(true); }}>
        {v.stock === 0 ? tr.outOfStock : tr.add}
      </button>
      {added && <p role="status"><Link href={`/${locale}/cart`} className="link-btn">{tr.cart}</Link></p>}
    </div>
  );
}
