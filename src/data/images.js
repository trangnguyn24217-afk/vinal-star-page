/**
 * ============================================================================
 * QUẢN LÝ HÌNH ẢNH – CÔNG TY VINAL AUTO & THƯƠNG HIỆU VINALSTAR
 * ============================================================================
 * Ảnh nằm trong /public/images/. Mỗi ảnh có thêm bản thu nhỏ -480w / -960w
 * để điện thoại tải nhanh. Vị trí chưa có ảnh thật để src: '' thì web tự ẩn.
 */

function anh(slotId, path, width, height, alt, { widths = [480, 960], fit = 'cover', sizes = '(max-width: 768px) 100vw, 50vw' } = {}) {
  const base = `/images/${path}`;
  const small = widths.filter((w) => w < width).map((w) => `${base}-${w}w.webp ${w}w`);
  return {
    slotId,
    src: `${base}.webp`,
    srcSet: [...small, `${base}.webp ${width}w`].join(', '),
    sizes,
    alt,
    width,
    height,
    fit,
  };
}

const S480 = { widths: [480] };
const NONE = { widths: [] };

/* ---- Gạt mưa: ảnh chụp thật AeroGlide (VN-GMTM) ---- */
const aeroLuoi = anh('aero-luoi', 'gat-mua/aeroglide-luoi-cao-su', 1400, 1923, 'Gạt mưa thân mềm VINALSTAR AeroGlide nhìn từ phía lưỡi cao su', { fit: 'contain' });
const aeroTren = anh('aero-tren', 'gat-mua/aeroglide-mat-tren', 1400, 1836, 'Mặt trên gạt mưa VINALSTAR AeroGlide với cánh gió liền khối', { fit: 'contain' });
const aeroThanh = anh('aero-thanh', 'gat-mua/aeroglide-nguyen-thanh', 495, 1066, 'Gạt mưa AeroGlide nguyên thanh', { ...NONE, fit: 'contain' });
const aeroTay = anh('aero-tay', 'gat-mua/aeroglide-tren-tay', 1240, 2380, 'Gạt mưa thân mềm AeroGlide đặt trên lòng bàn tay');
const aeroDau = anh('aero-dau', 'gat-mua/aeroglide-dau-luoi', 1280, 960, 'Cận cảnh đầu lưỡi gạt mưa AeroGlide');
const aeroDe = anh('aero-de', 'gat-mua/aeroglide-de-noi', 1280, 960, 'Cận cảnh đế nối gạt mưa AeroGlide');
const aeroNgam = anh('aero-ngam', 'gat-mua/aeroglide-ngam-lap', 800, 600, 'Ngàm lắp của gạt mưa AeroGlide nhìn từ phía cần gạt', S480);
const gatMuaMua = anh('gat-mua-troi-mua', 'gat-mua/gat-mua-in-use', 1440, 960, 'Gạt mưa ô tô 3 khúc hoạt động trên kính lái dưới trời mưa');

/* ---- Lọc gió điều hòa ---- */
const locHaiMat = anh('loc-hai-mat', 'loc-gio/loc-gio-hai-mat', 829, 891, 'Lọc gió điều hòa ô tô VINALSTAR: mặt than hoạt tính và mặt giấy lọc xanh', { ...S480, fit: 'contain' });
const locXanh = anh('loc-xanh', 'loc-gio/loc-gio-mat-xanh', 618, 627, 'Lọc gió điều hòa ô tô VINALSTAR mặt xanh', { ...NONE, fit: 'contain' });
const locTrang = anh('loc-trang', 'loc-gio/loc-gio-nen-trang', 1200, 1200, 'Lọc gió điều hòa ô tô VINALSTAR viền trắng với lớp than hoạt tính', { fit: 'contain' });
const locGiay = anh('loc-giay', 'loc-gio/can-canh-giay-loc', 900, 1200, 'Cận cảnh nếp gấp giấy lọc màu xanh', S480);
const locThan = anh('loc-than', 'loc-gio/can-canh-than-hoat-tinh', 900, 1200, 'Cận cảnh lớp than hoạt tính dạng tổ ong', S480);

/* ---- Tẩy ố kính VN-TOK ---- */
const tokTach = anh('tok-tach', 'tay-o-kinh/vntok-tach-nen', 648, 961, 'Kem tẩy ố kính ô tô VINALSTAR VN-TOK 100g, tay cầm liền đế chà', { ...S480, fit: 'contain' });
const tokThat = anh('tok-that', 'tay-o-kinh/vntok-thuc-te', 960, 960, 'Ảnh chụp thật VN-TOK 100g kèm hộp và mút chà', S480);
const tokCauTao = anh('tok-cau-tao', 'tay-o-kinh/vntok-cau-tao', 900, 900, 'Tay cầm liền đế chà mút và nắp đậy trong suốt của VN-TOK', { ...S480, fit: 'contain' });
const tokThanhPhan = anh('tok-thanh-phan', 'tay-o-kinh/vntok-thanh-phan', 900, 900, 'Thành phần kem tẩy ố kính VN-TOK theo nhãn sản phẩm', { ...S480, fit: 'contain' });
const tokThongSo = anh('tok-thong-so', 'tay-o-kinh/vntok-thong-so', 900, 900, 'Thông số và lưu ý sử dụng kem tẩy ố kính VN-TOK', { ...S480, fit: 'contain' });

const buocTok = (n, alt) => anh(`tok-buoc-${n}`, `tay-o-kinh/vntok-buoc-${n}`, 752, 420, alt, { ...NONE, sizes: '(max-width: 640px) 100vw, 25vw' });
const buocLoc = (n, h, alt) => anh(`loc-buoc-${n}`, `loc-gio/thay-loc-buoc-${n}`, 786, h, alt, { ...S480, sizes: '(max-width: 640px) 100vw, 25vw' });

/* ---- Viên sủi rửa kính (ảnh lấy từ trang vinalstar.store) ---- */
const suiTach = anh('sui-tach', 'vien-sui/vien-sui-tach-nen', 581, 707, 'Hộp, lọ và viên sủi nước rửa kính ô tô VINALSTAR', { ...S480, fit: 'contain' });
const suiHopLo = anh('sui-hop-lo', 'vien-sui/vien-sui-hop-va-lo', 861, 567, 'Hộp và lọ 15 viên sủi nước rửa kính VINALSTAR', S480);
const suiCanCanh = anh('sui-can-canh', 'vien-sui/vien-sui-can-canh', 729, 547, 'Viên sủi 4g đặt cạnh hộp và lọ', S480);
const suiTan = anh('sui-tan', 'vien-sui/vien-sui-tan-trong-nuoc', 787, 787, 'Viên sủi đang tan và sủi bọt trong nước', S480);
const suiBot = anh('sui-bot', 'vien-sui/vien-sui-bot-tren-kinh', 787, 787, 'Bọt làm sạch và giọt nước trên mặt kính', S480);
const buocSui = (n, w, h, alt) => anh(`sui-buoc-${n}`, `vien-sui/pha-buoc-${n}`, w, h, alt, { ...S480, sizes: '(max-width: 640px) 100vw, 33vw' });

const chuaCoAnh = (slotId, alt, placeholderLabel) => ({
  slotId, src: '', srcSet: '', sizes: '100vw', alt, placeholderLabel, width: 1200, height: 800, fit: 'cover',
});

/* ---- Ảnh cảnh đời sống ---- */
const viralHeroRainDrive = anh(
  'viral-hero-rain-drive',
  'viral/hero-rain-drive',
  1376,
  768,
  'Gạt mưa VINALSTAR quét trong kính lái giữa cơn mưa phố đêm hiện đại',
  { widths: [960], sizes: '100vw' }
);
const viralDenDoiDien = anh(
  'viral-den-doi-dien',
  'viral/den-doi-dien',
  1200,
  900,
  'Đèn xe loang trên mặt kính đọng nước mưa buổi tối',
  { widths: [960], sizes: '(max-width: 768px) 100vw, 55vw' }
);
const viralNhomSanPham = anh(
  'viral-nhom-san-pham',
  'viral/nhom-san-pham',
  1600,
  900,
  'Gạt mưa, lọc gió điều hòa, kem tẩy ố kính và viên sủi rửa kính VINALSTAR trên bàn trong gara',
  { widths: [960], sizes: '(max-width: 768px) 100vw, 568px' }
);
const viralKhoangLai = anh(
  'viral-khoang-lai',
  'viral/khoang-lai',
  1600,
  900,
  'Khoang lái ô tô trong phố buổi chiều',
  { widths: [960] }
);

/* ---- Ảnh sản phẩm thật đã tách nền, đặt vào bối cảnh dùng (tạo từ ảnh trong gat-mua, loc-gio, tay-o-kinh, vien-sui) ---- */
const canhSanPham = (slotId, file, alt) =>
  anh(slotId, `canh/${file}`, 1280, 960, alt, { sizes: '(max-width: 768px) 100vw, 660px' });
const canhGatTren = canhSanPham('canh-gat-tren', 'gat-mua-tren-kinh', 'Gạt mưa thân mềm VINALSTAR AeroGlide trên nền kính mưa');
const canhGatLuoi = canhSanPham('canh-gat-luoi', 'gat-mua-mat-luoi', 'Mặt lưỡi cao su của gạt mưa AeroGlide trên nền kính mưa');
const canhLocGio = canhSanPham('canh-loc-gio', 'loc-gio-hai-mat', 'Lọc gió điều hòa VINALSTAR: mặt than hoạt tính và mặt giấy lọc xanh');
const canhTayO = canhSanPham('canh-tay-o', 'tay-o-kinh-dem', 'Kem tẩy ố kính VINALSTAR VN-TOK trước ánh đèn phố đêm');
const canhVienSui = canhSanPham('canh-vien-sui', 'vien-sui-bo', 'Hộp, lọ và viên sủi rửa kính VINALSTAR');

export const IMAGES = {
  brand: {
    logo: {
      slotId: 'logo-header',
      src: '/images/brand/logo-vinalstar.webp',
      srcSet: '',
      sizes: '130px',
      alt: 'Logo VINALSTAR',
      width: 360,
      height: 159,
      fit: 'contain',
    },
    ogDefault: {
      slotId: 'og-default',
      src: '/og/trang-chu.jpg',
      srcSet: '',
      sizes: '1200px',
      alt: 'VINAL AUTO – Thương hiệu phụ kiện ô tô VINALSTAR',
      width: 1200,
      height: 630,
      fit: 'cover',
    },
  },

  /** Bộ ảnh chiến dịch hiện đại, trực quan cho trang chủ & sản phẩm */
  viral: {
    heroRainDrive: viralHeroRainDrive,
    denDoiDien: viralDenDoiDien,
    nhomSanPham: viralNhomSanPham,
    khoangLai: viralKhoangLai,
  },

  /** Ảnh sản phẩm thật đặt trong bối cảnh dùng: ảnh đại diện trên web */
  canh: { gatTren: canhGatTren, gatLuoi: canhGatLuoi, locGio: canhLocGio, tayO: canhTayO, vienSui: canhVienSui },

  /** Ảnh sản phẩm lớn ở đầu trang chủ (được tải trước để hiện nhanh) */
  hero: { ...aeroLuoi, sizes: '(max-width: 1024px) 70vw, 460px' },

  /** Lớp kính mưa: màn mở đầu trang chủ và nền dải liên hệ */
  kinhMua: anh('kinh-mua', 'nen/kinh-mua', 1920, 1200, '', { widths: [960], sizes: '100vw' }),

  /** Khung hình đầu của cảnh kính vẽ bằng WebGL; máy không chạy được thì thấy ảnh này */
  kinhMuaDem: anh('kinh-mua-dem', 'nen/kinh-mua-dem', 1600, 900, '', { widths: [960], sizes: '100vw' }),
  kinhMuaDemDoc: anh('kinh-mua-dem-doc', 'nen/kinh-mua-dem-doc', 920, 1360, '', { widths: [], sizes: '100vw' }),
  kinhDauDem: anh('kinh-dau-dem', 'nen/kinh-dau-dem', 1200, 752, 'Hình minh họa: đèn xe loang thành quầng khi kính bám màng dầu', { widths: [960] }),

  /** Ảnh đã tách nền, dùng cho đầu trang, menu và thẻ sản phẩm */
  tachNen: { aeroLuoi, aeroTren, aeroThanh, locHaiMat, locXanh, tokTach, suiTach },

  /** Ảnh cận cảnh trên trang chủ */
  canCanh: { aeroTay, aeroDau, aeroDe, aeroNgam, locGiay, locThan, suiTan, suiBot },

  /** Ảnh các bước sử dụng */
  buoc: {
    tok: [
      buocTok(1, 'Rửa sạch kính lái bằng nước'),
      buocTok(2, 'Lắc đều chai kem VN-TOK'),
      buocTok(3, 'Chà đế mút lên mặt kính'),
      buocTok(4, 'Rửa sạch kem trên kính'),
    ],
    loc: [
      buocLoc(1, 354, 'Hình vẽ mở ngăn chứa lọc gió sau hộp đồ ghế phụ'),
      buocLoc(2, 354, 'Hình vẽ rút lọc gió cũ ra'),
      buocLoc(3, 360, 'Hình vẽ lau sạch khoang chứa lọc'),
      buocLoc(4, 360, 'Hình vẽ lắp lọc gió mới vào'),
    ],
    sui: [
      buocSui(1, 750, 422, 'Thả viên sủi vào bình nước rửa kính'),
      buocSui(2, 790, 444, 'Đổ nước sạch vào bình nước rửa kính'),
      buocSui(3, 787, 443, 'Viên sủi tan trong nước'),
    ],
  },

  categories: {
    'gat-mua': gatMuaMua,
    'loc-gio-dieu-hoa': locHaiMat,
    'tay-o-kinh': tokTach,
    'vien-sui-rua-kinh': suiHopLo,
  },

  products: {
    gatMua: { gallery: [canhGatTren, aeroTren, aeroTay, aeroDe, aeroDau, aeroNgam, gatMuaMua] },
    locGio: { gallery: [canhLocGio, locHaiMat, locXanh, locThan, locGiay, locTrang] },
    tayOKinh: { gallery: [canhTayO, tokTach, tokThat, tokCauTao, tokThanhPhan, tokThongSo] },
    vienSui: { gallery: [canhVienSui, suiTach, suiHopLo, suiCanCanh, suiTan, suiBot] },
  },

  /**
   * ẢNH DOANH NGHIỆP: chưa có ảnh thật nên src để trống và web tự ẩn các khung này.
   * Khi có ảnh: chép vào /public/images/cong-ty/ rồi điền đường dẫn vào src.
   */
  company: {
    khoXuongDoiNgu: chuaCoAnh('company-overview', 'Kho hàng và đội ngũ VINAL AUTO', 'Kho hàng / Đội ngũ'),
    kho: chuaCoAnh('company-warehouse', 'Kho hàng VINAL AUTO', 'Kho hàng'),
    sanXuat: chuaCoAnh('company-production', 'Khu đóng gói VINAL AUTO', 'Đóng gói'),
    kiemDinh: chuaCoAnh('company-qc', 'Kiểm tra chất lượng tại VINAL AUTO', 'Kiểm tra chất lượng'),
    chungNhan: chuaCoAnh('company-certifications', 'Giấy chứng nhận của VINAL AUTO', 'Chứng nhận'),
    toanCanh: chuaCoAnh('company-panorama', 'Toàn cảnh cơ sở VINAL AUTO', 'Toàn cảnh'),
  },
};
