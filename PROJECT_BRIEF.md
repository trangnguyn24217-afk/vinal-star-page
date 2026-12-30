# PROJECT BRIEF — VINALSTAR PREMIUM AUTOMOTIVE BRAND HUB

**Document Version:** 1.0 (Phase 1 — Project Discovery Baseline)  
**Date:** 2026-12-30  
**Brand:** VINALSTAR (`VINALSTAR.COM`)  
**Operating Legal Entity:** Công ty TNHH VINAL (Trade Name: `VINAL AUTO`)  
**Reference Benchmark:** Bosch Mobility / Bosch Aftermarket (information architecture, engineering storytelling, taxonomy discipline — zero proprietary asset or visual IP copying)

---

## 1. Executive Summary

**VINALSTAR** is transitioning from a static, 4-product corporate catalogue website (`VINAL AUTO`) into a **scalable, database-backed Premium Automotive Brand Hub (`VINALSTAR.COM`)**.

Rather than building a generic retail e-commerce template, the platform is positioned as an **authoritative automotive aftermarket & car-care brand ecosystem** serving both **B2C vehicle owners** and **B2B partners** (garages, detailing centers, dealers, and regional distributors). It combines:

1. **European-inspired automotive editorial design** (Graphite Black `#202124`, Brand Red `#C8202F`, Metallic Silver `#A8AAAD`, Pure White `#F4F4F2`, crisp architectural geometry, self-hosted `Be Vietnam Pro` typography, restrained GPU-accelerated motion).
2. **Engineering & technology storytelling** grounded strictly in verified product materials and specifications (Graphite Nano rubber coating, heat-treated high-carbon & SK5 memory steel frames, F6 composite filtration + Iodine 800 mg/g activated carbon, Cerium Dioxide glass restoration chemistry).
3. **Full-stack enterprise maintainability**: preserving and upgrading the existing high-performance **React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + Express SSR** frontend while introducing a modular **Python (FastAPI + SQLAlchemy + Pydantic) + PostgreSQL** backend, normalized relational schema (15 core entities), JWT Role-Based Access Control (RBAC), and a dedicated **Admin Dashboard** so business teams can manage products, categories, technical specs, articles, dealers, SEO metadata, and incoming leads without editing source code.

---

## 2. Phase 1 Discovery — Audit of Existing Repository (`store_vinal_star-main`)

### 2.1 Existing Technology Stack & Runtime Environment

| Layer | Existing Implementation | Assessment |
|---|---|---|
| **Frontend UI** | React `19.0.1`, TypeScript `7.0.2`, Vite `8.4.6` (Rolldown), Tailwind CSS `v4.3.5` (`@tailwindcss/vite`), Framer Motion `15.0.3`, `lucide-react` | **Modern, fast, production-ready.** Sub-second client + SSR builds; respects `prefers-reduced-motion`. |
| **SSR & Web Server** | Express `4.21.2` (`server.ts`) + `src/entry-server.tsx` (`renderToString`) | **Working full SSR.** Renders dynamic `<head>`, JSON-LD structured data, `/sitemap.xml`, `/robots.txt`, and 301 legacy URL redirects. |
| **Lead Capture API** | `POST /api/forms/submit` in `server.ts` | Includes IP rate limiting (5 req / 10 min), honeypot field, render-time bot check (`< 1200ms`), Vietnam phone regex, SSRF-safe HTTPS webhook check, and Google Apps Script integration (`huong-dan/google-sheet-nhan-form.gs`). **Limitation:** No persistent database storage or Admin inquiry management. |
| **Automated Tests** | Node native test runner (`node:test`) in `src/utils/*.test.ts` (`siteLogic`, `catalogueLogic`, `motionLogic`) | **Reusable foundation** for regression testing routing, SEO schema, form validation, and placeholder hiding. |
| **Host Machine Tooling** | Node `v26.14.0`, Python `3.13.5`, PostgreSQL `14.22` (`psql`/`postgres`), SQLite `3.51.0` | Ready to support **FastAPI + SQLAlchemy + PostgreSQL** locally without Docker dependency. (Note: Git is not yet initialized in the folder — `git init` recommended before Phase 2/5 edits.) |

### 2.2 Inventory of Reusable Visual, Media & Content Assets

All existing assets have been audited and must be preserved:

1. **Brand & SEO Graphics (`public/`)**:
   - Official brand mark: `public/images/brand/logo-vinalstar.webp` (360×159) and `public/favicon.png`.
   - Self-hosted variable-subsetted fonts: `Be Vietnam Pro` (`400`, `600`, `700`, Latin + Vietnamese `.woff2` in `public/fonts/`).
   - 5 Open Graph `1200×630` social share cards (`public/og/trang-chu.jpg`, `gat-mua-o-to.jpg`, `loc-gio-dieu-hoa-o-to.jpg`, `tay-o-kinh-o-to.jpg`, `vien-sui-rua-kinh-o-to.jpg`).
2. **Verified Responsive Product Photography (`public/images/`, with `-480w` and `-960w` `.webp` derivatives)**:
   - **Wiper Systems (`gat-mua/`)**: 11 distinct shoots (`aeroglide-luoi-cao-su`, `aeroglide-mat-tren`, `aeroglide-nguyen-thanh`, `aeroglide-tren-tay`, `aeroglide-dau-luoi`, `aeroglide-de-noi`, `aeroglide-ngam-lap`, `gat-mua-in-use`, `gat-mua-cau-tao`, `gat-mua-luoi-gat`, `gat-mua-than-gat`) + rain-on-windshield hero backdrop (`nen/kinh-mua.webp`).
   - **Cabin Air Filters (`loc-gio/`)**: 13 distinct shoots (`loc-gio-hai-mat`, `loc-gio-mat-xanh`, `loc-gio-nen-trang`, `can-canh-giay-loc`, `can-canh-than-hoat-tinh`, `loc-gio-1/2/3/6`, `loc-gio-danh-muc`, 4 step-by-step replacement illustrations `thay-loc-buoc-1..4`).
   - **Glass Stain & Oil-Film Remover (`tay-o-kinh/`)**: 12 distinct shoots (`vntok-tach-nen`, `vntok-thuc-te`, `vntok-cau-tao`, `vntok-thanh-phan`, `vntok-thong-so`, `vntok-so-sanh`, `vntok-truoc-sau-minh-hoa`, `vntok-danh-muc`, 4 usage step images `vntok-buoc-1..4`).
   - **Effervescent Windshield Washer Tablets (`vien-sui/`)**: 8 distinct shoots (`vien-sui-tach-nen`, `vien-sui-hop-va-lo`, `vien-sui-can-canh`, `vien-sui-tan-trong-nuoc`, `vien-sui-bot-tren-kinh`, 3 dilution step images `pha-buoc-1..3`).
   - **Technical PDF Manual (`public/tai-lieu/`)**: `huong-dan-thay-loc-gio-vinalstar.pdf`.
   - **Unmapped Raw Studio Assets (`public/assets/aistudio/`)**: 15 `.jpg` and 2 `.png` studio files available for curation in the Media Library.
3. **Reusable UI & Domain Components (`src/components/`)**:
   - `ProductHotspotExplorer.tsx` (interactive coordinate-based anatomy explorer — ideal for Bosch-style technical teardowns).
   - `HomeHero.tsx` (custom CSS mask wiper-sweep animation + product showcase).
   - `MotionPrimitives.tsx` (`RevealBlock`, `RevealStagger`, `MaskImageReveal`, `StatCounter`, `SectionHeading`).
   - `Anh.tsx` (responsive `<img srcset>` wrapper with graceful empty-slot hiding).
   - `LeadForm.tsx`, `ConsentBanner.tsx`, `Breadcrumb.tsx`, `FaqList.tsx`, `StepList.tsx`, `VerificationProofBlock.tsx`.
4. **Verified Editorial Content (`src/data/articles.ts` & `src/data/site-data.ts`)**:
   - 8 factual car-care & maintenance guides (2 per product line, zero fabricated claims).
   - 5 legal & customer service policy documents (`bao-hanh`, `doi-tra`, `van-chuyen`, `khieu-nai`, `bao-mat`).

---

## 3. Verified Product Data vs. Missing Business Inputs (`[CẦN ĐIỀN]`)

Per Execution Rules 9–11 (*never fabricate specs, reviews, certifications, or performance claims; use explicit placeholders for missing business data*), Discovery identified the exact boundary between **verified facts** and **pending business inputs**:

### 3.1 Verified Product Portfolio (Ready for Immediate Relational Seeding)

| Product Line | Variant / Model | Verified SKU | Verified Core Materials & Specs |
|---|---|---|---|
| **Wiper Systems** | **VINALSTAR AeroGlide** | `VN-GMTM` | Frameless soft-beam wiper; 14 mm heat-treated high-carbon steel spine; monolithic TPE aerodynamic spoiler; natural rubber blade with Graphite Nano coating; multi-fit push-button adapter; 7 sizes: 14"–26" (350–650 mm). |
| **Wiper Systems** | **VINALSTAR THREE-GLIDE** | `VN-GM` | 3-section aerodynamic hybrid wiper; SK5 high-carbon memory steel frame with 8 pressure distribution points; natural rubber blade with Graphite Nano coating; quick-mount adapter; 7 sizes: 14"–26" (350–650 mm). |
| **Cabin Air & Interior Care** | **Cabin Air Filter (Blue Standard)** | `VN-LGDH` | Dual-layer filtration: pleated F6 composite fiber media (fine dust/pollen) + honeycomb activated carbon (Iodine index 800 mg/g for odors/exhaust) + perimeter foam seal; 30+ vehicle-specific sizes; inspect every 6 months or 8,000–10,000 km. |
| **Cabin Air & Interior Care** | **Cabin Air Filter (White Premium)** | `VN-LGDH-V` | Dual-layer F6 composite fiber + Iodine 800 mg/g activated carbon + perimeter seal; verified dimensions: `215×190×29`, `218×197×35`, `210×205×29` mm. |
| **Windshield & Glass Care** | **Glass Stain & Oil-Film Remover** | `VN-TOK` | 100g integrated squeeze-handle bottle with sponge applicator pad & twist cap; Cerium Dioxide, kaolin, glycerol, citral, water; exterior automotive glass only; standard `Q/LDKj76-2024`; 3-year shelf life (< 40°C). |
| **Windshield & Glass Care** | **Effervescent Washer Tablets** | `[PENDING]` | Bottle of 15 × 4g tablets (60g net); 1 tablet per 4L clean water (60L total yield per bottle); Sodium Bicarbonate, Fumaric Acid, Sodium Lauryl Sulfate; cleans road dust, light oil, insect residue. |

### 3.2 Missing Business Information & Gap Inventory

1. **Corporate Profile Fields (`config.js` -> CMS Settings)**:
   - Founding year, Tax ID (`Mã số thuế`), corporate email, official working hours, Zalo phone number.
   - Company story, mission, vision, core values, corporate statistics (years, SKU count, dealer count, customer count).
   - Warehouse, packaging, QC inspection, and certification photography (`public/images/cong-ty/` currently empty).
2. **Product Specification Gaps**:
   - Country of origin (`Xuất xứ`) and warranty terms (`Bảo hành`) across all 4 product lines.
   - Official SKU code and shelf life (`Hạn sử dụng`) for Effervescent Washer Tablets.
   - Verified laboratory test reports / filtration efficiency percentages (`kiem_chung` blocks) and downloadable PDF brochures (only Cabin Air Filter replacement PDF is currently present).
   - Structured vehicle-to-size compatibility matrix (`WEB_TRA_CUU_URL` is currently empty).
3. **Dealer Network Data**:
   - No structured dealer records (name, address, province, phone, coordinates, services) exist yet — current `/dai-ly` page only has a B2B lead registration form and placeholder commercial terms (`CHINH_SACH_DAI_LY`).
4. **Platform & Architecture Gaps vs. Master Prompt**:
   - Missing **Announcement Bar**, **Technology Hub (`/cong-nghe`)**, **News & Stories (`/tin-tuc`)**, **Dealer Directory & Search**, **Multi-type Contact Routing**, **Product Category Filtering & Search**, **PostgreSQL + FastAPI Backend**, and **Admin Dashboard (`/admin`)**.

---

## 4. Business Objectives & Target Personas

### 4.1 Primary Objectives
1. **Brand Authority:** Position `VINALSTAR` (`VINALSTAR.COM`) as a disciplined, European-inspired automotive aftermarket brand backed by `Công ty TNHH VINAL`.
2. **Ecosystem Clarity:** Present a scalable taxonomy (`Wiper Systems`, `Windshield Care`, `Cabin Air & Interior Care`, `Surface Care`, `Exterior Care`, `Automotive Accessories`) capable of growing from 6 SKUs to 200+ SKUs without code changes.
3. **Engineering Trust:** Explain *how and why* each product works through material science, interactive anatomy hotspots, and transparent usage/safety boundaries — zero exaggerated claims.
4. **B2B & B2C Lead Generation:** Convert garages, detailing centers, and regional distributors via structured partnership flows while routing retail buyers to authorized dealers and official channels (Shopee, TikTok, Hotline/Zalo).
5. **Operational Self-Sufficiency:** Empower internal staff via a secure RBAC Admin Dashboard to publish products, articles, news, dealer locations, and resolve `[CẦN ĐIỀN]` placeholders dynamically.

### 4.2 Core User Personas
- **P1 — Quality-Conscious Vehicle Owner (B2C):** Wants streak-free wipers, odor-free cabin air, and safe DIY glass care; needs clear fitment guidance, authentic specs, safety warnings, and trusted purchase/dealer links.
- **P2 — Garage & Detailing Workshop Owner (B2B):** Needs dependable aftermarket consumables (`VN-GMTM`, `VN-GM`, `VN-LGDH`, `VN-TOK`), quick SKU reference, technical datasheets, and straightforward wholesale registration.
- **P3 — Regional Automotive Distributor (B2B):** Evaluates brand credibility, corporate legitimacy, product breadth, QC standards, and distributor partnership terms before committing volume.
- **P4 — VINALSTAR Content & Catalogue Manager (Admin):** Non-developer managing product specs, uploading studio images/PDFs, publishing maintenance articles & company news, updating dealer locations, and tracking incoming inquiries.

---

## 5. Brand Identity & Design Direction

### 5.1 Brand Color Palette
| Token | Name | Hex | Primary Usage |
|---|---|---|---|
| `--brand-black` | **Graphite Black** | `#202124` | Primary typography, dark engineering showcase bands, crisp structural borders, header/footer anchors |
| `--brand-red` | **Brand Red** | `#C8202F` | Restrained precision accents: primary CTAs, active navigation indicator, technical hotspot markers, eyebrow labels |
| `--brand-silver` | **Metallic Silver** | `#A8AAAD` | Hairline dividers, technical metadata, secondary icons, studio metallic surface accents |
| `--brand-white` | **Pure White / Warm Alabaster** | `#F4F4F2` / `#FFFFFF` | Generous editorial canvas, clean card surfaces, studio photography framing |

### 5.2 Architectural & Visual Principles
- **Bosch-Inspired Discipline:** Asymmetric editorial grids, numbered technical sections, tabular monospace specification tables, interactive product hotspot diagrams, and clear breadcrumb hierarchy.
- **Restraint Over Gimmicks:** Zero neon glows, zero rainbow gradients, zero rounded-pill SaaS clichés (`0px` crisp architectural corners preserved from the existing design system), and strict adherence to `prefers-reduced-motion`.

---

## 6. Proposed System Architecture (Preserving Working Code + Adding Enterprise Backend)

In accordance with **Section 9** (*"If the existing repository already has a working architecture, inspect it before changing technologies. Do not replace existing working code without a justified reason"*):

1. **Frontend & SSR Layer (`frontend` / existing `store_vinal_star-main` evolved):**
   - Retain and expand the working **React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + Vite 8 + Express SSR** architecture.
   - Upgrade design tokens to the exact VINALSTAR palette (`#202124`, `#C8202F`, `#A8AAAD`, `#F4F4F2`), expand navigation to all **8 Pillars**, upgrade the Homepage to the **13-section Brand Hub architecture**, split/enhance Product Listing (category filters + search) & PDPs, and add the `/admin` SPA workspace.
   - Express SSR server fetches live published data from the FastAPI backend (with short TTL caching + deterministic seed fallback so SSR never breaks during maintenance) and proxies `/api/v1/*` and `/uploads/*`.
2. **Backend API Layer (`backend/` — New Modular Python Service):**
   - **Python 3.13 + FastAPI + SQLAlchemy 2.0 + Pydantic v2 + Alembic**.
   - 13 modular domain routers (`auth`, `users`, `roles`, `products`, `categories`, `product_images`, `articles`, `pages`, `media`, `dealers`, `contacts`, `seo`, `search`) documented automatically via **OpenAPI / Swagger (`/api/docs`)**.
   - **JWT Authentication** (access + refresh/httpOnly cookie support) + **Role-Based Access Control (RBAC)** (`super_admin`, `content_editor`, `product_manager`, `sales_manager`).
3. **Database Layer (`PostgreSQL`):**
   - Normalized relational PostgreSQL schema across 15 core tables (`users`, `roles`, `permissions`, `role_permissions`, `categories`, `products`, `product_variants`, `product_images`, `product_features`, `product_specifications`, `product_documents`, `articles`, `pages`, `media`, `dealers`, `contacts`, `menus`, `seo_metadata`) with foreign keys, composite indexes, timestamps, and an automated idempotent seed script importing 100% of existing verified VINALSTAR data.

---

## 7. Key Assumptions & Open Decisions for Stakeholder Confirmation

1. **Primary Language:** Assumed **Vietnamese (`vi`)** as primary storefront language (matching all existing verified product copy, SEO rankings, Vietnam phone/province validation, and domestic dealer market), with international English architectural standards and optional bilingual (`vi`/`en`) extensibility if requested.
2. **Frontend Stack Preservation:** Assumed evolving the **existing working React 19 + Vite 8 + Express SSR** codebase rather than discarding it for a greenfield Next.js rewrite, unless stakeholder explicitly requests a Next.js migration.
3. **Product Granularity:** Assumed elevating **AeroGlide (`VN-GMTM`)** and **THREE-GLIDE (`VN-GM`)** into distinct first-class products under the `Wiper Systems` category (while preserving `/san-pham/gat-mua` via category view or 301 continuity so existing QR/marketing links never break).
