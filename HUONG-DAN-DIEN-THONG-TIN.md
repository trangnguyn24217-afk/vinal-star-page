# Điền thông tin cho web VINAL AUTO

Mọi thứ dưới đây điền trong `src/config.js`, trừ khi ghi khác. Mục nào chưa điền thì khách không nhìn thấy.

## 1. Điền trước khi mở web

| Cần điền | Tên trong tệp | Ghi chú |
| --- | --- | --- |
| Số Zalo | `ZALO_SDT` | Chỉ ghi số. Có Zalo thì nút nhắn tin tự chuyển từ Messenger sang Zalo |
| Web đặt hàng chung | `WEB_DAT_HANG_URL` | Chỉ điền khi có web bán đủ mọi sản phẩm. Hiện nút "Đặt hàng" ở mọi trang sản phẩm |
| Web tra cứu theo xe | `WEB_TRA_CUU_URL` | Hiện nút "Tra cỡ theo xe" ở trang gạt mưa, lọc gió và bài viết |
| Facebook, Shopee, TikTok | `KENH_PHAN_PHOI` | Đã gắn. Đổi link thì sửa `url`, bỏ phần sau dấu `?` |
| Mã số thuế, email, giờ làm việc | `DOANH_NGHIEP` | Hiện ở cuối trang, Giới thiệu, Liên hệ |
| Chính sách đại lý | `CHINH_SACH_DAI_LY` | Chiết khấu, đơn đầu tiên, đổi trả |
| Giá bán | `GIA_BAN` | Ví dụ `'239.000đ/chiếc'`. Chỉ điền giá đang bán thật, đổi giá trên Shopee thì sửa ở đây |
| Tên miền | `SITE_URL` | Đang ghi `https://vinalauto.vn`, đổi nếu dùng tên miền khác |

Bảo hành và xuất xứ từng sản phẩm, mã và hạn sử dụng của viên sủi: điền ở `src/data/products.js`, mục `thong_so`.

Link trang giới thiệu riêng của từng sản phẩm nằm ở `trang_rieng` trong cùng tệp. Gạt mưa, lọc gió và viên sủi đã gắn trang trên vinalstar.store. Web tự thêm mã theo dõi `utm_source=website`, nên đừng dán link có sẵn `utm_source=qr`.

## 2. Nhận form về Google Sheet

1. Tạo một Google Sheet mới bằng tài khoản công ty.
2. Vào **Tiện ích mở rộng > Apps Script**, xóa hết chữ có sẵn, dán nội dung tệp `huong-dan/google-sheet-nhan-form.gs`.
3. Điền `MA_BI_MAT` một chuỗi tự nghĩ, dài từ 16 ký tự. Muốn nhận email khi có khách thì điền `EMAIL_BAO_TIN`. Bấm lưu.
4. Bấm **Triển khai > Tùy chọn triển khai mới**, chọn loại **Ứng dụng web**. Mục thực thi chọn **Tôi**, mục quyền truy cập chọn **Bất kỳ ai**. Cấp quyền khi Google hỏi.
5. Chép đường dẫn có đuôi `/exec`.
6. Trong phần Secrets (biến môi trường) của nơi chạy web, thêm:
   - `FORM_WEBHOOK_URL`: đường dẫn vừa chép
   - `FORM_WEBHOOK_SECRET`: đúng chuỗi `MA_BI_MAT`
7. Gửi thử một form trên web. Bảng sẽ tự tạo trang "Khách từ web".

Không dán đường dẫn này vào `src/config.js`, vì tệp đó khách xem được. Bảng có số điện thoại khách nên chỉ chia sẻ cho người cần gọi.

## 3. Đo lường

- **Google Analytics:** mã dạng `G-...` điền vào `GA4_ID`.
- **Meta Pixel:** dãy số điền vào `META_PIXEL_ID`. Trong Trình quản lý sự kiện, để **tắt** mục so khớp nâng cao tự động, vì trang Chính sách bảo mật đang ghi rằng web không gửi họ tên, số điện thoại cho Meta.
- **TikTok Pixel:** điền vào `TIKTOK_PIXEL_ID`. Cũng để **tắt** so khớp nâng cao tự động.
- **Search Console:** chọn cách xác minh bằng thẻ HTML, chỉ chép phần trong `content="..."` vào `GOOGLE_SITE_VERIFICATION`. Xác minh xong, gửi sơ đồ trang `/sitemap.xml`.

Các mã chỉ chạy sau khi khách bấm Đồng ý. Điền xong hãy tự mở web, bấm Đồng ý và kiểm tra bằng Meta Pixel Helper, TikTok Pixel Helper.

## 4. Thêm video, đánh giá, bài viết

- **Video sản phẩm:** dán link YouTube hoặc tệp MP4 vào `video_url` trong `src/data/products.js`.
- **Đánh giá của khách:** thêm vào `DANH_GIA_KHACH`. Chỉ dùng đánh giá thật, che bớt tên khách.
- **Bài viết:** chép một khối trong `src/data/articles.ts`, đổi `slug` và nội dung.
- **Ảnh công ty:** chép ảnh vào `public/images/cong-ty/`, điền đường dẫn vào mục `company` trong `src/data/images.js`.

## 5. Danh sách ảnh và video cần chụp

Chụp ban ngày, điện thoại nằm ngang, lau sạch ống kính.

1. Toàn cảnh kho, thấy kệ hàng gọn gàng.
2. Nhân viên đóng gói đơn hàng.
3. Kệ lọc gió xếp theo mã.
4. Đội ngũ trước cửa công ty hoặc biển hiệu.
5. Lắp gạt mưa lên xe thật.
6. Thay lọc gió trên xe thật, lọc cũ đặt cạnh lọc mới.
7. Video 15–30 giây: chà VN-TOK nửa kính, quay một lần không cắt.

Ai có mặt trong ảnh thì xin phép trước khi đăng.

## 6. Hồ sơ Google Maps

Link Maps đang gắn trên web mới là ghim địa chỉ, chưa có tên công ty. Tạo hồ sơ tại google.com/business với đúng tên và địa chỉ như trên web, kéo ghim về đúng cửa, rồi thay link mới vào `GOOGLE_MAPS_URL` và tọa độ vào `GOOGLE_MAPS_TOA_DO`:

- **Tên:** VINAL AUTO
- **Danh mục:** Cửa hàng phụ tùng ô tô
- **Địa chỉ:** Số nhà 21/50/9, ngõ 201, đường Phúc Lợi, phường Phúc Lợi, Hà Nội
- **Mô tả:** Công ty TNHH VINAL nhập khẩu và phân phối phụ kiện ô tô thương hiệu VINALSTAR: gạt mưa, lọc gió điều hòa, kem tẩy ố kính và viên sủi rửa kính. Tư vấn đúng cỡ theo dòng xe, đời xe. Nhận hợp tác với gara, trung tâm chăm sóc xe và cửa hàng phụ kiện.

Nếu địa chỉ không đón khách tới mua, chọn ẩn địa chỉ và chỉ ghi khu vực phục vụ.
