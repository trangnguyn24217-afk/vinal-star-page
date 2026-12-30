# BUSINESS & PRODUCT ARCHITECTURE — VINALSTAR BRAND HUB

## 1. Multi-Channel Business Model (B2C + B2B Ecosystem)

VINALSTAR operates as a **Corporate Brand Hub** rather than a single-channel shopping cart:

1. **B2C Discovery & Pull Marketing:**
   - Educates vehicle owners through technical product pages, interactive anatomy teardowns, and practical car-care guides (`/kien-thuc`).
   - Routes retail buyers to verified official channels (`Shopee Official`, `TikTok Shop`, `Facebook`, `vinalstar.store` microsites with automatic `utm_source=website` tracking) and authorized physical garages/dealers (`/dai-ly`).
2. **B2B Partnership & Distribution Acquisition:**
   - Converts automotive garages, car-wash/detailing centers, retail auto-parts stores, and regional distributors via dedicated B2B inquiry workflows (`Dealer Registration`, `Distributor Partnership`, `Business Inquiry`).
   - Captures structured lead data directly into the relational `contacts` database table (manageable in `/admin`) while maintaining optional webhook forwarding to Google Sheets / CRM.

---

## 2. Scalable Product Taxonomy

The database schema decouples **Categories** from **Products**, allowing administrators to add, reorder, or publish new product lines via `/admin` without code modifications.

### Initial 6-Category Taxonomy

| Order | Category Slug | Vietnamese Name | International Label | Current Verified Products | Expansion Readiness |
|---|---|---|---|---|---|
| 1 | `he-thong-gat-mua` | Hệ thống gạt mưa | Wiper Systems | **VINALSTAR AeroGlide** (`VN-GMTM`), **VINALSTAR THREE-GLIDE** (`VN-GM`) | Rear wipers, heavy-duty truck wipers, vehicle-specific adapter kits |
| 2 | `cham-soc-kinh-lai` | Chăm sóc kính lái | Windshield Care | **Tẩy ố kính VN-TOK** (`VN-TOK`), **Viên sủi nước rửa kính VINALSTAR** | Pre-mixed washer fluids, hydrophobic glass coatings, anti-fog solutions |
| 3 | `loc-khi-noi-that` | Lọc khí & Chăm sóc nội thất | Interior & Cabin Care | **Lọc gió điều hòa Tiêu chuẩn** (`VN-LGDH`), **Lọc gió điều hòa Cao cấp** (`VN-LGDH-V`) | Engine air filters, cabin deodorizers, leather/dashboard care |
| 4 | `cham-soc-be-mat` | Chăm sóc bề mặt | Surface Care | Cross-indexed with glass surface restoration (`VN-TOK`); ready for dedicated SKUs | Tar/bug removers, clay bars, multi-surface cleaners |
| 5 | `cham-soc-ngoai-that` | Chăm sóc ngoại thất | Exterior Care | Ready for upcoming exterior car-care SKUs | Car shampoos, tire/trim dressings, ceramic quick detailers |
| 6 | `phu-kien-o-to` | Phụ kiện ô tô | Automotive Accessories | Ready for upcoming maintenance & utility accessories | Microfiber towels, emergency tools, cabin organizers |

---

## 3. Standardized Product Data Architecture

Every product entity in the relational database supports 14 structured facets:

1. **Identity:** `id`, `slug`, `sku`, `name`, `short_name`, `tagline`, `is_featured`, `is_new`, `publication_status` (`draft` | `published` | `archived`).
2. **Taxonomy:** `category_id` (foreign key to `categories`).
3. **Editorial Summary:** `short_description`, `full_description`.
4. **Key Features (`product_features`):** Ordered title + factual engineering explanation + icon key.
5. **Customer & Workshop Benefits:** Derived structured value points (`badges` / `benefits`).
6. **Technical Specifications (`product_specifications`):** Ordered key-value relational rows (placeholder values automatically hidden from public view until verified).
7. **Media Gallery (`product_images`):** Primary studio cutout, category lifestyle shot, ordered multi-angle responsive `.webp` gallery (`src`, `srcset`, `alt`, `width`, `height`, `fit`).
8. **Interactive Anatomy (`product_hotspots`):** `(x, y)` percentage coordinates + component title + engineering function description.
9. **Usage & Safety (`product_usage_steps` + safety notices):** Step-by-step illustrated instructions and mandatory safety precautions.
10. **Compatibility:** Fitment dimensions, adapter types, vehicle lookup availability (`supports_vehicle_lookup`), and external fitment tool hook.
11. **Technical Documents (`product_documents`):** Downloadable PDF manuals, catalogues, and datasheets.
12. **Verification & Standards:** Verified standard codes (e.g., `Q/LDKj76-2024`) and lab evidence slots (strictly hidden until real documentation is uploaded).
13. **FAQ (`product_faqs`):** Product-specific troubleshooting and usage Q&A.
14. **SEO Metadata (`seo_metadata`):** Custom meta title, meta description, canonical URL, Open Graph image, and Schema.org `Product` JSON-LD (without retail pricing unless e-commerce mode is enabled).
