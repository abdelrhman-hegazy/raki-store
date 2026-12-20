import { Locale } from "@/lib/i18n";
import CartView from "@/components/CartView";

export default async function CartPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <main className="wrap section"><CartView locale={locale} /></main>;
}
