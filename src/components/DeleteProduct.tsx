"use client";
import { useRouter } from "next/navigation";
import { Locale, pick } from "@/lib/i18n";

export default function DeleteProduct({ id, locale }: { id: string; locale: Locale }) {
  const router = useRouter();
  return (
    <button className="link-btn" onClick={async () => {
      if (!window.confirm(pick(locale, "حذف المنتج؟ لو له طلبات سابقة هيتخفي بدل ما يتحذف.", "Delete this product? If it has past orders it will be hidden instead."))) return;
      await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      router.refresh();
    }}>{pick(locale, "حذف", "Delete")}</button>
  );
}
