# VINALSTAR: hệ thống thiết kế

## 0. Bản đang dùng (12/2026)

Phần này thay cho mọi chỗ khác nhau ở các mục bên dưới.

- **Tinh thần:** lưới Thụy Sĩ, mảng màu phẳng, sản phẩm thật là hình ảnh chính. Không dùng chuyển màu, bóng đổ trang trí hay góc bo.
- **Màn mở đầu:** ảnh chụp người thật, tràn bề ngang, không có sản phẩm. Chữ nằm ở nửa dưới, không che khuôn mặt.
- **Màu thương hiệu:** đỏ `#B8161B` (nút mua, dải gọi điện), đen `#161617`, thép `#E6E7E8`, trắng.
- **Màu theo sản phẩm** (`src/data/mau-san-pham.ts`): gạt mưa bạc `#D3D5D7`, lọc gió xanh nhạt `#BFDDEA`, tẩy ố cam `#EF7D2D`, viên sủi xanh ngọc `#5DBBAD`. Chữ trên các nền này luôn là đen `#161617`.
- **Chữ:** Archivo cho toàn trang. H1 38–84 px, H2 31–56 px, độ đậm 600, khoảng cách chữ âm nhẹ. Nội dung 16–20 px.
- **Khung:** rộng tối đa 1400 px, lưới 12 cột, chữ căn trái.
- **Chuyển động:** một lần duy nhất khi mở trang chủ (một đường gạt làm rõ ảnh ba thế hệ bên chiếc xe). Còn lại chỉ đáp lại thao tác của khách.
- **Khả năng tiếp cận:** đích là WCAG 2.2 mức AA.

---

## 1. Visual Direction
**Aesthetic Pillar:** Premium European Automotive Engineering (inspired by Bosch Automotive Aftermarket precision, tailored strictly to VINALSTAR's own brand identity).  
**Core Principles:** Restrained, sharp hairline geometry (`0px–2px` industrial corners), high-contrast readability, technical authority, zero decorative clutter, zero generic SaaS gradients, and responsive mobile-first clarity.

---

## 2. Color System (VINALSTAR Identity Tokens)

| Token Name | CSS Variable | Hex | Role & Usage |
|---|---|---|---|
| **Graphite Black** | `--den` | `#202124` | Primary headings, dark engineering heroes, comparison bar, Admin sidebar, primary dark buttons |
| **Brand Red** | `--do` | `#C8202F` | Primary CTAs, active nav underline, technical eyebrows, CAD highlights, safety top-accents |
| **Brand Red Dark** | `--do-dam` | `#A31926` | Hover/pressed state for primary Brand Red interactive actions |
| **Metallic Silver / Mid Gray** | `--xam-chu` / `--xam` | `#52565C` / `#7D8187` | Secondary body copy, technical metadata, CAD dimension callouts |
| **Hairline Border** | `--xam-nhat` | `#E3E5E8` | 1px architectural card borders, table dividers, section separators |
| **Studio Surface** | `--nen-nga` | `#F4F4F2` | Studio product photography stages, filter panels, alternating band surfaces |
| **Pure White** | `--trang` | `#FFFFFF` | Primary reading canvas, clean product tiles, data sheets |

---

## 3. Typography & Hierarchy

- **Primary Sans-Serif:** `Be Vietnam Pro` (self-hosted Latin + Vietnamese WOFF2 weights 400, 600, 700 — zero external font latency).
- **Technical Monospace:** System `ui-monospace` used strictly for SKU codes (`VN-GMTM`), dimensions (`24" / 14"`), material indices (`01–06`), CAD SVG callouts, and inquiry ticket IDs.
- **Scale & Proportions:**
  - **H1 Display:** `clamp(32px, 4.2vw, 56px)`, Bold (`700`), tight leading (`1.12`), `-0.02em` tracking.
  - **H2 Section:** `clamp(24px, 2.8vw, 38px)`, Bold (`700`), leading `1.2`.
  - **Eyebrow Label:** `12px`, Mono Bold, uppercase, `0.12em–0.14em` tracking, Brand Red (`#C8202F` on light, `#EF5362` on Graphite Black).
  - **Body Reading:** `16px–17px`, leading `1.65–1.75`, max measure `65ch–68ch`.

---

## 4. Layout & Navigation Architecture

- **Container System (`.khung`):** Max width `1280px` with responsive fluid horizontal gutters (`clamp(20px, 4vw, 48px)`).
- **Single-Line Corporate Header:** Logo + 5 concise top-level items (`Sản phẩm`, `Công nghệ`, `Tra cứu xe`, `Đại lý`, `Về công ty`) + Hotline + Search + Mega-Drawer Menu (`Menu`). Guaranteed single-line on desktop with zero wrap.
- **3-Column Mega-Drawer:** Organizes Ecosystem Products, Engineering & Knowledge Centers, and Customer/Dealer Support without crowding the top header.
- **Quick Access Utility Strip (Home):** 4-column Bosch-style utility strip directly below the Hero providing 1-click access to Vehicle Compatibility, Product Comparison, 6-Material Technology Center, and Dealer Locator.
- **Mobile Navigation (`390px+`):** Full-width responsive drawer plus fixed 4-action bottom utility bar (`Gọi`, `Messenger`, `Sản phẩm`, `Shopee`), zero horizontal overflow (`scrollWidth === innerWidth`).

---

## 5. Key Signature Components

| Component | File | Visual & Interaction Standard |
|---|---|---|
| **CAD Engineering Diagrams** | `src/components/MaterialEngineeringDiagram.tsx` | 6 crisp vector schematics on dark Graphite drafting grid (`#181A1E`) using Brand Red force/flow vectors, Metallic Silver dimensions, and accessible `role="img"` labels. |
| **Product Tile & Compare Toggle** | `src/components/ProductTile.tsx` | Studio `#F4F4F2` image stage, visible SKU badge, concise tech highlight, and clean `So sánh` toggle button. |
| **Floating Comparison Bar & Modal** | `src/components/ProductCompareBar.tsx` | Graphite Black bar with 2px Brand Red top accent and right-side FAB clearance (`md:pr-20`); opens full-height aligned technical spec comparison table. |
| **Safety Callout Framing** | `ProductDetailPage.tsx`, `ArticlePage.tsx`, `TechnologyPage.tsx` | Hairline `border-t-2 border-[var(--do)]` on `#F4F4F2` surface (eliminating noisy thick side-bars while keeping safety warnings unmistakable). |
| **Admin Console Layout** | `src/pages/AdminPage.tsx` | Clean full-viewport Graphite Black left rail (`256px`) + Pure White/Neutral workspace canvas; public header/footer suppressed for distraction-free operations. |
