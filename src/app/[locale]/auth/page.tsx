import { redirect } from "next/navigation";
import { getSession, safeNext } from "@/lib/auth";
import AuthForm from "@/components/AuthForm";
import { Locale } from "@/lib/i18n";

export default async function AuthPage({ params, searchParams }: { params: Promise<{ locale: Locale }>; searchParams: Promise<{ next?: string }> }) {
  const { locale } = await params;
  const next = safeNext((await searchParams).next);
  if (await getSession()) redirect(next ?? `/${locale}/account`);
  return <main className="wrap section"><AuthForm locale={locale} next={next} /></main>;
}
