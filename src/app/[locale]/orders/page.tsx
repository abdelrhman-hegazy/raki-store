import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { Locale, money, pick, t } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function MyOrders({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tr = t(locale);
  const s = await requireUser(locale, `/${locale}/orders`);
  const orders = await db.order.findMany({
    where: { userId: s.id }, orderBy: { createdAt: "desc" },
    include: { items: { include: { variant: { include: { product: { select: { nameAr: true, nameEn: true } } } } } } },
  });
  const labels = tr.status as Record<string, string>;
  return (
    <main className="wrap section">
      <h1 className="display" style={{ marginBlockEnd: "1.5rem" }}>{tr.orders}</h1>
      {orders.length === 0 ? <p>{tr.noOrders}</p> : orders.map((o) => (
        <article key={o.id} className="card" style={{ padding: "1rem", marginBlockEnd: "1rem" }}>
          <div className="cart-row" style={{ borderBlockEnd: 0 }}>
            <strong>{tr.orderNo} {o.number}</strong>
            <span className="tag" style={{ position: "static" }}>{labels[o.status] ?? o.status}</span>
          </div>
          <p className="muted">{o.createdAt.toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US")}</p>
          <ul style={{ paddingInlineStart: "1.2rem", marginBlock: ".5rem" }}>
            {o.items.map((i) => <li key={i.id}>{pick(locale, i.variant.product.nameAr, i.variant.product.nameEn)} · {i.variant.sizeMl} ml × {i.qty}</li>)}
          </ul>
          <p className="price">{tr.total}: {money(o.total, locale)}</p>
        </article>
      ))}
    </main>
  );
}
