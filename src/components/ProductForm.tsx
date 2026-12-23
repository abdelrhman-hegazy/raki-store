"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Locale, pick } from "@/lib/i18n";

export type VariantForm = { id?: string; sizeMl: number; concentration: string; price: number; oldPrice: number | null; stock: number };
export type ProductFormData = {
  nameAr: string; nameEn: string; descAr: string; descEn: string;
  category: string; family: string; rating: number; longevity: number; sillage: number; active: boolean;
  images: string[]; deliveryAr: string; deliveryEn: string; returnsAr: string; returnsEn: string;
  notesTop: string; notesHeart: string; notesBase: string; variants: VariantForm[];
};
export const emptyProduct: ProductFormData = {
  nameAr: "", nameEn: "", descAr: "", descEn: "", category: "niche", family: "oud", rating: 4.5, longevity: 3, sillage: 3, active: true,
  images: [], deliveryAr: "", deliveryEn: "", returnsAr: "", returnsEn: "", notesTop: "", notesHeart: "", notesBase: "",
  variants: [{ sizeMl: 50, concentration: "EDP", price: 0, oldPrice: null, stock: 10 }],
};

export default function ProductForm({ locale, initial, productId }: { locale: Locale; initial: ProductFormData; productId?: string }) {
  const L = (ar: string, en: string) => pick(locale, ar, en);
  const router = useRouter();
  const [f, setF] = useState(initial);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [url, setUrl] = useState("");

  const set = <K extends keyof ProductFormData>(k: K, v: ProductFormData[K]) => setF((p) => ({ ...p, [k]: v }));
  const setV = (i: number, patch: Partial<VariantForm>) => set("variants", f.variants.map((v, k) => (k === i ? { ...v, ...patch } : v)));
  const num = (s: string) => (s === "" ? 0 : Number(s));

  async function upload(files: FileList | null) {
    const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, preset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
    if (!files?.length) return;
    if (!cloud || !preset) return setErr(L("اضبط متغيرات Cloudinary في .env أو الصق رابط الصورة.", "Set the Cloudinary variables in .env or paste an image URL."));
    setUploading(true); setErr("");
    const urls: string[] = [];
    for (const file of Array.from(files)) {
      const fd = new FormData(); fd.append("file", file); fd.append("upload_preset", preset);
      const r = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body: fd });
      if (r.ok) urls.push((await r.json()).secure_url); else setErr(L("فشل رفع إحدى الصور.", "One image failed to upload."));
    }
    set("images", [...f.images, ...urls]); setUploading(false);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const payload = {
      nameAr: f.nameAr, nameEn: f.nameEn, descAr: f.descAr, descEn: f.descEn, category: f.category, family: f.family,
      rating: f.rating, longevity: f.longevity, sillage: f.sillage, active: f.active, images: f.images,
      deliveryAr: f.deliveryAr, deliveryEn: f.deliveryEn, returnsAr: f.returnsAr, returnsEn: f.returnsEn,
      notes: { top: f.notesTop, heart: f.notesHeart, base: f.notesBase },
      variants: f.variants.map((v) => ({ id: v.id, sizeMl: v.sizeMl, concentration: v.concentration, price: Math.round(v.price * 100), oldPrice: v.oldPrice ? Math.round(v.oldPrice * 100) : null, stock: v.stock })),
    };
    const res = await fetch(productId ? `/api/admin/products/${productId}` : "/api/admin/products", { method: productId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setBusy(false);
    if (!res.ok) return setErr(L("تحقق من البيانات: الأسماء والسعر مطلوبين.", "Check the data: names and price are required."));
    router.push(`/${locale}/admin/products`); router.refresh();
  }

  return (
    <form className="pform" onSubmit={submit}>
      <fieldset>
        <legend>{L("البيانات الأساسية", "Basics")}</legend>
        <div className="row2">
          <label className="field">{L("الاسم بالعربي", "Arabic name")}<input value={f.nameAr} onChange={(e) => set("nameAr", e.target.value)} required minLength={2} /></label>
          <label className="field">{L("الاسم بالإنجليزي", "English name")}<input value={f.nameEn} onChange={(e) => set("nameEn", e.target.value)} required minLength={2} /></label>
        </div>
        <div className="row2">
          <label className="field">{L("القسم", "Category")}
            <select value={f.category} onChange={(e) => set("category", e.target.value)}>
              <option value="niche">{L("نيش", "Niche")}</option><option value="men">{L("رجالي", "Men's")}</option><option value="women">{L("حريمي", "Women's")}</option>
            </select>
          </label>
          <label className="field">{L("العائلة العطرية", "Fragrance family")}
            <select value={f.family} onChange={(e) => set("family", e.target.value)}>
              <option value="oud">{L("عود", "Oud")}</option><option value="floral">{L("زهري", "Floral")}</option><option value="woody">{L("خشبي", "Woody")}</option><option value="fresh">{L("منعش", "Fresh")}</option><option value="amber">{L("عنبري", "Amber")}</option>
            </select>
          </label>
          <label className="field">{L("التقييم (0 إلى 5)", "Rating (0 to 5)")}<input type="number" step="0.1" min={0} max={5} value={f.rating} onChange={(e) => set("rating", num(e.target.value))} /></label>
          <label className="field">{L("الثبات (1 إلى 5)", "Longevity (1 to 5)")}<input type="number" min={1} max={5} value={f.longevity} onChange={(e) => set("longevity", num(e.target.value))} /></label>
          <label className="field">{L("الفوحان (1 إلى 5)", "Sillage (1 to 5)")}<input type="number" min={1} max={5} value={f.sillage} onChange={(e) => set("sillage", num(e.target.value))} /></label>
        </div>
        <label className="field">{L("الوصف بالعربي", "Arabic description")}<textarea rows={3} value={f.descAr} onChange={(e) => set("descAr", e.target.value)} /></label>
        <label className="field">{L("الوصف بالإنجليزي", "English description")}<textarea rows={3} value={f.descEn} onChange={(e) => set("descEn", e.target.value)} /></label>
        <label className="check"><input type="checkbox" checked={f.active} onChange={(e) => set("active", e.target.checked)} /> {L("ظاهر في المتجر", "Visible in the store")}</label>
      </fieldset>

      <fieldset>
        <legend>{L("النوتات", "Notes")}</legend>
        <p className="muted">{L("افصل بفاصلة. اكتب بالشكل: عود|Oud, ورد|Rose (عربي|إنجليزي).", "Separate with commas. Format: عود|Oud, ورد|Rose (Arabic|English).")}</p>
        <label className="field">{L("نوتات الافتتاح", "Top notes")}<input value={f.notesTop} onChange={(e) => set("notesTop", e.target.value)} /></label>
        <label className="field">{L("نوتات القلب", "Heart notes")}<input value={f.notesHeart} onChange={(e) => set("notesHeart", e.target.value)} /></label>
        <label className="field">{L("نوتات القاعدة", "Base notes")}<input value={f.notesBase} onChange={(e) => set("notesBase", e.target.value)} /></label>
      </fieldset>

      <fieldset>
        <legend>{L("الأحجام والأسعار", "Sizes & prices")}</legend>
        {f.variants.map((v, i) => (
          <div key={v.id ?? i} className="vrow">
            <label className="field">ml<input type="number" min={1} value={v.sizeMl} onChange={(e) => setV(i, { sizeMl: num(e.target.value) })} /></label>
            <label className="field">{L("التركيز", "Type")}
              <select value={v.concentration} onChange={(e) => setV(i, { concentration: e.target.value })}>
                <option>EDT</option><option>EDP</option><option>Parfum</option><option>Oil</option>
              </select>
            </label>
            <label className="field">{L("السعر (ج.م)", "Price (EGP)")}<input type="number" min={1} step="0.01" value={v.price || ""} onChange={(e) => setV(i, { price: num(e.target.value) })} required /></label>
            <label className="field">{L("السعر قبل الخصم", "Old price")}<input type="number" min={0} step="0.01" value={v.oldPrice ?? ""} onChange={(e) => setV(i, { oldPrice: e.target.value ? num(e.target.value) : null })} /></label>
            <label className="field">{L("المخزون", "Stock")}<input type="number" min={0} value={v.stock} onChange={(e) => setV(i, { stock: num(e.target.value) })} /></label>
            {f.variants.length > 1 && <button type="button" className="link-btn" onClick={() => set("variants", f.variants.filter((_, k) => k !== i))}>{L("حذف", "Remove")}</button>}
          </div>
        ))}
        <button type="button" className="btn ghost" onClick={() => set("variants", [...f.variants, { sizeMl: 100, concentration: "EDP", price: 0, oldPrice: null, stock: 0 }])}>+ {L("إضافة حجم", "Add size")}</button>
        <p className="muted">{L("ضع «السعر قبل الخصم» لتظهر نسبة الخصم ويدخل المنتج في العروض.", "Fill “Old price” to show a discount tag and list the product under Offers.")}</p>
      </fieldset>

      <fieldset>
        <legend>{L("الصور", "Pictures")}</legend>
        <div className="imgs">
          {f.images.map((src, i) => (
            <figure key={src + i}><img className="thumb" src={src} alt="" /><button type="button" aria-label="Remove" onClick={() => set("images", f.images.filter((_, k) => k !== i))}>✕</button></figure>
          ))}
        </div>
        <label className="field">{L("ارفع صور", "Upload images")}<input type="file" accept="image/*" multiple onChange={(e) => upload(e.target.files)} disabled={uploading} /></label>
        {uploading && <p className="muted">{L("جاري الرفع…", "Uploading…")}</p>}
        <div className="row2">
          <label className="field">{L("أو الصق رابط صورة", "Or paste an image URL")}<input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" /></label>
          <div style={{ alignSelf: "end" }}><button type="button" className="btn ghost" onClick={() => { if (/^(https?:\/\/|\/)/.test(url)) { set("images", [...f.images, url]); setUrl(""); } }}>{L("إضافة الرابط", "Add URL")}</button></div>
        </div>
        <p className="muted">{L("أول صورة هي الصورة الرئيسية.", "The first image is the main one.")}</p>
      </fieldset>

      <fieldset>
        <legend>{L("التوصيل والاسترجاع (اختياري)", "Delivery & returns (optional)")}</legend>
        <p className="muted">{L("لو تركتها فاضية هيظهر النص الافتراضي.", "Leave empty to show the default text.")}</p>
        <label className="field">{L("التوصيل بالعربي", "Delivery (Arabic)")}<textarea rows={2} value={f.deliveryAr} onChange={(e) => set("deliveryAr", e.target.value)} /></label>
        <label className="field">{L("التوصيل بالإنجليزي", "Delivery (English)")}<textarea rows={2} value={f.deliveryEn} onChange={(e) => set("deliveryEn", e.target.value)} /></label>
        <label className="field">{L("الاسترجاع بالعربي", "Returns (Arabic)")}<textarea rows={2} value={f.returnsAr} onChange={(e) => set("returnsAr", e.target.value)} /></label>
        <label className="field">{L("الاسترجاع بالإنجليزي", "Returns (English)")}<textarea rows={2} value={f.returnsEn} onChange={(e) => set("returnsEn", e.target.value)} /></label>
      </fieldset>

      {err && <p className="error" role="alert">{err}</p>}
      <div className="actions"><button className="btn" disabled={busy || uploading}>{productId ? L("حفظ التعديلات", "Save changes") : L("إضافة المنتج", "Add product")}</button></div>
    </form>
  );
}
