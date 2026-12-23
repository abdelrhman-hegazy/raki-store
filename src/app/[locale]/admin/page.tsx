import Link from "next/link";
import { db } from "@/lib/db";
import OrderStatus from "@/components/OrderStatus";
import { Locale, money, pick } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function Dashboard({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (ar: string, en: string) => pick(locale, ar, en);
  const [orders, pending, revenue, products, clients, lowStock, recent] = await Promise.all([
    db.order.count(),
    db.order.count({ where: { status: "PENDING" } }),
    db.order.aggregate({ _sum: { total: true }, where: { status: { not: "CANCELLED" } } }),
    db.product.count({ where: { active: true } }),
    db.user.count({ where: { role: "CLIENT" } }),
    db.variant.count({ where: { stock: { lte: 3 }, product: { active: true } } }),
    db.order.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
  ]);
  const stats: [string, string][] = [
    [L("الطلبات", "Orders"), String(orders)],
    [L("بانتظار المراجعة", "Pending"), String(pending)],
    [L("الإيرادات", "Revenue"), money(revenue._sum.total ?? 0, locale)],
    [L("المنتجات", "Products"), String(products)],
    [L("العملاء", "Clients"), String(clients)],
    [L("مخزون منخفض (3 أو أقل)", "Low stock (3 or less)"), String(lowStock)],
  ];
  return (
    <>
      <h1 className="display" style={{ marginBlockEnd: "1.25rem" }}>{L("لوحة التحكم", "Dashboard")}</h1>
      <div className="stats">{stats.map(([k, v]) => <div key={k} className="stat"><b>{v}</b><span className="muted">{k}</span></div>)}</div>
      <div className="toolbar">
        <h2 className="display">{L("آخر الطلبات", "Recent orders")}</h2>
        <Link className="btn" href={`/${locale}/admin/products/new`}>+ {L("إضافة منتج", "Add product")}</Link>
      </div>
      <div className="tablewrap">
        <table>
          <thead><tr><th>#</th><th>{L("العميل", "Customer")}</th><th>{L("الإجمالي", "Total")}</th><th>{L("الحالة", "Status")}</th></tr></thead>
          <tbody>
            {recent.map((o) => (
              <tr key={o.id}><td>{o.number}</td><td>{o.name} · {o.city}</td><td>{money(o.total, locale)}</td><td><OrderStatus id={o.id} value={o.status} locale={locale} /></td></tr>
            ))}
            {recent.length === 0 && <tr><td colSpan={4}>{L("لا توجد طلبات بعد.", "No orders yet.")}</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
