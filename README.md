# Mizu Ladder — vertex-mizo-website

A complete, production-structured e-commerce website for Mizu Ladder — premium aluminium, kitchen,
hybrid and railing ladders plus iron boards. Built with TanStack Start (React), TanStack Router,
Tailwind CSS v4 and shadcn/ui.

## Getting Started

```bash
bun install       # or npm install
bun dev           # or npm run dev  — starts the dev server
bun run build     # or npm run build — production build
```

## What's included

- **Full multi-page storefront**: Home, Shop, Category, Product Details, About, Catalogue,
  Dealers/Bulk Enquiry, Contact, Cart, Wishlist, FAQs, Privacy Policy, Terms
- **Sticky header** with a categories mega-menu, live product search, wishlist and cart badges,
  and a mobile slide-out menu
- **Cart & wishlist** backed by React context + localStorage (`src/lib/store.tsx`) — no backend
  required; the cart checks out via a pre-filled WhatsApp message since there are no live prices
  for every SKU
- **Product browser** with category filters, price range and sorting, used on both the Shop page
  and every category page
- **42 real products** in `src/data/catalog.ts`, sourced directly from the current Mizu Ladder product
  catalogue — real SKUs (e.g. `LD PL-06`), dimensions, load ratings and prices. The three
  "Coming Soon" products (Steel Ladder, Cloth Stand, Cloth Stand Tower) reflect the Upcoming
  Products page of the same catalogue.
- **Catalogue page** with a zoomable page gallery plus a PDF rebuilt in Mizu Ladder's own branding
  (`public/downloads/mizu-ladder-catalogue.pdf`)
- **Mizu Ladder orange design system** (`src/styles.css`) — the OKLCH primary color is derived directly
  from the Mizu Ladder logo's orange (`#F5720A`)

## Project structure

```
src/
  assets/           Logo, product photos, hero/category banners, catalogue page images
  components/
    site/           Header, Footer, HeroSlider, ProductCard, ProductBrowser, Crumbs, etc.
    ui/             shadcn/ui primitives
  data/catalog.ts   All product & category data — the single source of truth for the storefront
  lib/store.tsx     Cart & wishlist context (localStorage-backed)
  routes/           One file per page (TanStack Router file-based routing)
public/
  downloads/        mizo-catalogue.pdf
  favicon.ico, favicon-192.png, favicon-512.png, apple-touch-icon.png
```

## Notes

- This is an **enquiry-based** storefront: the cart sends an order enquiry via WhatsApp rather
  than processing payment. Wire it up to a real payment gateway if you need live checkout.
- Update `hello@mizuladder.in` / `www.mizuladder.in` in `Header.tsx`, `Footer.tsx` and `contact.tsx` once your
  real domain is live.
- All product facts (load ratings, dimensions, catalogue numbers) come from the Mizu Ladder catalogue —
  update `src/data/catalog.ts` if the catalogue changes.
