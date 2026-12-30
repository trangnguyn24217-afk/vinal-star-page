# USER FLOWS & FUNCTIONAL REQUIREMENTS — VINALSTAR BRAND HUB

## 1. Flow A — Vehicle Owner Product Discovery & Fitment (B2C)

```mermaid
flowchart LR
    Entry["Landing (Home / SEO Article / QR)"] --> Browse["Products Hub (/san-pham) or Mega-Menu"]
    Browse --> Filter["Filter by Category or Search SKU / Keyword"]
    Filter --> PDP["Product Detail Page (/san-pham/:slug)"]
    PDP --> Inspect["Explore Specs, Hotspot Anatomy, Usage Steps & Safety"]
    Inspect --> Action{"Next Action"}
    Action -->|Buy Online| Official["Official Shopee / TikTok / Microsite (with UTM)"]
    Action -->|Find Workshop| Dealer["Dealer Directory (/dai-ly) filtered by Province"]
    Action -->|Need Fitment Advice| Contact["Call Hotline 0964 277 628 or Submit Support Form"]
```

**Functional Requirements:**
- Instant keyword/SKU filtering (`AeroGlide`, `VN-GMTM`, `Iodine 800`, `Cerium`, `F6`) and category pills on `/san-pham`.
- Interactive hotspot anatomy diagram and downloadable PDF instructions where available.
- Automatic hiding of any `[CẦN ĐIỀN]` specification row so users never encounter incomplete placeholders.

---

## 2. Flow B — Garage & Distributor B2B Evaluation & Onboarding

```mermaid
flowchart LR
    Home["Homepage / Technology Hub (/cong-nghe)"] --> Proof["Review Material Engineering & SKU Breadth"]
    Proof --> Dealers["Dealers & Partnership (/dai-ly)"]
    Dealers --> Directory["Search Authorized Network by Province"]
    Dealers --> Form["Select Partnership / Distributor Application"]
    Form --> Validate["Client + Server Validation & Anti-Spam"]
    Validate --> DB["Saved in PostgreSQL/SQLite contacts (status='new') + Optional Webhook"]
    DB --> AdminCRM["Sales Manager reviews & updates status in /admin/contacts"]
```

**Functional Requirements:**
- Four distinct inquiry types supported across `/dai-ly` and `/lien-he`:
  1. `general` — Tư vấn chung (General Inquiry)
  2. `dealer` — Đăng ký Đại lý / Gara (Dealer & Workshop Partnership)
  3. `distributor` — Hợp tác Nhà phân phối khu vực (Regional Distributor Registration)
  4. `support` — Hỗ trợ kỹ thuật & Bảo hành (Customer Technical Support)
- Server-side rate limiting, honeypot spam protection, Vietnam phone validation, and persistent database logging (so leads are **never lost** even when `FORM_WEBHOOK_URL` is not yet configured!).

---

## 3. Flow C — Content & Catalogue Administration (`/admin`)

```mermaid
flowchart LR
    Login["/admin/login (Email + Password)"] --> JWT["FastAPI issues signed JWT + RBAC claims"]
    JWT --> Dash["/admin Overview Dashboard"]
    Dash --> Cat["Create / Edit Category"]
    Dash --> Prod["Create / Edit Product, Specs, Features & Publish Status"]
    Dash --> Editorial["Publish Knowledge Guide or Brand News"]
    Dash --> DealerCRUD["Add / Update Authorized Dealer Location"]
    Dash --> LeadCRM["Track & Update Inquiry Status (new -> contacted -> closed)"]
    Prod --> Live["Public SSR & API immediately reflect published changes"]
```

**Functional Requirements:**
- Role-based guards (`super_admin`, `product_manager`, `content_editor`, `sales_manager`).
- Draft vs. Published state: `draft` products and articles remain invisible on public listings and `/sitemap.xml` until switched to `published`.
- Relational integrity: specifications, features, images, and documents are stored in normalized child tables rather than unstructured text blobs.
