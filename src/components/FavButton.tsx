"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
import { Locale, t } from "@/lib/i18n";

export default function FavButton({ productId, initial, loggedIn, locale, inline = false }: { productId: string; initial: boolean; loggedIn: boolean; locale: Locale; inline?: boolean }) {
  const router = useRouter();
  const [on, setOn] = useState(initial);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    if (!loggedIn) return router.push(`/${locale}/auth?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
    setBusy(true);
    const res = await fetch("/api/favorites", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ productId }) });
    setBusy(false);
    if (res.ok) { setOn((await res.json()).favorite); router.refresh(); }
  }

  return (
    <button type="button" className={`fav ${on ? "on" : ""} ${inline ? "inline" : ""}`} aria-pressed={on} aria-label={t(locale).favorites} disabled={busy} onClick={toggle}>
      <Icon name="heart" filled={on} />
    </button>
  );
}
