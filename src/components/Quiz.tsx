"use client";
import { useState } from "react";
import Link from "next/link";
import { questions } from "@/lib/quiz";
import { Locale, money, pick, t } from "@/lib/i18n";

type Result = {
  ours: { slug: string; nameAr: string; nameEn: string; from: number; match: number }[];
  others: { name: string; brand: string; notesAr: string; notesEn: string; match: number }[];
};

export default function Quiz({ locale }: { locale: Locale }) {
  const tr = t(locale);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  async function choose(index: number) {
    const q = questions[step];
    const next = { ...answers, [q.id]: index };
    setAnswers(next);
    if (step < questions.length - 1) return setStep(step + 1);
    const res = await fetch("/api/quiz", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers: next }) });
    if (!res.ok) return setError(tr.quizError);
    setResult(await res.json());
  }

  if (result) {
    return (
      <>
        <h1>{tr.quizResults}</h1>
        <div className="grid" style={{ marginBlockStart: "1.5rem" }}>
          {result.ours.map((r) => (
            <Link key={r.slug} href={`/${locale}/products/${r.slug}`} className="card">
              <div className="body">
                <p className="price">{r.match}%</p>
                <h3>{pick(locale, r.nameAr, r.nameEn)}</h3>
                <p className="muted">{money(r.from, locale)}</p>
              </div>
            </Link>
          ))}
        </div>
        <h2 style={{ marginBlockStart: "3rem" }}>{tr.quizOthers}</h2>
        <p className="muted">{tr.quizDisclaimer}</p>
        <div className="grid" style={{ marginBlockStart: "1rem" }}>
          {result.others.map((r) => (
            <div key={r.name} className="card">
              <div className="body">
                <p className="price">{r.match}%</p>
                <h3>{r.name}</h3>
                <p className="muted">{r.brand}</p>
                <p className="muted">{pick(locale, r.notesAr, r.notesEn)}</p>
              </div>
            </div>
          ))}
        </div>
        <p style={{ marginBlockStart: "2rem" }}><button className="link-btn" onClick={() => { setResult(null); setStep(0); setAnswers({}); }}>{tr.quizRetake}</button></p>
      </>
    );
  }

  const q = questions[step];
  return (
    <>
      <progress value={step + 1} max={questions.length} aria-label={`${step + 1}/${questions.length}`} style={{ inlineSize: "100%", accentColor: "var(--gold)" }} />
      <p className="muted">{step + 1} / {questions.length}</p>
      <h1 style={{ marginBlock: "1rem 1.5rem" }}>{pick(locale, q.ar, q.en)}</h1>
      <div className="sizes" style={{ flexDirection: "column", alignItems: "stretch" }}>
        {q.options.map((o, i) => (
          <button key={i} aria-pressed={answers[q.id] === i} onClick={() => choose(i)} style={{ textAlign: "start", padding: "1rem" }}>
            {pick(locale, o.ar, o.en)}
          </button>
        ))}
      </div>
      {step > 0 && <button className="link-btn" onClick={() => setStep(step - 1)}>{tr.back}</button>}
      {error && <p className="error" role="alert">{error}</p>}
    </>
  );
}
