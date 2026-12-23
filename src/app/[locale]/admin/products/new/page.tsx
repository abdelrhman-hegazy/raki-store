import ProductForm, { emptyProduct } from "@/components/ProductForm";
import { Locale, pick } from "@/lib/i18n";

export default async function NewProduct({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <>
      <h1 className="display" style={{ marginBlockEnd: "1.25rem" }}>{pick(locale, "إضافة منتج", "Add product")}</h1>
      <ProductForm locale={locale} initial={emptyProduct} />
    </>
  );
}
