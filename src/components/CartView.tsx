"use client";
import { useEffect, useState } from "react";
import { CartLine, readCart, writeCart } from "@/lib/cart";
import { Locale, money, t } from "@/lib/i18n";

export default function CartView({ locale }: { locale: Locale }) {
  const tr = t(locale);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [done, setDone] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => setLines(readCart()), []);
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);

  const remove = (id: string) => { const next = lines.filter((l) => l.variantId !== id); setLines(next); writeCart(next); };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setError("");
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...f, items: lines.map((l) => ({ variantId: l.variantId, qty: l.qty })) }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) { setError(data.error === "out_of_stock" ? tr.outOfStock : "Check your details"); return; }
    writeCart([]); setLines([]); setDone(data.number);
  }

  if (done) return <p role="status">{tr.orderDone} #{done}</p>;
  if (lines.length === 0) return <p>{tr.empty}</p>;

  return (
    <>
      <h1>{tr.cart}</h1>
      {lines.map((l) => (
        <div key={l.variantId} className="cart-row">
          <span>{l.name} · {l.sizeMl} ml × {l.qty}</span>
          <span>{money(l.price * l.qty, locale)} <button className="link-btn" onClick={() => remove(l.variantId)}>{tr.remove}</button></span>
        </div>
      ))}
      <p className="price">{tr.total}: {money(total, locale)}</p>
      <form className="form" onSubmit={submit}>
        <input name="name" placeholder={tr.name} required />
        <input name="phone" placeholder={tr.phone} inputMode="tel" required />
        <input name="city" placeholder={tr.city} required />
        <input name="address" placeholder={tr.address} required />
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn" disabled={busy}>{tr.placeOrder}</button>
      </form>
    </>
  );
}
