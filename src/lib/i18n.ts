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
    findScent: "اعرف عطرك", back: "رجوع", quizResults: "عطورك المناسبة", quizOthers: "عطور أخرى قد تعجبك",
    quizDisclaimer: "النسب تقديرية، مبنية على إجاباتك وعلى ملف نوتات كل عطر في نظامنا، وليست تقييمًا لجودة العطر.",
    quizRetake: "أعد الاختبار", quizError: "حصل خطأ، حاول مرة أخرى.",
    trust1: "خامات مختارة بعناية", trust2: "دفع عند الاستلام", trust3: "تغليف آمن للشحن",
    bandTitle: "مش عارف تختار؟", bandText: "جاوب على 10 أسئلة بسيطة، ونرشّح لك العطور الأقرب لذوقك مع نسبة التطابق.",
    start: "ابدأ الاختبار", footerNote: "عطور مركّبة بعناية. © راقي للعطور",
    // v3
    search: "ابحث عن عطر أو نوتة…", slogan: "العطر لغةٌ لا تُقال، وبصمةٌ لا تُنسى... اكتشف عطرك الذي يشبهك", followUs: "تابعنا", home: "الرئيسية", menu: "القائمة", close: "إغلاق", loginShort: "دخول", allProducts: "كل المنتجات", niche: "نيش", men: "رجالي", women: "حريمي",
    offers: "العروض", orders: "طلباتي", account: "حسابي", favorites: "المفضلة", language: "اللغة",
    login: "تسجيل الدخول", register: "إنشاء حساب", email: "البريد الإلكتروني", password: "كلمة السر", fullName: "الاسم بالكامل",
    logout: "تسجيل الخروج", buyNow: "اشتري الآن", delivery: "التوصيل", returns: "الاسترجاع",
    deliveryDefault: "التوصيل خلال 2 إلى 5 أيام عمل. تكلفة الشحن تظهر عند إتمام الطلب.",
    returnsDefault: "العطور المفتوحة لا تُسترجع حفاظًا على الجودة. المنتج المغلق يمكن استرجاعه خلال 14 يومًا.",
    filters: "فلترة وترتيب", sort: "الترتيب", newest: "الأحدث", priceAsc: "السعر: الأقل أولًا", priceDesc: "السعر: الأعلى أولًا", topRated: "الأعلى تقييمًا",
    minPrice: "أقل سعر", maxPrice: "أعلى سعر", inStockOnly: "المتوفر فقط", offersOnly: "العروض فقط", family: "العائلة العطرية", category: "القسم",
    apply: "تطبيق", reset: "مسح الفلاتر", results: "نتيجة", noResults: "مفيش نتائج. جرّب تغيّر البحث أو الفلاتر.", all: "الكل",
    noOrders: "لا توجد طلبات بعد.", noFavs: "لم تضف أي عطر للمفضلة بعد.", orderNo: "طلب رقم", hello: "أهلًا", adminDash: "لوحة التحكم",
    authError: "البريد أو كلمة السر غير صحيحة.", emailTaken: "هذا البريد مسجل بالفعل.", shortPass: "كلمة السر 8 أحرف على الأقل.",
    haveAccount: "عندي حساب", noAccount: "مستخدم جديد", viewCart: "عرض السلة", role: "نوع الحساب", admin: "مدير", client: "عميل",
    fam: { oud: "عود", floral: "زهري", woody: "خشبي", fresh: "منعش", amber: "عنبري" },
    status: { PENDING: "قيد المراجعة", CONFIRMED: "تم التأكيد", SHIPPED: "تم الشحن", DELIVERED: "تم التسليم", CANCELLED: "ملغي" },
  },
  en: {
    brand: "Raki Perfume", tagline: "Carefully composed scents that last",
    shop: "Shop", cart: "Cart", bestsellers: "Best sellers", add: "Add to cart",
    top: "Top notes", heart: "Heart notes", base: "Base notes",
    longevity: "Longevity", sillage: "Sillage", size: "Size", currency: "EGP",
    empty: "Your cart is empty. Pick a fragrance to start.", name: "Name", phone: "Mobile number",
    city: "City", address: "Full address", placeOrder: "Place order (cash on delivery)",
    total: "Total", orderDone: "We received your order. Order number:", outOfStock: "Out of stock", remove: "Remove",
    findScent: "Find your scent", back: "Back", quizResults: "Your matches", quizOthers: "Other perfumes you may like",
    quizDisclaimer: "Percentages are estimates based on your answers and the note profile of each perfume in our system. They are not a quality rating.",
    quizRetake: "Retake the quiz", quizError: "Something went wrong. Try again.",
    trust1: "Carefully selected ingredients", trust2: "Cash on delivery", trust3: "Safe, secure packaging",
    bandTitle: "Not sure what to pick?", bandText: "Answer 10 short questions and we match you with the closest scents, with a match percentage.",
    start: "Start the quiz", footerNote: "Carefully composed perfumes. © Raki Perfume",
    // v3
    search: "Search a perfume or note…", slogan: "العطر لغةٌ لا تُقال، وبصمةٌ لا تُنسى... اكتشف عطرك الذي يشبهك", followUs: "Follow us", home: "Home", menu: "Menu", close: "Close", loginShort: "Log in", allProducts: "All products", niche: "Niche", men: "Men's", women: "Women's",
    offers: "Offers", orders: "Orders", account: "My account", favorites: "Favorites", language: "Language",
    login: "Log in", register: "Create account", email: "Email", password: "Password", fullName: "Full name",
    logout: "Log out", buyNow: "Buy now", delivery: "Delivery", returns: "Returns",
    deliveryDefault: "Delivery within 2 to 5 working days. Shipping cost is shown at checkout.",
    returnsDefault: "Opened perfumes cannot be returned, to protect quality. Sealed items can be returned within 14 days.",
    filters: "Filter & sort", sort: "Sort by", newest: "Newest", priceAsc: "Price: low to high", priceDesc: "Price: high to low", topRated: "Top rated",
    minPrice: "Min price", maxPrice: "Max price", inStockOnly: "In stock only", offersOnly: "Offers only", family: "Fragrance family", category: "Category",
    apply: "Apply", reset: "Clear filters", results: "results", noResults: "No results. Try changing your search or filters.", all: "All",
    noOrders: "No orders yet.", noFavs: "You haven't added any favorites yet.", orderNo: "Order #", hello: "Hello", adminDash: "Dashboard",
    authError: "Wrong email or password.", emailTaken: "This email is already registered.", shortPass: "Password must be at least 8 characters.",
    haveAccount: "I have an account", noAccount: "New here", viewCart: "View cart", role: "Account type", admin: "Admin", client: "Client",
    fam: { oud: "Oud", floral: "Floral", woody: "Woody", fresh: "Fresh", amber: "Amber" },
    status: { PENDING: "Pending", CONFIRMED: "Confirmed", SHIPPED: "Shipped", DELIVERED: "Delivered", CANCELLED: "Cancelled" },
  },
} as const;
export const t = (l: Locale) => dict[l];
export const pick = (l: Locale, ar: string, en: string) => (l === "ar" ? ar : en);
export const money = (minor: number, l: Locale) =>
  `${(minor / 100).toLocaleString(l === "ar" ? "ar-EG" : "en-US")} ${t(l).currency}`;
