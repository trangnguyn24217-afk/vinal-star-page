# VINALSTAR BRAND HUB — REST API DOCUMENTATION

**Base URL:** `/api` (mounted on Express server `server.ts`, Port 3000)  
**Content Type:** `application/json`  
**Authentication for Admin Routes:** `Authorization: Bearer <HMAC-SHA256-Token>` (issued by `/api/admin/auth/setup` or `/api/admin/auth/login`, 12-hour TTL).

---

## 1. Public Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/bootstrap` | Returns full public Brand Hub state: `products`, `categories`, `technologies`, `vehicleFitments`, `dealers`, `articles`, `newsArticles`, `mediaAssets`, `campaigns`, `seoOverrides`. |
| `GET` | `/api/products` | Supports query params `?category=<slug>&material=<key>&q=<search>`. Returns filtered verified products. |
| `GET` | `/api/technologies` | Returns the 6 core VINALSTAR material engineering dossiers. |
| `GET` | `/api/compatibility` | Supports cascading query params `?make=&model=&year=&version=&q=`. Returns verified vehicle fitments. |
| `GET` | `/api/dealers` | Supports `?province=&type=&q=`. Returns verified dealers and distribution channels. |
| `POST` | `/api/forms/submit` | Submits a validated customer or B2B partnership inquiry (`formType`: `contact \| technical \| warranty \| dealer`). Validates Vietnamese phone, rejects honeypot spam, returns `{ ok: true, id }`. |
| `POST` | `/api/analytics/event` | Records a 1st-party conversion event (`eventName`, `path`, `payload`) for Admin Overview conversion metrics. |

### Example `POST /api/forms/submit` Request
```json
{
  "formType": "dealer",
  "ho_ten": "Nguyễn Văn Minh",
  "so_dien_thoai": "0988123456",
  "tinh_thanh": "Đà Nẵng",
  "ten_don_vi": "Gara Minh Phát Auto",
  "mo_hinh_kinh_doanh": "Gara sửa chữa & bảo dưỡng ô tô",
  "quy_mo_du_kien": "80 cặp gạt mưa + 40 lọc gió/tháng",
  "noi_dung": "Đề nghị gửi bảng quy cách SKU và chính sách đại lý khu vực miền Trung.",
  "dong_y_bao_mat": true
}
```

---

## 2. Admin Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/auth/status` | Returns `{ needsSetup: boolean, envPasscodeConfigured: boolean }` so `/admin` renders First-Run Setup vs. Sign-In. |
| `POST` | `/api/admin/auth/setup` | One-time Super Admin creation (`fullName`, `email`, `password` min 8 chars) when `needsSetup === true`. Returns `{ token, user }`. Returns `409 Conflict` once initialized. |
| `POST` | `/api/admin/auth/login` | Authenticates via `email` + `password` (verified with `scryptSync` + `timingSafeEqual`) or server `ADMIN_PASSCODE`. Returns `{ token, user }`. |
| `GET` | `/api/admin/auth/me` | Validates Bearer token and returns current user profile and RBAC role permissions. |

---

## 3. Protected Admin CRUD Endpoints (RBAC Enforced)

| Method | Endpoint | Required Resource & Action | Description |
|---|---|---|---|
| `GET` | `/api/admin/overview` | `overview:read` | Summary KPIs, 1st-party conversion totals, and latest inquiries. |
| `GET` | `/api/admin/inquiries` | `inquiries:read` | Lists customer & B2B inquiries filterable by `formType` and `status`. |
| `PATCH` | `/api/admin/inquiries/:id` | `inquiries:write` | Updates inquiry `status` (`new`, `in_progress`, `resolved`, `archived`) and `internalNote`. |
| `POST` / `PATCH` | `/api/admin/products` / `/:slug` | `products:write` | Creates or updates product specifications, SKU, and tech summaries. |
| `POST` / `PATCH` | `/api/admin/categories` / `/:slug` | `categories:write` | Creates or updates product categories. |
| `PATCH` | `/api/admin/technologies/:id` | `technology:write` | Updates core material engineering descriptions and safety notes. |
| `POST` / `DELETE` | `/api/admin/compatibility` / `/:id` | `technology:write` / `delete` | Adds or removes verified vehicle fitment records. |
| `POST` / `DELETE` | `/api/admin/articles` / `/:slug` | `articles:write` / `delete` | Publishes or removes Knowledge Center articles or Brand News stories. |
| `POST` / `DELETE` | `/api/admin/media` / `/:id` | `media:write` / `delete` | Adds (URL-sanitized via `isSafePublicUrl`) or deletes Brand Media Center assets. |
| `POST` / `PATCH` / `DELETE` | `/api/admin/dealers` / `/:id` | `dealers:write` / `delete` | Manages authorized dealers, garages, and official channels. |
| `PUT` | `/api/admin/seo` | `seo:write` | Saves dynamic per-route `title`, `description`, and `robots` SEO overrides. |
| `PATCH` | `/api/admin/campaigns/:slug` | `seo:write` | Toggles campaign active state or updates headline copy. |
| `GET` / `POST` / `PATCH` | `/api/admin/users` / `/:id` | `users:read` / `write` | Super Admin user & RBAC role management (`super_admin`, `content_editor`, `dealer_manager`, `analyst`). |

---

## 4. Role-Based Access Control (RBAC) Matrix

| Resource | `super_admin` | `content_editor` | `dealer_manager` | `analyst` |
|---|---|---|---|---|
| `overview` | Read | Read | Read | Read |
| `products` / `categories` / `technology` | Read / Write / Delete | Read / Write | Read | Read |
| `articles` | Read / Write / Delete | Read / Write / Delete | Read | Read |
| `media` / `seo` | Read / Write / Delete | Read / Write | Read | Read |
| `dealers` | Read / Write / Delete | Read | Read / Write / Delete | Read |
| `inquiries` | Read / Write / Delete | Read | Read / Write | Read |
| `users` | Read / Write / Delete | — | — | — |
