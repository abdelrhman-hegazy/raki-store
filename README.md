# Raki Perfume store

Next.js 15 + Prisma + PostgreSQL. Arabic (RTL) and English.

## Run
1. `cp .env.example .env` and set DATABASE_URL (Neon, Supabase, or local Postgres)
2. `npm install`
3. `npm run db:push && npm run db:seed`
4. `npm run dev` then open http://localhost:3000

## Structure
- `prisma/schema.prisma`: Product, Variant, Note, Order, OrderItem
- `src/app/api/products`: list and filter (gender, family, q)
- `src/app/api/orders`: COD checkout, server-side pricing, stock decrement in one transaction
- `src/app/[locale]`: home, product page, cart and checkout
- `src/lib/i18n.ts`: Arabic/English strings

## Quiz
`/ar/quiz`: 10 questions → taste profile (8 axes, 0-5) → match % against our products and `ReferencePerfume` rows. Logic lives in `src/lib/recommend.ts` and `src/lib/quiz.ts` (framework-free). Reference profiles in the seed are our own estimates; edit them.
After pulling this change run `npm run db:push && npm run db:seed` again.

## Next
Admin panel, order tracking, Paymob/Stripe, Meilisearch, filters UI, reviews, Cloudinary images, your SVG logo in `public/`.
# raki-store
