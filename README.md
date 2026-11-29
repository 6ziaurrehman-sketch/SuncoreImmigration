# Suncore Immigration Solutions — Next.js Application

A high-performance, SEO-optimized, pixel-perfect Next.js implementation of the **Suncore Immigration Solutions** website ("Asia to Canada, Done Right").

---

## 🚀 Features & Standard Practices

- **Framework**: Next.js 15 (App Router) with TypeScript & React 19.
- **Design Fidelity**: 100% identical to the provided HTML & CSS design specifications, with responsive mobile menu support.
- **Styling**: Tailwind CSS integration with exact brand design tokens (`--suncore-red`, `--suncore-ink`, `--suncore-soft`, etc.).
- **Typography & Performance**: Zero-CLS local font loading using `next/font/google` with **Plus Jakarta Sans**.
- **Asset Optimization**: High-performance image loading using `next/image` with automatic WebP/AVIF compression.
- **Interactivity**:
  - Auto-rotator and interactive country chips (Pakistan, India, Bangladesh, Sri Lanka, Nepal, Philippines) with active tab highlighting and smooth transitions.
  - Interactive Pathway Finder tool with instant guidance and error handling.
  - Interactive details/accordion for FAQs.
  - Smooth scroll reveal animations powered by `IntersectionObserver`.
  - Floating WhatsApp contact button.
  - Responsive mobile drawer navigation.

---

## 🔍 SEO & Technical Optimization

1. **Metadata & OpenGraph**:
   - Title, description, keywords, canonical URLs, language headers, and theme colors.
   - Comprehensive OpenGraph and Twitter Card social sharing tags.
2. **Structured Data (Schema.org / JSON-LD)**:
   - `LegalService` / `ProfessionalService` Schema covering Calgary Head Office & Lahore Regional Office, contact numbers, founder (Arisha Azib, RCIC), and immigration practice areas.
   - `FAQPage` Schema for Google rich search snippets.
   - `BreadcrumbList` Schema.
3. **Automated Search Crawling**:
   - `robots.ts` (`/robots.txt`) configured for search engine bots.
   - `sitemap.ts` (`/sitemap.xml`) generated dynamically with priority ratings and change frequencies.
4. **Speed & Core Web Vitals**:
   - Static Pre-Rendering (SSG) for instant TTFB (Time to First Byte).
   - Minimal client JavaScript footprint (~110 kB total initial load).

---

## 📁 Project Architecture

```
nextSuncore/
├── public/
│   └── assets/                  # Logos, maple leaf, wave SVGs, goal PNG icons
├── src/
│   ├── app/
│   │   ├── globals.css          # Design system variables, animations & utilities
│   │   ├── layout.tsx           # Root layout, Google font setup & metadata
│   │   ├── page.tsx             # Suncore homepage sections assembly
│   │   ├── robots.ts            # Dynamic robots.txt
│   │   └── sitemap.ts           # Dynamic sitemap.xml
│   ├── components/
│   │   ├── Header.tsx           # Topbar + sticky site navigation + mobile drawer
│   │   ├── Hero.tsx             # Hero with dynamic country chip rotator & leaf SVG
│   │   ├── StatsRibbon.tsx      # 4 core statistic badges
│   │   ├── GoalGrid.tsx         # 6 pathways cards with optimized PNG icons
│   │   ├── AbroadBanner.tsx     # Licensed profession study abroad banner
│   │   ├── HowItWorks.tsx       # 4 steps process + interactive Pathway Finder
│   │   ├── ClientReviews.tsx    # Testimonials with avatar initials
│   │   ├── ConsultantFaq.tsx    # RCIC profile & accordion FAQs
│   │   ├── OfficesContact.tsx   # Calgary & Lahore office cards
│   │   ├── CtaBanner.tsx        # Consultation call-to-action banner
│   │   ├── FloatingWhatsApp.tsx # Fixed corner WhatsApp launcher
│   │   ├── Footer.tsx           # Full footer with CICC disclaimer & quick links
│   │   ├── JsonLd.tsx           # Schema.org structured data script
│   │   └── ScrollReveal.tsx     # IntersectionObserver reveal animations
│   └── data/
│       ├── countries.ts         # Country chip definitions
│       ├── programs.ts          # Pathway program cards data
│       ├── faq.ts               # Frequently asked questions
│       ├── reviews.ts           # Client review records
│       └── offices.ts           # Contact cards data
├── next.config.ts               # Next.js optimization configuration
├── tailwind.config.ts           # Tailwind configuration
└── tsconfig.json                # TypeScript compiler config
```

---

## 💻 Getting Started

### 1. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production
```bash
npm run build
npm run start
```
