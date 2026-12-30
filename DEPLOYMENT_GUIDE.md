# DEPLOYMENT GUIDE — VINALSTAR BRAND HUB

## 1. Biến môi trường (`.env`)

Sao chép `.env.example` thành `.env` tại thư mục dự án khi triển khai lên máy chủ thật:

```env
APP_URL="https://vinalstar.com"
PORT=3000
FORM_WEBHOOK_URL=""
FORM_WEBHOOK_SECRET=""
```

- `FORM_WEBHOOK_URL` & `FORM_WEBHOOK_SECRET`: Kết nối trực tiếp tới Google Sheet nhận khách hàng và đối tác đại lý theo hướng dẫn từng bước trong `HUONG-DAN-DIEN-THONG-TIN.md`.

## 2. Quy trình Dựng & Chạy Production

```bash
npm install --legacy-peer-deps
npm run build
npm run preview
```

Ứng dụng lắng nghe tại `0.0.0.0:3000`, sẵn sàng đặt sau Cloudflare, Nginx, Caddy, Render, Railway hoặc Vercel.

## 3. Chia sẻ nhanh từ máy cá nhân cho đối tác xem thử

Khi máy chủ đang chạy ở cổng `3000`, mở đường hầm HTTPS công khai bằng `ngrok`:

```bash
ngrok http 3000
```
