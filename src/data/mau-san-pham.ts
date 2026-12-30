/**
 * Màu nền của từng sản phẩm, lấy từ chính món hàng: bạc của thanh thép, xanh của giấy lọc,
 * cam của cổ chai VN-TOK, xanh ngọc của viên sủi. Ảnh trong /images/mau/ dùng đúng các màu này.
 */
export const MAU_SAN_PHAM: Record<string, string> = {
  'gat-mua-aeroglide': '#d3d5d7',
  'gat-mua-three-glide': '#d3d5d7',
  'loc-gio-dieu-hoa': '#bfddea',
  'loc-gio-dieu-hoa-cao-cap': '#bfddea',
  'tay-o-kinh': '#ef7d2d',
  'vien-sui-rua-kinh': '#5dbbad',
};

export const mauSanPham = (slug: string): string => MAU_SAN_PHAM[slug] ?? '#e6e7e8';
