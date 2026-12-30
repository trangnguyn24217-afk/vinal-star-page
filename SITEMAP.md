# VINALSTAR BRAND HUB — UPDATED SITEMAP & SEO ARCHITECTURE

**Canonical Origin:** `https://vinalauto.vn`  
**Language:** Vietnamese (`vi-VN`)  
**Total Indexed XML Sitemap URLs:** 36 verified public routes (Admin & API strictly excluded via `robots.txt` and `noindex, nofollow`).

---

## 1. Public Information Architecture (6 Core Platforms)

```text
/                                              [Home — Brand Hero, Quick Access Utility Strip, Ecosystem]
├── A. BRAND PLATFORM
│   ├── /gioi-thieu                            [Brand Story, Mission/Vision, Philosophy, Values, Corporate Profile]
│   └── /gioi-thieu#media-center               [Brand Media Center — Logos, Studio Packs, Color Tokens, PDFs]
│
├── B. PRODUCT PLATFORM
│   ├── /san-pham                              [Catalog — Category + Material + Search Filters + Compare Tool]
│   ├── /san-pham/gat-mua-aeroglide            [SKU: VN-GMTM — Flat Beam 14 mm Spring Steel + Graphite Nano]
│   ├── /san-pham/gat-mua-three-glide          [SKU: VN-GM — 3-Segment Hybrid SK5 Steel + Graphite Nano]
│   ├── /san-pham/loc-gio-dieu-hoa             [SKU: VN-LGDH — F6 Composite + Activated Carbon]
│   ├── /san-pham/loc-gio-dieu-hoa-cao-cap     [SKU: VN-LGDH-V — High-Density Activated Carbon Iodine 800]
│   ├── /san-pham/tay-o-kinh                   [SKU: VN-TOK — Cerium Dioxide (CeO₂) Glass Restorer]
│   └── /san-pham/vien-sui-rua-kinh            [1:4L Effervescent Windshield Washer Tablet]
│
├── C. TECHNOLOGY PLATFORM
│   └── /cong-nghe                             [Engineering Center: 6 Core Materials + CAD SVG Diagrams + AeroGlide Explorer]
│       ├── #tech-graphite-nano
│       ├── #tech-spring-steel-14mm
│       ├── #tech-sk5-steel
│       ├── #tech-f6-composite-filter
│       ├── #tech-activated-carbon
│       └── #tech-cerium-dioxide
│
├── D. KNOWLEDGE & NEWS PLATFORM
│   ├── /kien-thuc                             [7-Category Knowledge Center + Live Search]
│   ├── /kien-thuc/:slug                       [10 Verified Technical & Maintenance Articles]
│   ├── /tin-tuc                               [Official News & Brand Stories]
│   └── /tin-tuc/:slug                         [News Detail Pages]
│
├── E. CUSTOMER & PARTNER PLATFORM
│   ├── /tra-cuu-xe                            [Vehicle Compatibility Finder — Make / Model / Year / Version]
│   ├── /dai-ly                                [Dealer Locator, Directory, Map Embed & #dang-ky-dai-ly B2B Form]
│   ├── /ho-tro                                [Product Support Hub, Troubleshooting Matrix & Warranty Assistant]
│   ├── /lien-he                               [Unified Inquiry Console: Contact / Technical / Warranty / B2B]
│   └── /chinh-sach/*
│       ├── /chinh-sach/bao-hanh               [Warranty Policy]
│       ├── /chinh-sach/doi-tra                [Return & Exchange Policy]
│       ├── /chinh-sach/van-chuyen             [Shipping Policy]
│       ├── /chinh-sach/bao-mat                [Privacy Policy]
│       └── /chinh-sach/khieu-nai              [Complaint Resolution Policy]
│
├── F. MARKETING & CAMPAIGN LANDING PAGES
│   ├── /chien-dich/an-toan-tam-nhin-mua-mua   [Rainy Season Visibility Safety Campaign]
│   └── /chien-dich/khong-khi-khoang-lai-10000km [10,000 km Cabin Air Health Campaign]
│
└── INTERNAL ADMINISTRATION (NOINDEX)
    └── /admin                                 [Protected RBAC Brand Hub CMS — Disallowed in robots.txt]
```

---

## 2. Clean 301 Redirect Map (Legacy URL Preservation)

| Legacy Path | Target Canonical Route | HTTP Status |
|---|---|---|
| `/san-pham/gat-mua-o-to` | `/san-pham/gat-mua` | 301 |
| `/san-pham/loc-gio-dieu-hoa-o-to` | `/san-pham/loc-gio-dieu-hoa` | 301 |
| `/san-pham/tay-o-kinh-o-to` | `/san-pham/tay-o-kinh` | 301 |
| `/tra-theo-xe` & `/tra-theo-xe/*` | `/tra-cuu-xe` | 301 |
| `/bao-hanh` | `/chinh-sach/bao-hanh` | 301 |
| `/doi-tra` | `/chinh-sach/doi-tra` | 301 |
| `/van-chuyen` | `/chinh-sach/van-chuyen` | 301 |
| `/bao-mat` | `/chinh-sach/bao-mat` | 301 |
| `/khieu-nai` | `/chinh-sach/khieu-nai` | 301 |

---

## 3. Structured Data (JSON-LD) & Crawl Controls

| Route Pattern | JSON-LD Schemas Attached | Crawl Directive |
|---|---|---|
| `/` | `Organization`, `WebSite` (with `SearchAction`) | `index, follow` |
| `/gioi-thieu` | `Organization`, `BreadcrumbList` | `index, follow` |
| `/san-pham/:slug` | `Product` (verified specs, no fabricated price/offers), `FAQPage`, `BreadcrumbList` | `index, follow` |
| `/ho-tro` | `FAQPage`, `BreadcrumbList` | `index, follow` |
| `/kien-thuc/:slug` | `Article`, `BreadcrumbList` | `index, follow` |
| `/tin-tuc/:slug` | `NewsArticle`, `BreadcrumbList` | `index, follow` |
| `/cong-nghe`, `/tra-cuu-xe`, `/dai-ly`, `/chien-dich/:slug` | `BreadcrumbList` + Dynamic Admin SEO Overrides | `index, follow` |
| `/admin` | None | `noindex, nofollow` + `Disallow: /admin` |
