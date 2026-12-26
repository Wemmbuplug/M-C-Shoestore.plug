# M&C Shoe Store

## Run it
Install Node.js 18+, then run `npm install` and `npm start` here. Open http://localhost:3000.

## Edit guide
| To change | Edit |
|---|---|
| Home page text and links | `index.html` |
| Other pages | `pages/` |
| Home look | `styles/index.css` |
| New, Men, Women, Kids, Sale, All shoes | `styles/store.css`, `scripts/store.js` (Sale: `sale.js`) |
| Size guide, delivery and other help pages | `styles/help.css` |
| Bag | `pages/bag.html`, `styles/bag.css`, `scripts/bag.js` |
| Countries and size conversions | `scripts/country.js` |
| Prices and "new" items | `data/products.json` |

- **A product** appears on its own page, `pages/shop.html` and `data/products.json`. Update all of them. Add `"new": true` to feature it on the home page (also add it to `pages/new.html`).
- **Sizes** in the HTML stay as `UK 6`; the site converts them for the visitor.
- **Country** is chosen at sign-up, or with the picker at the bottom of most pages. The default is South Africa.

## Still to fill in before going live
- Placeholders such as `[PRICE]`, `[AMOUNT]`, `[STORE NAME]`, the email, phone and addresses.
- Delivery, returns and privacy text is written for South Africa. Check it before selling elsewhere.
- Payments, password reset, HTTPS and a real database.
