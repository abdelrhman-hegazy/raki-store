import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { Locale, pick } from "@/lib/i18n";

export default async function AdminLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  await requireAdmin(locale);
  return (
    <div className="wrap section">
      <nav className="admin-nav" aria-label="Admin">
        <Link href={`/${locale}/admin`}>{pick(locale, "لوحة التحكم", "Dashboard")}</Link>
        <Link href={`/${locale}/admin/products`}>{pick(locale, "المنتجات", "Products")}</Link>
        <Link href={`/${locale}/admin/orders`}>{pick(locale, "الطلبات", "Orders")}</Link>
      </nav>
      {children}
    </div>
  );
}
