import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Cormorant_Garamond, Amiri, Tajawal } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { getSession } from "@/lib/auth";
import Icon from "@/components/Icon";
import CartCount from "@/components/CartCount";
import LangSwitch from "@/components/LangSwitch";
import SocialLinks from "@/components/SocialLinks";
import MobileHeader from "@/components/MobileHeader";
import BottomNav from "@/components/BottomNav";
import "../globals.css";

const latin = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-latin" });
const arabicDisplay = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-ar-display" });
const arabicBody = Tajawal({ subsets: ["arabic", "latin"], weight: ["400", "500", "700"], variable: "--font-ar-body" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#5d0018" };
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const description = isLocale(locale) ? t(locale).slogan.replace(/[✨👑]/gu, "").trim() : undefined;
  return { title: { default: "Raki Perfume | راقي للعطور", template: "%s | Raki" }, description, icons: { icon: "/logo-mark.png" } };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const tr = t(locale);
  const session = await getSession();
  const fonts = locale === "ar"
    ? { "--font-display": "var(--font-ar-display)", "--font-body": "var(--font-ar-body)" }
    : { "--font-display": "var(--font-latin)", "--font-body": "var(--font-ar-body)" };

  const cats: [string, string][] = [
    [tr.allProducts, `/${locale}/products`],
    [tr.niche, `/${locale}/products?category=niche`],
    [tr.men, `/${locale}/products?category=men`],
    [tr.women, `/${locale}/products?category=women`],
    [tr.offers, `/${locale}/products?offers=1`],
    [tr.orders, `/${locale}/orders`],
  ];
  if (session?.role === "ADMIN") cats.push([tr.adminDash, `/${locale}/admin`]);
  const more: [string, string][] = [
    [tr.findScent, `/${locale}/quiz`],
    [tr.favorites, `/${locale}/favorites`],
    [session ? tr.account : tr.login, session ? `/${locale}/account` : `/${locale}/auth`],
  ];

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${latin.variable} ${arabicDisplay.variable} ${arabicBody.variable}`} style={fonts as React.CSSProperties}>
      <body>
        <header className="header">
          <MobileHeader
            locale={locale} brand={tr.brand} categories={cats} more={more}
            labels={{ menu: tr.menu, close: tr.close, search: tr.search, cart: tr.cart, categories: tr.category }}
          />
          <div className="wrap hdr">
            <Link href={`/${locale}`} className="brand" aria-label={tr.brand}>
              <img src="/logo-mark.png" alt="" height={40} />
              <span className="logo display">{tr.brand}</span>
            </Link>
            <form className="search" action={`/${locale}/products`} method="get" role="search">
              <input name="q" type="search" placeholder={tr.search} aria-label={tr.search} />
              <button type="submit" aria-label={tr.search}><Icon name="search" size={20} /></button>
            </form>
            <div className="icons">
              <Link href={`/${locale}/cart`} aria-label={tr.cart}><Icon name="cart" /><CartCount /></Link>
              <Link href={session ? `/${locale}/account` : `/${locale}/auth`} aria-label={session ? tr.account : tr.login}><Icon name="user" /></Link>
              <Link href={`/${locale}/favorites`} aria-label={tr.favorites}><Icon name="heart" /></Link>
              <Suspense fallback={null}><LangSwitch locale={locale} /></Suspense>
            </div>
          </div>
          <nav className="wrap cats" aria-label="Categories">
            {cats.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        </header>
        {children}
        <footer className="footer">
          <div className="wrap">
            <div><p className="logo display">{tr.brand}</p><p className="slogan">{tr.slogan}</p></div>
            <div className="fcol"><SocialLinks label={tr.followUs} /><p>{tr.footerNote}</p></div>
          </div>
        </footer>
        <BottomNav
          locale={locale} loggedIn={!!session}
          labels={{ home: tr.home, shop: tr.shop, cart: tr.cart, favorites: tr.favorites, profile: session ? tr.account : tr.loginShort }}
        />
      </body>
    </html>
  );
}
