import { db } from "@/lib/db";
import OrderStatus from "@/components/OrderStatus";
import { Locale, money, pick } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function AdminOrders({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (ar: string, en: string) => pick(locale, ar, en);
  const orders = await db.order.findMany({
    orderBy: { createdAt: "desc" }, take: 100,
    include: { items: { include: { variant: { include: { product: { select: { nameAr: true, nameEn: true } } } } } } },
  });
  return (
    <>
      <h1 className="display" style={{ marginBlockEnd: "1.25rem" }}>{L("الطلبات", "Orders")}</h1>
      <div className="tablewrap">
        <table>
          <thead><tr><th>#</th><th>{L("العميل", "Customer")}</th><th>{L("العنوان", "Address")}</th><th>{L("المنتجات", "Items")}</th><th>{L("الإجمالي", "Total")}</th><th>{L("الحالة", "Status")}</th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.number}</td>
                <td>{o.name}<br /><a className="link-btn" href={`tel:${o.phone}`}>{o.phone}</a></td>
                <td>{o.city}<br /><span className="muted">{o.address}</span></td>
                <td>{o.items.map((i) => <div key={i.id}>{pick(locale, i.variant.product.nameAr, i.variant.product.nameEn)} · {i.variant.sizeMl}ml × {i.qty}</div>)}</td>
                <td>{money(o.total, locale)}</td>
                <td><OrderStatus id={o.id} value={o.status} locale={locale} /></td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan={6}>{L("لا توجد طلبات بعد.", "No orders yet.")}</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
