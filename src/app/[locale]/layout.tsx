import type { Metadata } from "next";
import { Cormorant_Garamond, Amiri, Tajawal } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import "../globals.css";

const latin = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-latin" });
const arabicDisplay = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-ar-display" });
const arabicBody = Tajawal({ subsets: ["arabic", "latin"], weight: ["400", "500", "700"], variable: "--font-ar-body" });

export const metadata: Metadata = { title: { default: "Raki Perfume | راقي للعطور", template: "%s | Raki" } };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const tr = t(locale);
  const other = locale === "ar" ? "en" : "ar";
  const fonts = locale === "ar"
    ? { "--font-display": "var(--font-ar-display)", "--font-body": "var(--font-ar-body)" }
    : { "--font-display": "var(--font-latin)", "--font-body": "var(--font-ar-body)" };

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${latin.variable} ${arabicDisplay.variable} ${arabicBody.variable}`} style={fonts as React.CSSProperties}>
      <body>
        <header className="header">
          <div className="wrap">
            <Link href={`/${locale}`} className="logo display">{tr.brand}</Link>
            <nav className="nav">
              <Link href={`/${locale}/quiz`}>{tr.findScent}</Link>
              <Link href={`/${locale}/cart`}>{tr.cart}</Link>
              <Link href={`/${other}`} className="pill" aria-label="Switch language">{other === "ar" ? "عربي" : "English"}</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="wrap">
            <div><p className="logo display">{tr.brand}</p><p>{tr.tagline}</p></div>
            <p>{tr.footerNote}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
