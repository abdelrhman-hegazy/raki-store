export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

const dict = {
  ar: {
    brand: "راقي للعطور", tagline: "عطور مركّبة بعناية، بنوتات تدوم",
    shop: "تسوق", cart: "السلة", bestsellers: "الأكثر طلبًا", add: "أضف إلى السلة",
    top: "نوتات الافتتاح", heart: "نوتات القلب", base: "نوتات القاعدة",
    longevity: "الثبات", sillage: "الفوحان", size: "الحجم", currency: "ج.م",
    empty: "السلة فارغة. اختر عطرًا للبدء.", name: "الاسم", phone: "رقم الموبايل",
    city: "المدينة", address: "العنوان بالتفصيل", placeOrder: "تأكيد الطلب (الدفع عند الاستلام)",
    total: "الإجمالي", orderDone: "تم استلام طلبك. رقم الطلب:", outOfStock: "غير متوفر", remove: "حذف",
    findScent: "اعرف عطرك", trust1: "خامات مختارة بعناية", trust2: "دفع عند الاستلام", trust3: "تغليف آمن للشحن", bandTitle: "مش عارف تختار؟", bandText: "جاوب على 10 أسئلة بسيطة، ونرشّح لك العطور الأقرب لذوقك مع نسبة التطابق.", start: "ابدأ الاختبار", footerNote: "عطور مركّبة بعناية. © راقي للعطور", back: "رجوع", quizResults: "عطورك المناسبة", quizOthers: "عطور أخرى قد تعجبك",
    quizDisclaimer: "النسب تقديرية، مبنية على إجاباتك وعلى ملف نوتات كل عطر في نظامنا، وليست تقييمًا لجودة العطر.",
    quizRetake: "أعد الاختبار", quizError: "حصل خطأ، حاول مرة أخرى.",
  },
  en: {
    brand: "Raki Perfume", tagline: "Carefully composed scents that last",
    shop: "Shop", cart: "Cart", bestsellers: "Best sellers", add: "Add to cart",
    top: "Top notes", heart: "Heart notes", base: "Base notes",
    longevity: "Longevity", sillage: "Sillage", size: "Size", currency: "EGP",
    empty: "Your cart is empty. Pick a fragrance to start.", name: "Name", phone: "Mobile number",
    city: "City", address: "Full address", placeOrder: "Place order (cash on delivery)",
    total: "Total", orderDone: "We received your order. Order number:", outOfStock: "Out of stock", remove: "Remove",
    findScent: "Find your scent", trust1: "Carefully selected ingredients", trust2: "Cash on delivery", trust3: "Safe, secure packaging", bandTitle: "Not sure what to pick?", bandText: "Answer 10 short questions and we match you with the closest scents, with a match percentage.", start: "Start the quiz", footerNote: "Carefully composed perfumes. © Raki Perfume", back: "Back", quizResults: "Your matches", quizOthers: "Other perfumes you may like",
    quizDisclaimer: "Percentages are estimates based on your answers and the note profile of each perfume in our system. They are not a quality rating.",
    quizRetake: "Retake the quiz", quizError: "Something went wrong. Try again.",
  },
} as const;
export const t = (l: Locale) => dict[l];
export const pick = (l: Locale, ar: string, en: string) => (l === "ar" ? ar : en);
export const money = (minor: number, l: Locale) =>
  `${(minor / 100).toLocaleString(l === "ar" ? "ar-EG" : "en-US")} ${t(l).currency}`;
