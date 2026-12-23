"use client";
import { useRouter } from "next/navigation";
export default function LogoutButton({ locale, label }: { locale: string; label: string }) {
  const router = useRouter();
  return (
    <button className="btn ghost" onClick={async () => { await fetch("/api/auth/logout", { method: "POST" }); router.push(`/${locale}`); router.refresh(); }}>{label}</button>
  );
}
