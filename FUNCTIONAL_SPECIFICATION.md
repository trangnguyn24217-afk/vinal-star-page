# VINALSTAR BRAND HUB — FUNCTIONAL SPECIFICATION

## 1. Purpose & Platform Scope
This specification defines the functional requirements implemented across the six Brand Hub platforms and the Role-Based Access Control (RBAC) Administration Console for VINALSTAR (Công ty TNHH VINAL).

---

## 2. Platform Functional Specifications

### A. Brand Platform (`/gioi-thieu`)
- **Brand Story & Heritage:** Structured editorial presentation of VINALSTAR's focus on silent safety components (windshield clarity and cabin air quality).
- **Mission, Vision & Philosophy:** Clear Mission and Vision statements alongside a 3-pillar Engineering Philosophy (Verified Materials, Vehicle-Matched Sizing, Transparent Safety Limits).
- **Brand Values:** 4 structured pillars (Trung thực kỹ thuật, An toàn vận hành, Chuẩn hóa tương thích, Đồng hành lâu dài).
- **Corporate Profile:** Verified legal entity (Công ty TNHH VINAL), commercial name (VINAL AUTO), Hanoi headquarters address, hotline `0964 277 628`, and official distribution channels.
- **Brand Media Center (`#media-center`):** Downloadable studio visual packs, technical PDFs, brand color tokens (`#202124`, `#C8202F`, `#7D8187`, `#FFFFFF`), and Admin-managed media assets.

### B. Product Platform (`/san-pham`, `/san-pham/:slug`)
- **Multi-Facet Filtering:** Simultaneous filtering by Product Category (6 categories), Core Material Technology (6 material filters), and free-text Search (name, SKU, specs, summary).
- **Side-by-Side Product Comparison:**
  - Users can select 2 to 4 products via the Compare toggle on any `ProductTile` or `ProductDetailPage`.
  - Floating bottom `ProductCompareBar` tracks selection count and opens a responsive Comparison Matrix Modal comparing SKU, category, material technology, compatibility notes, and aligned technical specs.
- **Product Detail Page:**
  - High-resolution studio gallery, verified technical specifications table, safety boundary callouts (clean top-accent framing), downloadable/printable Technical Data Sheet, Related Products, Vehicle Compatibility CTA, and Shopee cart modal integration.

### C. Engineering & Technology Platform (`/cong-nghe`)
- **Six Core Material Platforms:**
  1. `Graphite Nano` (Tribology & Surface Coating)
  2. `Spring Steel 14 mm` (Flat Beam Elasticity)
  3. `SK5 Steel` (Multi-Point Hybrid Mechanics)
  4. `F6 Composite Filter` (Cabin Particulate Filtration)
  5. `Activated Carbon (Iodine 800)` (Gas-Phase Adsorption)
  6. `Cerium Dioxide (CeO₂)` (Optical Glass Chemistry)
- **Standardized Material Dossier:** Each material includes Engineering Principle, Custom CAD-Style Vector Diagram (`MaterialEngineeringDiagram`), Linked VINALSTAR Products, Technical Documents, Honest Testing/Verification Basis, and explicit Safety Limitations.
- **Interactive AeroGlide Hotspot Explorer:** Preserved interactive structural inspection of the `VN-GMTM` wiper blade.

### D. Knowledge & News Platform (`/kien-thuc`, `/tin-tuc`)
- **7 Knowledge Categories:** Bảo dưỡng ô tô, Cẩm nang gạt mưa, Cẩm nang lọc gió điều hòa, Chăm sóc kính lái, Hướng dẫn sản phẩm, Bài viết kỹ thuật, Tin tức & Câu chuyện.
- **Search & Discovery:** Instant keyword search, category switching, article detail pages with related product cards and related articles, plus live sync with Admin-published entries.

### E. Customer & Partner Platform
1. **Vehicle Compatibility Finder (`/tra-cuu-xe`):**
   - 4-level cascading selectors: **Make → Model → Year → Version**, plus keyword search and popular vehicle quick-pick buttons.
   - Displays only verified compatibility records (14 mainstream Vietnamese vehicle platforms across Toyota, Mazda, Honda, Hyundai, Kia, Mitsubishi, Ford, VinFast) with driver/passenger wiper sizes (`14"–26"`), hook type, cabin filter SKU & `D×R×C` dimensions, and universal glass care links.
   - Includes a fallback verification CTA for unlisted/imported trims.
2. **Dealer Locator, Directory & B2B Partnership (`/dai-ly`):**
   - Filterable by Province/Region, Channel Type, and keyword search.
   - Interactive Google Maps embed synced to the selected verified location.
   - Embedded B2B Partnership Registration form (`#dang-ky-dai-ly`) capturing business name, business model, expected volume, province, and contact details, persisted directly to `/api/forms/submit`.
3. **Product Support & Warranty Hub (`/ho-tro`):**
   - Interactive Warranty & Return Eligibility checker.
   - 3-domain Troubleshooting Matrix (Wiper judder/streaking, Cabin airflow/odor, Windshield water spots).
   - Direct policy links and embedded technical/warranty inquiry form.
4. **Unified Inquiry Management (`/lien-he`):**
   - 4 dedicated tabs (`contact`, `technical`, `warranty`, `dealer`) with Vietnamese phone validation, honeypot spam protection, and server-side persistence.

### F. Marketing Platform
- **Dynamic SEO Management:** Admin-editable per-route `title`, `description`, and `robots` overrides synchronized to `document.head` and SSR metadata.
- **Structured Data:** Automatic JSON-LD injection (`Organization`, `WebSite`, `Product`, `Article`, `NewsArticle`, `FAQPage`, `BreadcrumbList`).
- **Analytics & Conversion Tracking:** 1st-party server event logging (`/api/analytics/event`) for `gui_form`, `submit_dealer_application`, `vehicle_lookup`, `product_compare`, `nhan_shopee`, `goi_hotline`, plus consent-gated 3rd-party analytics support.
- **Campaign Landing Pages (`/chien-dich/:slug`):** Dedicated conversion-focused campaign hubs with inspection checklists, featured products, and tracking attribution.

---

## 3. Administration & RBAC System (`/admin`)
- **Authentication:** First-run Super Admin setup claim (`POST /api/admin/auth/setup`) or environment `ADMIN_PASSCODE`, `scrypt` salted password hashing, HMAC-SHA256 signed Bearer tokens stored exclusively in React memory.
- **4 Roles:** `super_admin`, `content_editor`, `dealer_manager`, `analyst`.
- **10 Managed Modules:** Overview & Conversion Analytics, Customer & B2B Inquiries, Product Catalog, Categories, Technology & Vehicle Fitments, Articles & News, Brand Media Center, Dealer Directory, SEO & Campaigns, and User Roles & Permissions.
