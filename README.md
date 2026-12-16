# KERTERİZ YACHTING

**Luxury Mediterranean Yachting, Maritime Services & Marine Market — Marmaris, Turkey**

[![React](https://img.shields.io/badge/React-19-0B192C?style=flat-square&logo=react&logoColor=B8965A)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-0B192C?style=flat-square&logo=typescript&logoColor=B8965A)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-0B192C?style=flat-square&logo=vite&logoColor=B8965A)](https://vite.dev/)
[![Status](https://img.shields.io/badge/Phase-3%20Completed-B8965A?style=flat-square)](https://github.com/silaaggul/kerteriz-yachting)

> *In Turkish seamanship, **Kerteriz** means compass bearing — taking an exact navigational fix to chart a safe and true course.*

**Kerteriz Yachting** is a bespoke, competition-grade web application crafted for a Marmaris-based luxury yachting house. It brings together Mediterranean yacht charter, shipyard-grade yacht maintenance and refit, maritime consultancy, and an online Marine Market within a cohesive, editorial visual identity.

---

## Project Purpose

The goal of this project is to deliver an international-caliber luxury yachting digital experience free from generic templates, excessive UI chrome, or unnecessary third-party bloat. Every layout, typographic proportion, and interaction is engineered to reflect the quiet prestige of Marmaris's maritime heritage — combining deep Aegean navy (`#07111E`), warm alabaster (`#FAF8F4`), Mediterranean limestone sand (`#EFE8DC`), and measured champagne gold (`#B8965A`) accents.

---

## Tech Stack

The project is intentionally lean, fast, and maintainable with zero unnecessary runtime dependencies:

| Layer | Technology |
| :--- | :--- |
| **UI Framework** | React 19 (`react`, `react-dom`) |
| **Language** | TypeScript 5.7 (strict mode enabled) |
| **Build Tool & Dev Server** | Vite 6 (`@vitejs/plugin-react`) |
| **Styling Architecture** | Modular CSS with centralized design tokens (`src/styles/tokens.css`, `src/styles/global.css`) |
| **Typography** | `Cormorant Garamond` (editorial display serif) & `Plus Jakarta Sans` (clean geometric sans) |
| **Routing & State** | Zero-dependency HTML5 History API navigation + React Context (`CartContext`) with `localStorage` persistence |
| **Visual Assets** | Locally hosted high-resolution editorial yacht, Marmaris bay, and marine equipment photography (`public/images/`) |

*No backend server, external database, or live payment gateway is used in the current frontend phases.*

---

## Current Features

### Phase 1 — Editorial Homepage
- **Adaptive Navigation Bar & Mobile Drawer:** Scroll-aware transparent-to-navy header with active section tracking, live cart item indicator, and a full-height architectural mobile menu drawer with Marmaris coordinates and direct concierge contact.
- **Full-Screen Mediterranean Hero:** High-impact Marmaris turquoise bay yacht visual, editorial serif typography, primary CTAs, and nautical telemetry bar.
- **Brand Heritage (`Hakkımızda`):** Storytelling rooted in Marmaris seamanship and key operational metrics.
- **Charter Fleet Showcase (`Yat Kiralama`):** Curated luxury motor yacht, bespoke Turkish gulet, and sport flybridge showcase with specifications, interactive technical dossier side-sheet (`DetailModal`), and pre-filled charter inquiry flow.
- **Core Services (`Hizmetlerimiz`):** Alternating deep-navy editorial presentation for *Yat Kiralama*, *Yat Bakım ve Onarım*, and *Denizcilik Danışmanlığı*.
- **Marine Market Preview:** Curated homepage preview linked directly to the full Market catalog and individual product pages.
- **Why Kerteriz Yachting & Marmaris Destination:** Four compass-bearing brand pillars paired with Marmaris anchorage coordinates and nautical mile routes (*Bozburun, Selimiye, Kumlubük, Göcek*).
- **Concierge Contact & Footer:** Interactive inquiry form with dynamic service/message pre-fill, validation, confirmation state, and structured maritime footer.

### Phase 2 — Marine Market, Product Detail Page & Cart State Foundation
- **Dedicated Marine Market (`/market`):**
  - 10 curated marine products organized across **5 categories**: *Güverte ekipmanları*, *Navigasyon ürünleri*, *Güvenlik ekipmanları*, *Tekne bakım ürünleri*, and *Aksesuarlar*.
  - Interactive **category filtering** with live per-category product counts.
  - Real-time **product search** across product titles, codes, categories, specifications, and descriptions.
  - Multi-option **sorting** (Featured, Price: Low to High, Price: High to Low, Name: A–Z).
  - One-click **Add to Cart** actions on every product card with live visual feedback and per-item cart badges.
- **Dedicated Product Detail View (`/market/:slug`):**
  - Large high-resolution product showcase, breadcrumb navigation, and Marmaris delivery/technical assurance block.
  - Full description, key highlights checklist, and structured technical specifications table.
  - Interactive **quantity stepper** (`−` / `+`) with dynamic subtotal preview on the Add to Cart CTA.
  - **Related Products** section for seamless catalog discovery.
- **Cart State Foundation (`CartContext`):**
  - Persistent cart state (`addItem`, `removeItem`, `updateQuantity`, `clearCart`, `totalItems`, `subtotal`, `getItemQuantity`) backed by `localStorage`.
  - Real-time navbar cart counter and non-intrusive toast confirmation banner, cleanly architected for the upcoming Phase 3 full cart & checkout UI.

### Phase 3 — Shopping Cart Page & Demo Order Flow
- **Dedicated Shopping Cart Page (`/cart`):**
  - Accessible directly from the navbar cart indicator, Marine Market summary panel, and add-to-cart toast notifications.
  - Displays cart items with product thumbnails, category tags, SKU codes, unit prices, per-line subtotals, interactive **quantity steppers** (`−` / `+`), individual **remove item** controls, and a **Clear Cart** action.
  - Refined **empty cart state** with direct navigation back to the Marine Market or Homepage.
  - Full **`localStorage` persistence** across page reloads.
- **Order Summary & Demo Checkout Experience:**
  - Sticky order summary displaying total item count, subtotal, sample shipping/marina delivery calculation (free insured shipping threshold over `₺15.000`), and grand total.
  - Validated demo checkout form (*Full Name, Email, Phone, Delivery / Marina Address*) with clear Turkish field-level validation.
  - Upon completion, generates a sample order reference number (`KRZ-YYYY-XXXX`), clears the cart, and presents an editorial **Demo Order Confirmation** view with a transparent notice that no real payment or backend submission occurs.

---

## Project Structure

```text
kerteriz-yachting/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
├── public/
│   ├── favicon.svg
│   └── images/                      # Locally hosted editorial & studio photography
└── src/
    ├── main.tsx                     # Application entry point
    ├── App.tsx                      # Client-side routing & root layout orchestration
    ├── context/
    │   └── CartContext.tsx          # Persistent shopping cart state management
    ├── types/
    │   └── yachting.ts              # Shared TypeScript interfaces & types
    ├── data/
    │   ├── navigation.ts            # Brand metadata, coordinates, nav & social links
    │   ├── yachts.ts                # Charter fleet dataset
    │   ├── services.ts              # Core maritime services dataset
    │   ├── marmaris.ts              # Brand pillars & Marmaris anchorage routes
    │   ├── marketCatalog.ts         # Full 5-category Marine Market catalog & helpers
    │   └── marketPreview.ts         # Homepage featured market selection
    ├── styles/
    │   ├── tokens.css               # Color palette, typography, spacing & motion tokens
    │   └── global.css               # Base reset, editorial utilities & button system
    ├── pages/
    │   ├── MarketPage.tsx           # Full Marine Market catalog with search/filter/sort
    │   ├── MarketPage.css
    │   ├── ProductDetailPage.tsx    # Individual product detail & related items view
    │   ├── ProductDetailPage.css
    │   ├── CartPage.tsx             # Shopping cart, order summary & demo confirmation
    │   └── CartPage.css
    └── components/
        ├── layout/
        │   ├── Navbar.tsx / .css    # Sticky header, cart badge & mobile drawer
        │   └── Footer.tsx / .css    # Multi-column maritime footer
        ├── market/
        │   ├── MarketProductCard.tsx / .css
        │   └── CartToast.tsx / .css
        ├── sections/
        │   ├── HeroSection.tsx / .css
        │   ├── BrandIntroSection.tsx / .css
        │   ├── YachtCharterSection.tsx / .css
        │   ├── ServicesSection.tsx / .css
        │   ├── MarketPreviewSection.tsx / .css
        │   ├── WhyKerterizSection.tsx / .css
        │   ├── MarmarisSection.tsx / .css
        │   └── ContactSection.tsx / .css
        └── ui/
            ├── BrandLogo.tsx / .css
            ├── SectionHeader.tsx / .css
            ├── DetailModal.tsx / .css
            └── Icons.tsx
```

---

## Getting Started

### Prerequisites
- **Node.js** `18+` (tested on Node.js `v26.14.0`)
- **npm** `9+`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/silaaggul/kerteriz-yachting.git
cd kerteriz-yachting

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

The application will be available locally at `http://localhost:5173/`.

### Production Build & Preview

```bash
# Run TypeScript type checking and build the production bundle
npm run build

# Preview the compiled production build locally
npm run preview
```

---

## Development Roadmap

- [x] **Phase 1 — Homepage & Brand Design System:** Full luxury homepage, editorial typography, custom SVG brand mark, charter fleet showcase, services, Marmaris destination narrative, and concierge inquiry form.
- [x] **Phase 2 — Marine Market & Product Detail Pages:** Complete 5-category Marine Market catalog, live search, category filtering, price/name sorting, dedicated product detail pages with quantity selection and related products, plus persistent `CartContext` state management.
- [x] **Phase 3 — Shopping Cart Experience & Order Flow:** Dedicated `/cart` page with quantity controls, item removal, clear cart, empty state, sticky order summary with sample shipping logic, validated demo checkout form, and sample order confirmation screen backed by `CartContext` and `localStorage`.

---

## Responsive Design

Every view — Homepage, Marine Market, and Product Detail — is individually engineered and verified across three primary breakpoints with zero horizontal overflow:

- **Desktop (`1440px+`):** Multi-column architectural grids, split editorial headers, sticky product imagery, and full desktop navigation.
- **Tablet (`768px – 1080px`):** Balanced 2-column fleet/product grids, stacked hero telemetry, and touch-friendly filter controls.
- **Mobile (`390px – 640px`):** Purpose-built single-column reading flow, full-height dark-navy navigation drawer, full-width CTAs, and ergonomic quantity controls.

---

## Sample Products & Content Notice

All yacht listings, daily charter rates, Marine Market products, SKU codes, and prices displayed in this repository are **curated sample data** created for design showcase and frontend architecture purposes. No real e-commerce transactions, backend APIs, or payment processing occur in the current version.

---

## Screenshots

> *You can place exported desktop and mobile captures in a `docs/screenshots/` folder and link them below.*

| View | Preview |
| :--- | :--- |
| **Homepage — Hero & Navigation** | `docs/screenshots/homepage-hero.png` *(Add screenshot)* |
| **Marine Market — Catalog & Filters** | `docs/screenshots/market-catalog.png` *(Add screenshot)* |
| **Product Detail — Specifications & Add to Cart** | `docs/screenshots/product-detail.png` *(Add screenshot)* |
| **Mobile Experience — Navigation Drawer & Responsive Grid** | `docs/screenshots/mobile-view.png` *(Add screenshot)* |

---

