# Mom mode (Mommode)

Reeya's brand: simple marketing + AI tips for busy small business owners, run by a mom who
spent years in sales & marketing. Website: https://withmommode.com (this repo, GitHub Pages).
Instagram / TikTok: @withmommode. Contact: withmommode@gmail.com.

## The idea behind everything
- Mom mode helps business owners **save time**.
- Make everything **easy and simple** for low-tech, busy owners. If it needs a tutorial, simplify it.
- Education first, selling second. Never pushy.

## Audience
- Small business owners, especially mom business owners (but don't say "mom business owners" in copy).
- Thai sellers (content is Thai-first) and English-speaking clients (they pay more for services).
- Bilingual copy: Thai and English lines serve different readers, so **don't translate word for word**.

## Products
- Digital products: prompt packs, templates, mini web apps (like the Promo Calendar 2027 at
  /promo-calendar2027/, a separate repo `mommode/promo-calendar2027`).
- Prompts are written in **English** (AI is more accurate); instructions are in **Thai**, written for
  low-tech users, showing exactly which words to change.
- Real usefulness beats "download and read". Prefer things people can use right away on a phone.

## Brand look
- Colours: pastel blue `#C3DCEB` (tints `#e2edf4`, `#8fb7d1`, page `#edf3f8`) and old burgundy `#3E2A2A`
  (`#55393a`). **No white, cream or yellow.** One or two colours per design.
- Fonts: Vidaloka (English titles), Gluten (playful accents), Prompt (body + all Thai text).
- Style: minimalist, clean, a little luxury, playful accents. Realistic photos, never obviously AI.
- Instagram carousels: lifestyle photo on the first slide only, then plain blue slides with text.
- Designs that Reeya will edit herself are made in **Canva**.

## Words
- Write "business", never "biz". Avoid "แม่ค้า" in brand copy (use e.g. "ขายของ").
- Don't promise posting "every day". No "building from zero" journey angle.

## Site
- `index.html`: link-in-bio page. Buttons live in the `LINKS` list near the bottom.
- `shop/index.html`: shop page (swipe carousel). Products live in the `PRODUCTS` list.
  It may still be on the `shop-draft` branch until Reeya launches it.
- Pushing to `main` makes changes **live**. Always show Reeya and get a clear yes first.

## Money and accounts
- Payments: Stripe (works in Thailand, supports PromptPay); her company is the business.
- Never type bank details, ID numbers or passwords. Reeya does sign-ups and payouts herself.
- Prices, product creation in Stripe and going live always need Reeya's yes.

## How we work
1. `/product-ideas`: research workflow, returns ranked ideas. Reeya picks one.
2. `make-product` skill: builds the chosen product in the brand style. Reeya reviews.
3. `add-to-shop` skill: adds it to the shop with its payment link, after Reeya says go.
