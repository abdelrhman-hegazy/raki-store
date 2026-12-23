"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Locale, t } from "@/lib/i18n";

const STATUSES = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"] as const;

export default function OrderStatus({ id, value, locale }: { id: string; value: string; locale: Locale }) {
  const router = useRouter();
  const labels = t(locale).status as Record<string, string>;
  const [v, setV] = useState(value);
  const [err, setErr] = useState(false);
  async function change(next: string) {
    const res = await fetch(`/api/admin/orders/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: next }) });
    if (res.ok) { setV(next); setErr(false); router.refresh(); } else setErr(true);
  }
  return (
    <span>
      <select value={v} onChange={(e) => change(e.target.value)} aria-label="Status" className="statusSel">
        {STATUSES.map((s) => <option key={s} value={s}>{labels[s]}</option>)}
      </select>
      {err && <small className="error"> ✕</small>}
    </span>
  );
}
