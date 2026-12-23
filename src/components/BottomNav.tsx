"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon, { IconName } from "./Icon";
import CartCount from "./CartCount";
import type { Locale } from "@/lib/i18n";

export default function BottomNav({ locale, loggedIn, labels }: {
  locale: Locale; loggedIn: boolean;
  labels: { home: string; shop: string; cart: string; favorites: string; profile: string };
}) {
  const path = usePathname();
  const base = `/${locale}`;
  const items: { href: string; icon: IconName; label: string; active: boolean; badge?: boolean }[] = [
    { href: base, icon: "home", label: labels.home, active: path === base },
    { href: `${base}/products`, icon: "grid", label: labels.shop, active: path.startsWith(`${base}/products`) },
    { href: `${base}/cart`, icon: "cart", label: labels.cart, active: path.startsWith(`${base}/cart`), badge: true },
    { href: `${base}/favorites`, icon: "heart", label: labels.favorites, active: path.startsWith(`${base}/favorites`) },
    { href: loggedIn ? `${base}/account` : `${base}/auth`, icon: "user", label: labels.profile, active: path.startsWith(`${base}/account`) || path.startsWith(`${base}/auth`) },
  ];
  return (
    <nav className="bnav" aria-label="Main">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className="bitem" aria-current={it.active ? "page" : undefined}>
          <span className="bicon"><Icon name={it.icon} />{it.badge && <CartCount />}</span>
          <span>{it.label}</span>
        </Link>
      ))}
    </nav>
  );
}
