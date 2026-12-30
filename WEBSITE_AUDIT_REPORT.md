# VINALSTAR BRAND HUB — WEBSITE AUDIT REPORT

**Audited Subject:** VINALSTAR Official Website (`https://vinalauto.vn`, operated by Công ty TNHH VINAL / VINAL AUTO)  
**Benchmark Reference:** Bosch Corporate Architecture (`bosch.com.vn`) & Bosch Automotive Aftermarket Ecosystem  
**Audit Scope:** Full repository codebase, routes, UI/UX design system, product catalog data, engineering content, customer journeys, marketing/SEO infrastructure, and backend/admin readiness.

---

## 1. Executive Summary

Prior to this upgrade, the VINALSTAR repository had strong foundational strengths: a disciplined European automotive palette (Graphite Black, Brand Red, Pure White), real Vietnamese product photography, strict data honesty (no fabricated specs or pricing), Express SSR with clean URLs, and 6 well-documented product SKUs.

However, compared against a Bosch-level Automotive Brand Hub, six critical architectural gaps existed across brand governance, interactive product discovery, engineering depth, vehicle fitment tooling, dealer/B2B workflows, and protected multi-role CMS administration. All six gaps have been systematically resolved while preserving 100% of VINALSTAR's existing brand identity, verified specs, and studio assets.

---

## 2. Pre-Upgrade Repository Inventory (Preserved Assets)

| Layer | Existing Implementation Preserved |
|---|---|
| **Tech Stack** | React 19, TypeScript, Vite 8 (Client + SSR bundle), Tailwind CSS v4, Express 4 (`server.ts`) |
| **Brand Identity** | VINALSTAR logo, Graphite Black (`#202124`), Brand Red (`#C8202F`), Studio Gray (`#F4F4F2`), Pure White (`#FFFFFF`), self-hosted Be Vietnam Pro WOFF2 fonts |
| **Verified Products (6 SKUs)** | `gat-mua-aeroglide` (`VN-GMTM`), `gat-mua-three-glide` (`VN-GM`), `loc-gio-dieu-hoa` (`VN-LGDH`), `loc-gio-dieu-hoa-cao-cap` (`VN-LGDH-V`), `tay-o-kinh` (`VN-TOK`), `vien-sui-rua-kinh` |
| **Verified Assets** | Real studio WebP photography (`public/images/*`), verified technical PDFs (`public/tai-lieu/*`), Hotline `0964 277 628`, Hanoi HQ address & Google Maps coordinates |
| **Existing Policies** | `/chinh-sach/bao-hanh`, `/chinh-sach/doi-tra`, `/chinh-sach/van-chuyen`, `/chinh-sach/bao-mat`, `/chinh-sach/khieu-nai` |

---

## 3. Architecture Gap Analysis (Pre-Upgrade vs. Post-Upgrade)

| Platform | Gap Identified in Audit | Upgrade Implemented |
|---|---|---|
| **A. Brand Platform** | `/gioi-thieu` covered Brand Story and Company Profile, but lacked structured Mission/Vision, Brand Philosophy, Brand Values matrix, and a Brand Media Center. | Added Mission & Vision, 3-pillar Engineering Philosophy, 4 Brand Values, Corporate Profile, and Brand Media Center (`#media-center`) with color tokens and downloadable studio/PDF assets. |
| **B. Product Platform** | `/san-pham` only supported basic category tabs; no material/technology filtering, no SKU/keyword search, and no side-by-side product comparison. | Implemented multi-facet Category + 6-Material Technology + Search filtering, floating `ProductCompareBar` (2–4 SKUs), side-by-side Technical Spec Matrix Modal, and printable Technical Data Sheets on detail pages. |
| **C. Technology Platform** | `/cong-nghe` focused mostly on AeroGlide hotspots without systematic coverage of all 6 core materials, diagrams, testing evidence, or safety limitations. | Built the 6-Material Engineering & Technology Center: **Graphite Nano**, **Spring Steel 14 mm**, **SK5 Steel**, **F6 Composite Filter**, **Activated Carbon (Iodine 800)**, and **Cerium Dioxide (CeO₂)** — each with custom CAD-style SVG engineering diagrams, linked products, honest verification evidence, and safety boundaries. |
| **D. Knowledge Platform** | `/kien-thuc` lacked structured category filtering and live search across automotive topics. | Expanded Knowledge Center to 7 structured categories (Automotive Maintenance, Wiper Guides, Cabin Filter Guides, Windshield Care, Product Tutorials, Technical Articles, News & Stories) with live search, related articles, and `Article`/`NewsArticle` JSON-LD. |
| **E. Customer Platform** | `/tra-theo-xe` and `/dai-ly` were hard-redirected away; no Vehicle Compatibility Finder, no Dealer Locator/Map, no B2B Partnership registration, and no Support/Warranty Hub. | Built `/tra-cuu-xe` (Make → Model → Year → Version cascading finder with 14 verified vehicle fitments), `/dai-ly` (Dealer Locator + Google Maps + B2B Partnership Registration), `/ho-tro` (Support & Warranty Hub + interactive eligibility assistant + troubleshooting matrix), and unified `/lien-he` inquiry channels. |
| **F. Marketing & Admin** | No server-backed CMS, no inquiry management persistence, no dynamic SEO override system, no campaign landing pages, and no RBAC admin controls. | Implemented Express `/api/*` REST backend with atomic JSON persistence, first-run Admin Setup/Sign-In (`scrypt` + HMAC Bearer token), 4-role RBAC across 10 Admin CMS modules, live SEO overrides, `WebSite`/`FAQPage` JSON-LD, 1st-party conversion tracking, and 2 Campaign Landing Pages (`/chien-dich/*`). |

---

## 4. Data Integrity & Honesty Audit

- **Zero Fabricated Claims:** No unverified ISO/TÜV certifications, lab wipe-cycle figures, founding year, or tax registration numbers were invented.
- **Verified Compatibility Only:** The Vehicle Compatibility Finder displays only verified sizes within VINALSTAR's real product range (`14"–26"` wiper lengths, `VN-LGDH` / `VN-LGDH-V` cabin filter dimensions) and includes explicit verification prompts for unlisted/imported trims.
- **Verified Dealers Only:** Dealer Directory lists only verified Công ty TNHH VINAL HQ and official Shopee/TikTok channels until new regional dealers are approved via Admin CMS.
