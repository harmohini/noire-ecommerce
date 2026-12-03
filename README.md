# NOIRÉ | Premium E-commerce Store

![React](https://img.shields.io/badge/React-19-171717?style=flat-square&logo=react&logoColor=F7F5F0)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-171717?style=flat-square&logo=typescript&logoColor=F7F5F0)
![Vite](https://img.shields.io/badge/Vite-6-171717?style=flat-square&logo=vite&logoColor=F7F5F0)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-171717?style=flat-square&logo=tailwindcss&logoColor=F7F5F0)
![React Router](https://img.shields.io/badge/React_Router-7-171717?style=flat-square&logo=reactrouter&logoColor=F7F5F0)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-171717?style=flat-square&logo=framer&logoColor=F7F5F0)

---

## Live Demo

Explore the deployed **NOIRÉ** e-commerce storefront online—browse all 50 curated products across 6 departments, test live search, collection filters, sorting, product detail galleries, wishlist saving, and the interactive shopping bag experience:

**[Visit NOIRÉ Live Website](https://noire-ecommerce-six.vercel.app/)**

---

## Project Overview

**NOIRÉ** is a fictional luxury fashion and lifestyle e-commerce storefront designed with an editorial, quiet-luxury aesthetic. Inspired by international design studios and minimalist fashion houses, the application pairs generous whitespace and large-format photography with disciplined typography (`Cormorant Garamond` serif headings and `Inter` body text) over a warm ivory (`#F7F5F0`), charcoal (`#171717`), muted taupe (`#6E6A63`), dark olive (`#4A4E3B`), and muted bronze (`#8B7355`) palette.

> **Storefront Scope Note:** This project is a frontend e-commerce application powered by local static catalog data and browser `localStorage` persistence. No live backend database or payment gateway is connected; checkout actions display an explicit preview notice rather than processing real charges.

---

## Key Features

- **Editorial Responsive Homepage**:
  - Rotating announcement bar featuring complimentary shipping above `$150`.
  - Sticky navigation with scroll-aware elevation, active route indicator, live bag item count, and saved-items indicator dot.
  - Full-width hero showcase with dual CTAs (`Explore Collection` and `Discover Our Story`).
  - **Featured Collections** grid covering all 6 departments with live item counts.
  - Distinct, non-overlapping product sections for **Bestsellers**, **New Arrivals**, **Trending Pieces**, and **Recommended For You**, alongside a dark-olive seasonal promotional banner, **Brand Story** (*"Less, but better."*), **Client Notes**, validated **Newsletter** signup, and a multi-column **Footer**.
- **50-Product Catalogue Across 6 Departments**:
  - **Clothing** (12 products)
  - **Bags** (8 products)
  - **Footwear** (8 products)
  - **Accessories** (8 products)
  - **Home & Lifestyle** (7 products, with `/collections/essentials` preserved as a route alias)
  - **Jewellery** (7 products)
  - Every product includes a unique `id`, `sku`, `slug`, category, subtitle, description, price (with `compareAtPrice` and `Seasonal Archive` / `New` / `Limited` badges where applicable), primary and hover/gallery images, category-specific size options, interactive color variants, and inventory counts.
- **Collection Filtering, Search & Sorting**:
  - Functional desktop sidebar and collapsible mobile filter panel supporting keyword/SKU search, size/variant pills, color-tone swatches, and price-range brackets (`Under $250`, `$250 – $600`, `$600+`).
  - Working sort controls (`Featured`, `Newest Arrivals`, `Price: Low to High`, `Price: High to Low`), removable active filter chips, and an empty-results reset state.
  - Full-width `SearchOverlay` accessible from the header for live filtering across product names, materials, colors, categories, and SKUs.
- **Product Detail Pages (`/product/:slug`)**:
  - Multi-image thumbnail gallery with smooth transitions, SKU and live studio inventory count, interactive color swatch and size selectors, an interactive **Size Guide** modal, quantity controls, **Add to Bag**, wishlist toggle, collapsible Construction/Materials/Shipping accordions, verified review lists on reviewed items, and category-prioritized **Related Pieces**.
- **Shopping Cart & Wishlist**:
  - Slide-over `BagDrawer` and full two-column `/cart` page featuring a `$150` complimentary shipping progress meter, quantity increment/decrement, item removal, persisted packaging/gift note, and `localStorage` persistence.
  - Synced Wishlist (`savedIds`) across product cards, product detail pages, and the slide-over `AccountDrawer`.
- **Responsive Mobile Navigation**:
  - Slide-out mobile menu drawer with direct department links, story/care pages, bag summary count, and client account drawer access.

---

## Technology Stack

Verified directly from [package.json](./package.json) and [vite.config.ts](./vite.config.ts):

| Technology | Version | Purpose |
| --- | --- | --- |
| **React** & **React DOM** | `^19.0.0` | Component-driven UI & client rendering |
| **TypeScript** | `~5.7.2` | Strict static typing across catalog, cart, and UI components |
| **Vite** | `^6.1.0` | Fast local dev server & production bundling |
| **Tailwind CSS** & `@tailwindcss/vite` | `^4.0.0` | Design tokens (`@theme`) and responsive utility styling |
| **React Router (`react-router-dom`)** | `^7.1.0` | Client-side routing (`/`, `/collections/:category`, `/product/:slug`, `/cart`, `/story`, `/care`) |
| **Framer Motion** | `^12.0.0` | Subtle page transitions, drawers, scroll reveals, and reduced-motion support |
| **Lucide React** | `^0.475.0` | Minimalist stroke iconography |

---

## Project Structure

```text
Noire/
├── index.html                  # HTML entry point & Google Fonts (Cormorant Garamond, Inter)
├── package.json                # Dependencies and npm scripts (dev, build, preview)
├── tsconfig.json               # TypeScript project references
├── tsconfig.app.json           # Strict TypeScript compiler configuration for src/
├── tsconfig.node.json          # TypeScript configuration for Vite config
├── vite.config.ts              # Vite + React + Tailwind CSS v4 plugin setup
├── .gitignore                  # Excludes node_modules, dist, env files, and secrets
├── public/
│   └── images/
│       ├── *.jpg               # Editorial hero, campaign, category, and core studio images
│       └── catalog/*.jpg       # Curated local product photography for the expanded 50-SKU archive
└── src/
    ├── App.tsx                 # Route definitions & Framer Motion reduced-motion config
    ├── main.tsx                # React root mount
    ├── index.css               # Tailwind v4 import & NOIRÉ color/typography theme tokens
    ├── types/
    │   └── index.ts            # TypeScript interfaces (Product, CartItem, CategoryInfo, etc.)
    ├── data/
    │   └── products.ts         # 50-product catalog, 6 categories, and client perspectives
    ├── context/
    │   └── CartContext.tsx     # Shopping bag, wishlist, order note & drawer state (localStorage)
    ├── components/
    │   ├── AccountDrawer.tsx   # Client sign-in preview & synced saved pieces drawer
    │   ├── AnnouncementBar.tsx # Rotating top editorial announcements
    │   ├── BagDrawer.tsx       # Slide-over shopping bag with shipping meter & checkout preview
    │   ├── Footer.tsx          # Multi-column footer with department links & newsletter
    │   ├── Layout.tsx          # Shared page shell, animated route transitions & drawers
    │   ├── Navbar.tsx          # Sticky desktop header & slide-out mobile drawer
    │   ├── NewsletterSection.tsx # Validated newsletter subscription form & section
    │   ├── ProductCard.tsx     # Hover-crossfade card, color swatches, wishlist & quick-add
    │   └── SearchOverlay.tsx   # Full-width live catalog & SKU search modal
    └── pages/
        ├── HomePage.tsx        # Editorial homepage (Hero, 6 Collections, Bestsellers, New, Trending, Recommended)
        ├── CollectionsPage.tsx # Shop & archive view with functional filters & sorting
        ├── ProductDetailPage.tsx # Multi-image PDP, variant selectors, size guide & related items
        ├── CartPage.tsx        # Full two-column shopping bag & order summary view
        ├── StoryPage.tsx       # Brand philosophy, materials & atelier appointment request form
        └── CarePage.tsx        # Shipping, returns, sizing, garment care & concierge inquiry form
```

---

## Installation Instructions

### Prerequisites
- **Node.js** `v18+` (developed and verified on `v22.19.0`)
- **npm** (`10.x` or compatible)

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/harmohini/noire-ecommerce.git
cd noire-ecommerce

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Vite will start a local development server (typically at `http://localhost:5173/`).

### Other Scripts

```bash
# Typecheck and create an optimized production build in dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Environment Variables

This application currently runs entirely client-side with local product data and `localStorage` persistence, so **no environment variables or `.env` files are required** to run or build the project locally.

If you connect a backend API, CMS, or payment provider in the future, use Vite's `VITE_` prefix in a local `.env.local` file (already excluded by `.gitignore`) and never commit real credentials:

```env
# Optional future integration variables (not required for current storefront)
VITE_STOREFRONT_API_URL=
VITE_PAYMENT_PUBLISHABLE_KEY=
VITE_ANALYTICS_ID=
```

---

## Deployment

### Deploying to Vercel

1. Push your repository to GitHub (`https://github.com/harmohini/noire-ecommerce.git`).
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import the `noire-ecommerce` repository.
4. Confirm the build settings (Vercel detects Vite automatically):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.

> **SPA Routing Note:** Because the app uses `BrowserRouter` from `react-router-dom`, configure a catch-all rewrite to `/index.html` in Vercel (e.g., via `vercel.json`) if users will directly load nested routes such as `/collections/clothing` or `/product/atelier-double-faced-coat`.

---

## Screenshots

Add rendered screenshots of the storefront below once captured from your local or deployed build:

### Desktop — Homepage & Editorial Hero
<!-- Replace this comment with your homepage screenshot: ![NOIRÉ Homepage](path-to-your-screenshot) -->
_Screenshot placeholder — Desktop Homepage (`1440px`)_

### Collections & Filtering
<!-- Replace this comment with your collections page screenshot: ![NOIRÉ Collections](path-to-your-screenshot) -->
_Screenshot placeholder — Collections Archive & Filters_

### Product Detail & Shopping Bag
<!-- Replace this comment with your product detail / bag drawer screenshot: ![NOIRÉ Product Detail](path-to-your-screenshot) -->
_Screenshot placeholder — Product Detail Page & Slide-Over Bag Drawer_

### Mobile Experience
<!-- Replace this comment with your mobile screenshot: ![NOIRÉ Mobile View](path-to-your-screenshot) -->
_Screenshot placeholder — Mobile Storefront & Navigation Drawer (`375px`)_

---

## Future Improvements

- **Live Payment & Order Integration**: Connect Stripe Checkout or Shopify Storefront API to replace the storefront checkout preview with real payment processing and order confirmation webhooks.
- **Headless CMS & Inventory Sync**: Move static catalog data from `src/data/products.ts` into a headless CMS (such as Sanity or Contentful) with real-time stock updates.
- **Persistent Client Accounts**: Replace local email-only account preview with full authentication (OAuth / magic links), saved addresses, and order history.
- **Automated End-to-End Testing & Code Splitting**: Add Playwright tests for cart, filter, and search flows, and split routes with `React.lazy` to reduce initial bundle size.

---

## License

This repository is marked `"private": true` in [package.json](./package.json) and **no open-source license has been selected**. All brand assets, copy, and source code remain proprietary unless a license file (`LICENSE`) is explicitly added by the repository owner.

