"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import CartCount from "./CartCount";
import LangSwitch from "./LangSwitch";
import SocialLinks from "./SocialLinks";
import type { Locale } from "@/lib/i18n";

type Links = [string, string][];

export default function MobileHeader({ locale, brand, categories, more, labels }: {
  locale: Locale; brand: string; categories: Links; more: Links;
  labels: { menu: string; close: string; search: string; cart: string; categories: string };
}) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);

  useEffect(() => { setMenu(false); setSearch(false); }, [path]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [menu]);

  return (
    <>
      <div className="mhdr">
        <button type="button" className="iconbtn" aria-label={labels.menu} aria-expanded={menu} onClick={() => setMenu(true)}><Icon name="menu" /></button>
        <Link href={`/${locale}`} className="brand" aria-label={brand}>
          <img src="/logo-mark.png" alt="" height={32} />
          <span className="logo display">{brand}</span>
        </Link>
        <button type="button" className="iconbtn" aria-label={labels.search} aria-expanded={search} onClick={() => setSearch((s) => !s)}>
          <Icon name={search ? "close" : "search"} />
        </button>
        <Link href={`/${locale}/cart`} className="iconbtn" aria-label={labels.cart}><Icon name="cart" /><CartCount /></Link>
      </div>

      {search && (
        <form className="search msearch" action={`/${locale}/products`} method="get" role="search">
          <input name="q" type="search" placeholder={labels.search} aria-label={labels.search} autoFocus />
          <button type="submit" aria-label={labels.search}><Icon name="search" size={20} /></button>
        </form>
      )}

      {menu && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label={labels.menu}>
          <nav className="panel">
            <div className="panelhead">
              <span className="logo display">{brand}</span>
              <button type="button" className="iconbtn" aria-label={labels.close} onClick={() => setMenu(false)}><Icon name="close" /></button>
            </div>
            <p className="ptitle">{labels.categories}</p>
            {categories.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            <hr />
            {more.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            <div className="plang"><Suspense fallback={null}><LangSwitch locale={locale} /></Suspense></div>
            <div className="plang"><SocialLinks /></div>
          </nav>
          <button type="button" className="backdrop" aria-label={labels.close} onClick={() => setMenu(false)} />
        </div>
      )}
    </>
  );
}
