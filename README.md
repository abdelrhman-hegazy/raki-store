# Raki Perfume | راقي للعطور

Bilingual (Arabic RTL / English) perfume e-commerce store. Mobile-first. Built with Next.js, Prisma and PostgreSQL.

> ملخص بالعربي: متجر عطور راقي بلغتين، يعمل بـ Next.js وقاعدة بيانات PostgreSQL. فيه حسابات (أدمن وعميل)، لوحة تحكم، إضافة منتجات من الأدمن، بحث وفلاتر، مفضلة، سلة، طلبات بالدفع عند الاستلام، واختبار "اعرف عطرك".

**Status:** pre-launch (MVP). Cash on delivery only. No online payment gateway yet.

---

## Features

**Storefront**
- Mobile: compact header (menu, logo in one line, search icon that opens the search bar, cart) and a fixed bottom bar (Home, Shop, Cart, Favorites, Profile/Login)
- Header (desktop): logo, search bar, cart (with live count), account, favorites, language switch (keeps the current page and filters), category bar (All, Niche, Men's, Women's, Offers, Orders)
- Home, product listing, product page (image gallery, rating, notes, longevity and sillage, sizes, add to cart, buy now, favorites, delivery and returns)
- Search and filters: text (name, description, notes), category, fragrance family, price range, offers only, in stock only, sort (newest, price, rating)
- Cart in the browser and checkout (cash on delivery, guest checkout allowed)
- "Find your scent" quiz: 10 questions, taste profile, match percentage against our products and a reference list of other perfumes
- Brand: burgundy `#5d0018` as accent, near-black `#19171b` and `#252628` as the dominant surfaces, gold `#d29f22` for text

**Accounts**
- Two roles: `CLIENT` (self-registration) and `ADMIN` (created by the seed script)
- Clients: favorites, order history
- Admin: dashboard, product management, order management

**Admin**
- Dashboard: orders, pending, revenue, products, clients, low stock
- Add and edit products: category, names, descriptions, rating, notes, sizes with price, old price and stock, pictures, delivery and returns text
- Orders: change status (cancelling restores stock)

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Database | PostgreSQL (Neon free tier works) |
| ORM | Prisma 5 |
| Auth | Own implementation: `jose` (signed JWT in an httpOnly cookie) + `bcryptjs` |
| Validation | Zod |
| Styling | Plain CSS with logical properties (RTL/LTR without extra code) |
| Fonts | Amiri, Cormorant Garamond, Tajawal (Google Fonts) |
| Images | Cloudinary unsigned upload (optional) or pasted URLs |

---

## Getting started

Requirements: Node.js 20+, a PostgreSQL database.

```bash
npm install
cp .env.example .env        # Windows PowerShell: copy .env.example .env
# edit .env (see below)
npm run db:push             # create tables
npm run db:seed             # admin user + 3 demo products (DEV ONLY, wipes data)
npm run dev                 # http://localhost:3000  (redirects to /ar)
```

Test on your phone: open the **Network** URL printed by `npm run dev` (same Wi-Fi).

### Environment variables

| Name | Required | Notes |
|---|---|---|
| `DATABASE_URL` | yes | Neon: use the pooled `-pooler` connection string for serverless deployments; keep `?sslmode=require`. Prisma defaults to one connection per process and a 20-second pool wait; URL parameters `connection_limit` and `pool_timeout` override these defaults. |
| `AUTH_SECRET` | yes | Signs login cookies. `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | for seed | Credentials of the first admin |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | optional | Enables image upload in the admin form |

Never commit `.env`. It must be listed in `.gitignore` (together with `node_modules` and `.next`).

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build / run |
| `npm run db:push` | Sync `prisma/schema.prisma` to the database |
| `npm run db:seed` | Create admin + demo data. **Wipes products, orders and favorites.** Never run on a live store |
| `npx prisma studio` | Browse the database |

---

## Brand settings

- **Slogan:** `slogan` in `src/lib/i18n.ts` (Arabic and English). Shown in the home hero, the footer and the page meta description.
- **Social links:** edit `src/lib/site.ts` (Instagram, Facebook, TikTok, WhatsApp number). Empty entries are hidden. Icons appear in the footer and in the mobile menu.

---

## Using the admin

1. Log in at `/ar/auth` with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
2. Open `/ar/admin` (also linked in the header for admins).
3. Add a product: Products, then "Add product".
   - Notes format: `عود|Oud, ورد|Rose` (Arabic|English, comma separated).
   - Fill "Old price" to show a discount tag and list the product under Offers.
   - The first picture is the main one.
   - Delivery and returns: leave empty to show the default text from `src/lib/i18n.ts`.
4. Deleting a product that appears in past orders hides it instead of deleting it.

To promote an existing client to admin, change `role` to `ADMIN` in Prisma Studio.

---

## Project structure

```
prisma/
  schema.prisma          data model
  seed.ts                admin + demo data
public/                  logo.png, logo-mark.png
src/
  middleware.ts          redirects / to /ar
  lib/
    auth.ts              sessions, guards (requireUser, requireAdmin, requireAdminApi)
    db.ts                Prisma client
    i18n.ts              Arabic/English strings, money(), pick()
    product.ts           pure helpers (price info, notes parsing, default quiz profiles)
    productSchema.ts     Zod schema for admin product payloads
    recommend.ts, quiz.ts  quiz logic (no framework imports, easy to move to a separate backend)
    cart.ts              browser cart (localStorage) + cart:update event
    favorites.ts         favorite ids for a user
  components/            ProductCard, FavButton, Gallery, AddToCart, AuthForm, ProductForm, ...
  app/
    [locale]/            pages (ar | en)
      admin/             dashboard, products, orders
    api/                 route handlers
```

### Pages (each under `/ar` or `/en`)

`/` home, `/products` (filters), `/products/[slug]`, `/quiz`, `/cart`, `/auth`, `/account`, `/favorites`, `/orders`, `/admin`, `/admin/products`, `/admin/products/new`, `/admin/products/[id]`, `/admin/orders`

### API

| Route | Method | Access | Purpose |
|---|---|---|---|
| `/api/auth/register` | POST | public | Create a CLIENT account and log in |
| `/api/auth/login` | POST | public | Log in |
| `/api/auth/logout` | POST | any | Log out |
| `/api/products` | GET | public | List/filter products (`gender`, `family`, `q`) |
| `/api/orders` | POST | public | Place an order (price taken from the DB, stock decremented in one transaction) |
| `/api/quiz` | POST | public | Quiz answers to matches |
| `/api/favorites` | POST | logged in | Toggle a favorite |
| `/api/admin/products` | POST | admin | Create product |
| `/api/admin/products/[id]` | PUT, DELETE | admin | Update / delete (or hide) product |
| `/api/admin/orders/[id]` | PATCH | admin | Change order status |

### Data model

`User` (role), `Product` (category, rating, images, delivery/returns text, quiz `profile`), `Variant` (size, concentration, price, `oldPrice`, stock), `Note` (top/heart/base), `Favorite`, `Order` + `OrderItem`, `ReferencePerfume` (quiz comparison list, our own estimates), `QuizResult` (anonymous analytics).

Prices are stored in minor units (piasters): 85000 means 850.00.

---

## Security notes

Done:
- Passwords hashed with bcrypt; sessions are signed, httpOnly, SameSite=Lax cookies (Secure in production)
- Admin role is re-checked against the database on every admin page and API call
- Order totals are calculated on the server; the client never sends prices
- Redirect targets (`?next=`) must be same-site paths

Before going live:
- [ ] Add rate limiting to `/api/auth/login` and `/api/auth/register`
- [ ] Upgrade Next.js to the latest patched 15.x (the pinned 15.1.0 has a published security advisory)
- [ ] Set a strong `AUTH_SECRET`, `ADMIN_PASSWORD` and rotate any database password that was ever pasted into chat or logs
- [ ] Confirm `.env` is not in the Git repository
- [ ] Replace default delivery and returns text with your real policy
- [ ] Review local rules for selling and labeling fragrances, and the legal wording used for "inspired by" products (do not name the original brand or perfume in product names or ads)

---

## Updating the code

Changes arrive as zip files that contain only the new and modified files, plus a `CHANGES.md` listing commands to run. Recommended routine:

```bash
git add . && git commit -m "before update"   # restore point
# extract the zip over the project, choose Replace
git status && git diff                       # review what changed
npm install                                  # only if package.json changed
npm run db:push                              # only if prisma/schema.prisma changed
```

Roll back with `git checkout .`.

---

## Roadmap

- [x] Storefront, product pages, cart, cash on delivery checkout
- [x] Burgundy / gold / near-black brand style, mobile-first layout
- [x] "Find your scent" quiz with match percentages
- [x] Header with icons, categories, search
- [x] Accounts (admin, client), favorites, order history
- [x] Admin dashboard, product management, order management
- [x] Search and filters
- [ ] Real product photos (Cloudinary) and brand SVG logo
- [ ] Online payments (Paymob / Fawry for Egypt)
- [ ] Order confirmation by WhatsApp / email
- [ ] Reviews from customers (replace admin-set rating)
- [ ] Guest order tracking
- [ ] Better Arabic search (letter normalization, typo tolerance, Meilisearch)
- [ ] Stock alerts, bundles, gift options, loyalty points
- [ ] Rate limiting and automated tests (Vitest, Playwright)
- [ ] Deployment (free tiers first, upgrade when the business proves itself)

---

## Changelog

**v3.2** Slogan (hero, footer, meta description) and social media links (footer + mobile menu), configured in `src/lib/site.ts`.
**v3.1** Mobile header (menu drawer, search icon, one-line brand, cart) and fixed bottom navigation; product buy bar sits above it.
**v3** Header with icons and category bar; accounts (admin/client); dashboard; admin product form; favorites; order history; search and filters; logo files; `tsconfig` fix (`dom.iterable`).
**v2** Burgundy/gold style applied to the real project; mobile responsive layer (touch targets, 2-column grid, sticky buy bar).
**v1** Next.js + Prisma starter: catalog, cart, COD checkout, bilingual RTL, quiz.
