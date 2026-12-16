---
name: add-to-shop
description: Put a finished Mom mode product on the withmommode.com shop page with its price and Stripe payment link, then go live after Reeya approves. Use when she says "add it to the shop", "put it up for sale" or "launch it".
---

# Add a product to the shop

Read `CLAUDE.md` first. Pushing to `main` makes the site live, so nothing goes live without Reeya's clear yes.

## 1. Get the shop page
- The shop is `shop/index.html`. If it isn't on `main` yet, it's on the `shop-draft` branch:
  merge that into your working branch first. Make sure `index.html` has the "Shop" button in `LINKS`.

## 2. Set up the payment (paid products)
- Ask Reeya: is her Stripe account set up and payouts connected? If not, she does that herself.
  Never enter bank details, ID numbers or passwords.
- With her yes on product name and price, create the product and a **Payment Link** in Stripe
  (Stripe dashboard in the browser, or a Stripe connector if one is connected):
  - Enable cards and PromptPay.
  - After payment: deliver the file (download link) or redirect to a thank-you page
    `withmommode.com/thanks/<product-slug>/` that has the download.
- Test it in Stripe **test mode** first and show Reeya the result.
- Free products: link straight to the product page or the email-signup page instead.

## 3. Add the slide
In `shop/index.html`, add an entry to the `PRODUCTS` list (or fill in the existing "coming soon" one):
`title`, `type`, `price` ("฿199" / "$9" / "Free"), `word` or `image` (cover in `shop/img/`),
`desc`, `descTh`, `url` (the payment link), and `feature:true` if it's the main product.
Put the newest or main product first.

## 4. Check, then ask before going live
- Serve the site locally, look at it at phone width (about 400px wide), swipe through every slide,
  and tap the button to confirm the link opens the right checkout.
- Show Reeya a screenshot and ask: "Ready to make this live on withmommode.com?"
- Only after a clear yes: commit with a clear message and push to `main`. Then open the live page
  and check it once more (GitHub Pages can take a minute or two).

## 5. Launch kit
Give Reeya: the shop link, the product's direct link, and 3 short launch captions (Thai-first, with an
English line) for Instagram and TikTok.
