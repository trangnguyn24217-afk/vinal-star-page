# VINALSTAR — PREMIUM AUTOMOTIVE BRAND HUB

Website thương hiệu chính thức của **VINALSTAR (`VINALSTAR.COM`)**, vận hành bởi **Công ty TNHH VINAL (`VINAL AUTO`)** — thiết kế theo tiêu chuẩn thông tin, phân nhóm kỹ thuật và ngôn ngữ thị giác châu Âu (lấy cảm hứng cấu trúc từ Bosch Mobility).

---

## 1. Kiến trúc & Công nghệ (Zero-Backend SSR Brand Hub)

- **Giao diện & Hoạt ảnh:** React 19, TypeScript, Tailwind CSS v4, Framer Motion 15, Lucide Icons, phông chữ `Be Vietnam Pro` tự lưu trữ nội bộ (`.woff2`).
- **Hệ màu thương hiệu:**
  - Graphite Black: `#202124`
  - Brand Red: `#C8202F`
  - Metallic Silver: `#A8AAAD`
  - Pure White / Alabaster: `#F4F4F2` & `#FFFFFF`
- **Kết xuất máy chủ (SSR) & SEO:** Node.js + Express (`server.ts`) kết xuất HTML hoàn chỉnh cho mọi trang, tự động sinh `<head>`, Open Graph, Schema.org JSON-LD (`Organization`, `Product`, `Article`, `NewsArticle`, `BreadcrumbList`), `/sitemap.xml`, `/robots.txt` và chuyển hướng `301`.
- **Biểu mẫu liên hệ & hợp tác B2B:** Kiểm tra định dạng số điện thoại Việt Nam, chống spam honeypot, giới hạn tần suất theo IP (Rate Limiting), chống SSRF và chuyển tiếp an toàn về Google Sheet / HTTPS Webhook (`HUONG-DAN-DIEN-THONG-TIN.md`).

---

## 2. Cấu trúc 8 Trụ cột Điều hướng

1. **Trang chủ (`/`)** — 13 phân khu biên tập từ Hero quét kính mưa, Hệ sinh thái 6 danh mục, Sản phẩm chủ lực, Công nghệ vật liệu đến Tin tức và Mạng lưới Đại lý.
2. **Sản phẩm (`/san-pham` & `/san-pham/:slug`)** — Bộ lọc 6 danh mục mở rộng, tìm kiếm tức thời theo tên/SKU, lọc tương thích xe và 6 trang chi tiết sản phẩm 12 phân khu (`AeroGlide VN-GMTM`, `THREE-GLIDE VN-GM`, `Lọc gió VN-LGDH`, `Lọc gió Cao cấp VN-LGDH-V`, `Tẩy ố kính VN-TOK`, `Viên sủi rửa kính`).
3. **Công nghệ (`/cong-nghe`)** — 4 trụ cột vật liệu & kỹ thuật kèm mô hình giải phẫu điểm chạm tương tác.
4. **Về VINALSTAR (`/gioi-thieu`)** — Hồ sơ pháp nhân, định hướng thương hiệu và cam kết chất lượng.
5. **Kiến thức (`/kien-thuc` & `/kien-thuc/:slug`)** — 8 chuyên đề hướng dẫn bảo dưỡng và chăm sóc xe có bộ lọc & tìm kiếm.
6. **Tin tức (`/tin-tuc` & `/tin-tuc/:slug`)** — Tin thương hiệu, công bố sản phẩm mới và hợp tác B2B.
7. **Đại lý (`/dai-ly`)** — Danh bạ điểm phân phối chính hãng (lọc theo tỉnh thành/từ khóa) và biểu mẫu đăng ký Gara/Đại lý.
8. **Liên hệ (`/lien-he`)** — Cổng liên hệ 4 luồng nhu cầu (Tư vấn chung, Hợp tác Gara, Đăng ký Nhà phân phối, Hỗ trợ kỹ thuật).

---

## 3. Lệnh vận hành nhanh

```bash
# Cài đặt thư viện
npm install --legacy-peer-deps

# Kiểm tra kiểu TypeScript & chạy bộ kiểm thử đơn vị
npm run lint
npx tsx --test src/utils/*.test.ts

# Dựng bản tối ưu (Client + SSR) và khởi chạy ở cổng 3000
npm run build
npm run preview
```

Để cập nhật thông tin doanh nghiệp, mã đo lường (GA4, Meta Pixel, TikTok Pixel) và kết nối Google Sheet nhận form mà không cần Backend riêng, xem hướng dẫn chi tiết tại `HUONG-DAN-DIEN-THONG-TIN.md`.
