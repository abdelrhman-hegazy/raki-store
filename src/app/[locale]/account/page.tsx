import Link from "next/link";
import { requireUser } from "@/lib/auth";
import LogoutButton from "@/components/LogoutButton";
import { Locale, t } from "@/lib/i18n";

export default async function Account({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tr = t(locale);
  const s = await requireUser(locale, `/${locale}/account`);
  return (
    <main className="wrap section" style={{ maxInlineSize: "40rem" }}>
      <h1 className="display">{tr.hello}, {s.name}</h1>
      <p className="muted">{s.email} · {tr.role}: {s.role === "ADMIN" ? tr.admin : tr.client}</p>
      <div className="actions" style={{ marginBlock: "1.5rem" }}>
        <Link className="btn" href={`/${locale}/orders`}>{tr.orders}</Link>
        <Link className="btn ghost" href={`/${locale}/favorites`}>{tr.favorites}</Link>
        {s.role === "ADMIN" && <Link className="btn ghost" href={`/${locale}/admin`}>{tr.adminDash}</Link>}
      </div>
      <LogoutButton locale={locale} label={tr.logout} />
    </main>
  );
}
