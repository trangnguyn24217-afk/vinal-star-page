# TESTING PLAN — VINALSTAR BRAND HUB

## 1. Automated Verification Suites

- **TypeScript Static Type Check (`npm run lint` / `tsc --noEmit`):** Đảm bảo 100% tính nhất quán kiểu dữ liệu giữa cấu hình, kho sản phẩm, định tuyến SEO và toàn bộ linh kiện giao diện.
- **Routing, 301 Redirect & SEO Schema Tests (`src/utils/siteLogic.test.ts`):**
  - Kiểm tra đầy đủ các tuyến trang trụ cột (`/`, `/san-pham`, `/cong-nghe`, `/gioi-thieu`, `/kien-thuc`, `/tin-tuc`, `/dai-ly`, `/lien-he`, `/chinh-sach/*`) và trang `404`.
  - Kiểm tra chuyển hướng `301` từ mọi URL cũ sang URL chuẩn.
  - Kiểm tra sinh Schema.org `Organization`, `Product` (không gắn giá bán lẻ ảo), `Article`, `NewsArticle`, `BreadcrumbList` và `/sitemap.xml`.
- **Catalogue Integrity & Anti-Placeholder Leak Tests (`src/utils/catalogueLogic.test.ts`):**
  - Đảm bảo không một trường `[CẦN ĐIỀN]` nào bị lọt ra giao diện khách hàng ở bảng thông số, điểm chạm cấu tạo, khối kiểm chứng hoặc tài liệu tải về.
- **Motion & Accessibility Tests (`src/utils/motionLogic.test.ts`):**
  - Kiểm tra ngưỡng thu gọn thanh điều hướng và cấu hình đường cong chuyển động.

## 2. Production Build & SSR Smoke Verification

- Kiểm tra dựng gói Client (`dist/client`) và gói SSR (`dist/server/entry-server.js`) thành công không lỗi.
- Khởi chạy máy chủ `NODE_ENV=production` và xác minh kết xuất trực tiếp trên cổng `3000` cũng như qua đường truyền chia sẻ công khai.
