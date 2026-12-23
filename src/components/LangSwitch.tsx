"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import Icon from "./Icon";
import type { Locale } from "@/lib/i18n";

/** Switches language but stays on the same page and keeps the filters. */
export default function LangSwitch({ locale }: { locale: Locale }) {
  const path = usePathname();
  const qs = useSearchParams().toString();
  const other = locale === "ar" ? "en" : "ar";
  const rest = path.replace(/^\/(ar|en)/, "");
  return (
    <Link href={`/${other}${rest}${qs ? `?${qs}` : ""}`} className="pill lang" aria-label={other === "ar" ? "العربية" : "English"}>
      <Icon name="globe" size={18} /> <span>{other === "ar" ? "عربي" : "EN"}</span>
    </Link>
  );
}
