# Update v3.2: slogan + social media

Extract over your project and Replace. No packages, no database change. Restart `npm run dev` if it was running.

## New files
src/lib/site.ts            <- put your social accounts here
src/components/SocialLinks.tsx

## Modified files
src/app/[locale]/layout.tsx (footer + per-language meta description)
src/app/[locale]/page.tsx   (hero shows the slogan)
src/components/MobileHeader.tsx (social icons in the mobile menu)
src/lib/i18n.ts (slogan, followUs), src/app/globals.css, README.md

## Delete
nothing

## Do this
Open src/lib/site.ts and fill your Instagram / Facebook / TikTok URLs and WhatsApp number. Empty ones stay hidden.
