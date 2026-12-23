"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Locale, t } from "@/lib/i18n";

export default function AuthForm({ locale, next }: { locale: Locale; next: string | null }) {
  const tr = t(locale);
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setError("");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(data.error === "email_taken" ? tr.emailTaken : data.error === "weak_password" ? tr.shortPass : tr.authError);
    router.replace(next ?? `/${locale}/account`);
    router.refresh();
  }

  return (
    <div className="authbox">
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={mode === "login"} onClick={() => setMode("login")}>{tr.login}</button>
        <button role="tab" aria-selected={mode === "register"} onClick={() => setMode("register")}>{tr.register}</button>
      </div>
      <form className="form" onSubmit={submit} style={{ marginBlockStart: 0 }}>
        {mode === "register" && <input name="name" placeholder={tr.fullName} autoComplete="name" required minLength={2} />}
        <input name="email" type="email" placeholder={tr.email} autoComplete="email" required />
        <input name="password" type="password" placeholder={tr.password} autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "register" ? 8 : 1} />
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn" disabled={busy}>{mode === "login" ? tr.login : tr.register}</button>
      </form>
    </div>
  );
}
