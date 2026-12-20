import { Locale } from "@/lib/i18n";
import Quiz from "@/components/Quiz";

export default async function QuizPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <main className="wrap section" style={{ maxInlineSize: "40rem" }}><Quiz locale={locale} /></main>;
}
