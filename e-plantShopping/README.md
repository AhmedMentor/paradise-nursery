# e-plantShopping (Paradise Nursery)

**Project name: e-plantShopping**

A dynamic React shopping cart application for an online plant shop, built for
the front-end development course under the project name **e-plantShopping**
(brand name "Paradise Nursery"). It lets users browse houseplants by
category, view details (thumbnail, name, price), add items to a cart, and
manage quantities — all backed by Redux Toolkit for state management.

## Features

- **Landing page** with the Paradise Nursery brand, a background design, and
  a "Get Started" button (`handleGetStartedClick`) that sets `showProductList`
  to `true` and leads into the shop.
- **About Us** panel with company details, accessible from the landing page.
- **Product listing** page with 18 houseplants grouped into 3 categories
  (Aromatic Plants, Air Purifying Plants, Low Maintenance Plants), each with
  a thumbnail, name, and price.
- **Add to Cart** button per plant — disables once added, changes its label
  to "Added to Cart", and updates the cart icon's item count live via
  `calculateTotalQuantity()`.
- **Shopping cart** page showing each item's thumbnail, unit price, quantity
  controls (increase/decrease), per-item subtotal, a remove button, and the
  running total across the whole cart via `calculateTotalAmount()`.
- **Decrement to zero removes the item**: clicking "−" at quantity 1 removes
  the item from the cart instead of leaving it at 0.
- **Checkout** button (shows a "Coming Soon" message) and a **Continue
  Shopping** button back to the product listing.

## Tech stack

- React 18 + Vite
- Redux Toolkit / React-Redux for cart state
- Plain CSS (no UI framework)

## Project structure

```
src/
  App.jsx          Landing page + view switching (Task 4)
  App.css          Landing page background/styles (Task 3)
  AboutUs.jsx       Company details panel (Task 2)
  CartSlice.jsx     Redux slice for the cart (Task 5)
  ProductList.jsx   Product listing page (Task 6)
  CartItem.jsx      Shopping cart page (Task 7)
  productData.js    Plant catalog (name, image, price)
  store.js          Redux store configuration
  utils.js          Currency formatting helper
  assets/plants/    Generated plant thumbnail illustrations (SVG)
```

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`) in your
browser.

## Build

```bash
npm run build
```

Outputs a production build to `dist/`.

## Submitting on GitHub

**Important:** the grading rubric checks the repository name specifically.
Push these files to a GitHub repository named **`e-plantShopping`** — not
`paradise-nursery` — and submit the raw file URLs from *that* repo, matching
the filenames expected by the grading criteria: `README.md`, `AboutUs.jsx`,
`App.css`, `App.jsx`, `CartSlice.jsx`, `ProductList.jsx`, `CartItem.jsx`.

If you already have a `paradise-nursery` repo pushed, either rename it on
GitHub (**Settings → Repository name → `e-plantShopping`**, the old URL will
redirect but grading tools may not resolve it correctly) or push fresh to a
new repo with the correct name using the steps below.

```bash
# from this project folder (after unzipping)
git init
git remote add origin https://github.com/AhmedMentor/e-plantShopping.git
git add .
git commit -m "e-plantShopping submission"
git branch -M main
git push -u origin main
```

Then get each raw file URL for submission, e.g.:
`https://raw.githubusercontent.com/AhmedMentor/e-plantShopping/main/src/AboutUs.jsx`
