import { ARTICLES, type Article } from './articles';
import { IMAGES } from './images';
import { PRODUCTS, type Product } from './products';

export interface ProductCategory {
  id: number;
  slug: string;
  name: string;
  englishName: string;
  shortDescription: string;
  heroImageUrl: string;
  iconName: string;
  sortOrder: number;
  productCount: number;
}

export interface DealerRecord {
  id: number;
  slug: string;
  name: string;
  dealerType: string;
  province: string;
  district: string;
  address: string;
  phone: string;
  businessHours: string;
  latitude: number | null;
  longitude: number | null;
  googleMapsUrl: string;
  servicesOffered: string;
  isAuthorized: boolean;
}

export interface AnnouncementConfig {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

const [baseGatMua, baseLocGio, baseTayO, baseVienSui] = PRODUCTS;

export const INITIAL_BRAND_PRODUCTS: Product[] = [
  {
    ...baseGatMua,
    slug: 'gat-mua-aeroglide',
    danh_muc_slug: 'he-thong-gat-mua',
    danh_muc_ten: 'Hệ thống gạt mưa',
    ten_nhom: 'Gạt mưa AeroGlide',
    ten_dong: 'Gạt Mưa Thân Mềm VINALSTAR AeroGlide',
    ten_noi_bat: 'AeroGlide',
    cau_ngan: 'Thân mềm không khung xương, cánh gió TPE liền khối, lưỡi phủ Graphite Nano.',
    mo_ta_ngan:
      'Gạt mưa thân mềm, không khung xương. Thanh thép đàn hồi 14 mm trải đều lực ép dọc theo lưỡi. Lưỡi cao su thiên nhiên phủ Graphite Nano để giảm ma sát và hạn chế tiếng rít.',
    ma: 'VN-GMTM',
    noi_bat: true,
    kieu_the: 'anh',
    anh_dai_dien: IMAGES.canh.gatTren,
    cong_nghe_tom_tat:
      'Cấu trúc thanh phẳng (Flat Beam) kết hợp sống thép carbon cao bản 14 mm định hình nhiệt và cánh lướt gió TPE liền khối. Bề mặt lưỡi cao su thiên nhiên phủ Graphite Nano giúp giảm hệ số ma sát trượt khi đảo chiều trên kính ướt.',
    tuong_thich_ghi_chu:
      '7 kích thước tiêu chuẩn từ 14 inch (350 mm) đến 26 inch (650 mm). Trang bị đế nối đa năng kiểu nút bấm — cần đối chiếu đúng chiều dài từng bên (bên lái / bên phụ) và chuẩn ngàm cần gạt theo đời xe.',
    thong_so: [
      { nhan: 'Mã sản phẩm', gia_tri: 'VN-GMTM' },
      { nhan: 'Dòng sản phẩm', gia_tri: 'VINALSTAR AeroGlide' },
      { nhan: 'Kiểu gạt', gia_tri: 'Thân mềm không khung xương, cánh gió TPE liền khối' },
      { nhan: 'Khung đàn hồi', gia_tri: 'Thép carbon cao bản 14 mm, định hình nhiệt' },
      {
        nhan: 'Kích thước (inch – mm)',
        gia_tri: '14 – 350, 16 – 400, 18 – 450, 20 – 500, 22 – 550, 24 – 600, 26 – 650',
      },
      { nhan: 'Chất liệu lưỡi', gia_tri: 'Cao su thiên nhiên' },
      { nhan: 'Lớp phủ bề mặt', gia_tri: 'Graphite Nano' },
      { nhan: 'Kiểu ngàm', gia_tri: 'Đế nối đa năng kiểu nút bấm' },
      { nhan: 'Độ bền', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Bảo hành', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Xuất xứ', gia_tri: '[CẦN ĐIỀN]' },
    ],
  },
  {
    ...baseGatMua,
    slug: 'gat-mua-three-glide',
    danh_muc_slug: 'he-thong-gat-mua',
    danh_muc_ten: 'Hệ thống gạt mưa',
    ten_nhom: 'Gạt mưa THREE-GLIDE',
    ten_dong: 'Gạt Mưa 3 Khúc Khí Động Học VINALSTAR THREE-GLIDE',
    ten_noi_bat: 'THREE-GLIDE',
    cau_ngan: 'Khung thép nhớ SK5 với 8 điểm lực ép, vỏ 3 đoạn khí động học, lưỡi phủ Graphite Nano.',
    mo_ta_ngan:
      'Dòng gạt mưa 3 khúc (Hybrid) VINALSTAR THREE-GLIDE kết hợp bộ khung thép nhớ cao carbon SK5 phân bổ lực qua 8 điểm tỳ với vỏ che 3 đoạn khí động học và lưỡi cao su thiên nhiên phủ Graphite Nano.',
    ma: 'VN-GM',
    noi_bat: true,
    kieu_the: 'anh',
    trang_rieng: null,
    cong_nghe_tom_tat:
      'Cấu trúc Hybrid kết hợp lực tỳ cơ khí ổn định của khung xương đa điểm (8 điểm phân bổ lực ép trên nền thép nhớ cao carbon SK5) cùng vỏ che 3 đoạn khí động học hạn chế sức nâng của gió.',
    tuong_thich_ghi_chu:
      '7 kích thước từ 14 inch (350 mm) đến 26 inch (650 mm), sử dụng đầu nối lắp nhanh tương thích các dòng xe phổ thông.',
    huy_hieu: [
      { icon: 'shield', nhan: 'Thép nhớ SK5 – 8 điểm ép' },
      { icon: 'wind', nhan: 'Vỏ 3 khúc khí động học' },
      { icon: 'droplets', nhan: 'Lưỡi phủ Graphite Nano' },
    ],
    tinh_nang: [
      {
        tieu_de: 'Khung thép nhớ cao carbon SK5',
        mo_ta: 'Hệ khung cơ khí chia tải qua 8 điểm lực ép giúp lưỡi cao su bám sát độ cong kính lái.',
      },
      {
        tieu_de: 'Vỏ che 3 đoạn khí động học',
        mo_ta: 'Che chắn khớp nối bên trong khỏi bụi bẩn và giữ thân gạt đầm chắc trước luồng gió ngược.',
      },
      {
        tieu_de: 'Lưỡi cao su phủ Graphite Nano',
        mo_ta: 'Cao su thiên nhiên phủ Graphite Nano giảm ma sát khi đảo chiều gạt và hạn chế kêu rít.',
      },
    ],
    thong_so: [
      { nhan: 'Mã sản phẩm', gia_tri: 'VN-GM' },
      { nhan: 'Dòng sản phẩm', gia_tri: 'VINALSTAR THREE-GLIDE' },
      { nhan: 'Kiểu gạt', gia_tri: 'Thân 3 khúc khí động học (3-Section Hybrid)' },
      { nhan: 'Khung chịu lực', gia_tri: 'Thép nhớ cao carbon SK5, 8 điểm phân bổ lực ép' },
      {
        nhan: 'Kích thước (inch – mm)',
        gia_tri: '14 – 350, 16 – 400, 18 – 450, 20 – 500, 22 – 550, 24 – 600, 26 – 650',
      },
      { nhan: 'Chất liệu lưỡi', gia_tri: 'Cao su thiên nhiên' },
      { nhan: 'Lớp phủ bề mặt', gia_tri: 'Graphite Nano' },
      { nhan: 'Kiểu ngàm', gia_tri: 'Đầu nối lắp nhanh' },
      { nhan: 'Bảo hành', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Xuất xứ', gia_tri: '[CẦN ĐIỀN]' },
    ],
    diem_cham: [],
  },
  {
    ...baseLocGio,
    danh_muc_slug: 'loc-khi-noi-that',
    danh_muc_ten: 'Lọc khí & Chăm sóc nội thất',
    ten_nhom: 'Lọc gió điều hòa',
    noi_bat: true,
    kieu_the: 'anh',
    anh_dai_dien: IMAGES.canh.locGio,
    cong_nghe_tom_tat:
      'Cấu trúc lọc kép kết hợp giấy lọc sợi composite cấp F6 xếp nếp dày giữ bụi mịn, phấn hoa cùng lớp than hoạt tính tổ ong chỉ số Iodine 800 mg/g hấp phụ mùi ẩm mốc, khói xe.',
    tuong_thich_ghi_chu:
      'Hơn 30 mã kích thước D×R×C (mm) chuẩn theo từng dòng xe và đời xe phổ biến tại Việt Nam, bao quanh bằng đệm mút kín khít hộc lọc.',
  },
  {
    ...baseLocGio,
    slug: 'loc-gio-dieu-hoa-cao-cap',
    danh_muc_slug: 'loc-khi-noi-that',
    danh_muc_ten: 'Lọc khí & Chăm sóc nội thất',
    ten_nhom: 'Lọc gió Cao cấp VN-LGDH-V',
    ten_dong: 'Lọc Gió Điều Hòa Ô Tô VINALSTAR (Bản Cao Cấp Mặt Trắng)',
    ten_noi_bat: 'Lọc gió VN-LGDH-V',
    cau_ngan: 'Phiên bản cao cấp mặt trắng VN-LGDH-V, lọc kép sợi composite F6 & than hoạt tính Iodine 800.',
    mo_ta_ngan:
      'Phiên bản hoàn thiện mặt trắng cao cấp (mã VN-LGDH-V) thuộc hệ lọc gió điều hòa hai lớp VINALSTAR, kết hợp giấy lọc cấp F6 và than hoạt tính Iodine 800 mg/g ở 3 quy cách kích thước chuyên biệt.',
    ma: 'VN-LGDH-V',
    noi_bat: false,
    anh_dai_dien: baseLocGio.bo_anh[5] || baseLocGio.anh_dai_dien,
    anh_tach_nen: baseLocGio.bo_anh[5] || baseLocGio.anh_tach_nen,
    cong_nghe_tom_tat:
      'Lọc kép giấy sợi composite cấp F6 và than hoạt tính chỉ số Iodine 800 mg/g với khung viền định hình chính xác.',
    tuong_thich_ghi_chu:
      '3 quy cách kích thước D×R×C hiện có: 215×190×29 mm, 218×197×35 mm và 210×205×29 mm.',
    thong_so: [
      { nhan: 'Mã sản phẩm', gia_tri: 'VN-LGDH-V' },
      { nhan: 'Phiên bản', gia_tri: 'Mặt trắng (Bản cao cấp)' },
      { nhan: 'Kích thước D×R×C (mm)', gia_tri: '215×190×29, 218×197×35, 210×205×29 mm' },
      { nhan: 'Vật liệu lọc', gia_tri: 'Giấy lọc sợi composite cấp F6, than hoạt tính' },
      { nhan: 'Chỉ số than hoạt tính', gia_tri: 'Iodine 800 mg/g' },
      {
        nhan: 'Chu kỳ kiểm tra',
        gia_tri: 'Kiểm tra sau 6 tháng hoặc 8.000 – 10.000 km; thay ngay khi bẩn hoặc có mùi',
      },
      { nhan: 'Bảo hành', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Xuất xứ', gia_tri: '[CẦN ĐIỀN]' },
    ],
  },
  {
    ...baseTayO,
    danh_muc_slug: 'cham-soc-kinh-lai',
    danh_muc_ten: 'Chăm sóc kính lái',
    noi_bat: true,
    kieu_the: 'anh',
    anh_dai_dien: IMAGES.canh.tayO,
    cong_nghe_tom_tat:
      'Ứng dụng hạt đánh bóng quang học mịn Cerium Dioxide (CeO₂) trên nền cao lanh và glycerol, giúp bóc tách màng dầu giao thông và cặn khoáng canxi bám chặt trên mặt kính ngoài.',
    tuong_thich_ghi_chu:
      'Chỉ sử dụng cho mặt kính bên ngoài ô tô. Tuyệt đối không dùng cho mặt trong kính (phim cách nhiệt), gương nhựa, sơn xe hay nội thất.',
  },
  {
    ...baseVienSui,
    danh_muc_slug: 'cham-soc-kinh-lai',
    danh_muc_ten: 'Chăm sóc kính lái',
    noi_bat: true,
    kieu_the: 'anh',
    anh_dai_dien: IMAGES.canh.vienSui,
    cong_nghe_tom_tat:
      'Cơ chế phản ứng sủi tự khuếch tán (Sodium Bicarbonate + Fumaric Acid) phân tán đồng nhất chất hoạt động bề mặt Sodium Lauryl Sulfate trong 4 lít nước sạch mà không cần đong khuấy.',
    tuong_thich_ghi_chu:
      'Phù hợp cho bình chứa nước rửa kính của mọi dòng xe ô tô (tỷ lệ chuẩn 1 viên 4g cho 4 lít nước sạch; 1 lọ 15 viên pha được 60 lít).',
  },
];

export const INITIAL_CATEGORIES: ProductCategory[] = [
  {
    id: 1,
    slug: 'he-thong-gat-mua',
    name: 'Hệ thống gạt mưa',
    englishName: 'Wiper Systems',
    shortDescription:
      'Thanh gạt mưa khí động học lưỡi cao su thiên nhiên phủ Graphite Nano: dòng thân mềm AeroGlide và dòng 3 khúc THREE-GLIDE.',
    heroImageUrl: '/images/gat-mua/gat-mua-in-use.webp',
    iconName: 'wind',
    sortOrder: 1,
    productCount: 2,
  },
  {
    id: 2,
    slug: 'cham-soc-kinh-lai',
    name: 'Chăm sóc kính lái',
    englishName: 'Windshield Care',
    shortDescription:
      'Giải pháp duy trì độ trong quang học cho kính ô tô: kem tẩy màng dầu & cặn canxi VN-TOK và viên sủi nước rửa kính cô đặc.',
    heroImageUrl: '/images/vien-sui/vien-sui-hop-va-lo.webp',
    iconName: 'droplets',
    sortOrder: 2,
    productCount: 2,
  },
  {
    id: 3,
    slug: 'loc-khi-noi-that',
    name: 'Lọc khí & Chăm sóc nội thất',
    englishName: 'Interior & Cabin Care',
    shortDescription:
      'Lọc gió điều hòa hai lớp kết hợp giấy lọc sợi composite cấp F6 và than hoạt tính chỉ số Iodine 800 mg/g.',
    heroImageUrl: '/images/loc-gio/loc-gio-hai-mat.webp',
    iconName: 'shield',
    sortOrder: 3,
    productCount: 2,
  },
  {
    id: 4,
    slug: 'cham-soc-be-mat',
    name: 'Chăm sóc bề mặt',
    englishName: 'Surface Care',
    shortDescription:
      'Giải pháp chuyên sâu làm sạch và phục hồi bề mặt kính, ngoại vi xe hơi theo quy chuẩn an toàn vật liệu.',
    heroImageUrl: '/images/tay-o-kinh/vntok-thuc-te.webp',
    iconName: 'sparkles',
    sortOrder: 4,
    productCount: 1,
  },
  {
    id: 5,
    slug: 'cham-soc-ngoai-that',
    name: 'Chăm sóc ngoại thất',
    englishName: 'Exterior Care',
    shortDescription:
      'Danh mục định hướng phát triển các giải pháp làm sạch và bảo dưỡng ngoại thất ô tô thương hiệu VINALSTAR.',
    heroImageUrl: '',
    iconName: 'car',
    sortOrder: 5,
    productCount: 0,
  },
  {
    id: 6,
    slug: 'phu-kien-o-to',
    name: 'Phụ kiện ô tô',
    englishName: 'Automotive Accessories',
    shortDescription:
      'Danh mục định hướng mở rộng cho phụ kiện tiện ích và vật tư bảo dưỡng định kỳ chính hãng VINALSTAR.',
    heroImageUrl: '',
    iconName: 'wrench',
    sortOrder: 6,
    productCount: 0,
  },
];

export const INITIAL_NEWS: Article[] = [
  {
    slug: 'ra-mat-nen-tang-thuong-hieu-vinalstar-brand-hub',
    tieu_de: 'Công bố nền tảng thông tin sản phẩm & kỹ thuật chính thức của VINALSTAR',
    tom_tat:
      'Công ty TNHH VINAL (VINAL AUTO) chuẩn hóa hệ thống tra cứu thông số kỹ thuật, sơ đồ cấu tạo và hướng dẫn sử dụng an toàn cho thương hiệu phụ kiện ô tô VINALSTAR.',
    ngay: '2026-12-30',
    san_pham: 'gat-mua-aeroglide',
    chuyen_muc: 'Tin thương hiệu',
    loai_bai: 'news',
    anh: IMAGES.tachNen.aeroTren,
    noi_dung: [
      {
        loai: 'p',
        chu: 'Nhằm giúp chủ xe đối chiếu thông số kỹ thuật minh bạch trước khi lựa chọn vật tư bảo dưỡng, Công ty TNHH VINAL chính thức vận hành cổng thông tin thương hiệu VINALSTAR.',
      },
      { loai: 'h2', chu: 'Minh bạch vật liệu & giới hạn sử dụng' },
      {
        loai: 'p',
        chu: 'Mỗi dòng sản phẩm thuộc hệ sinh thái VINALSTAR — từ gạt mưa thân mềm AeroGlide (VN-GMTM), gạt mưa 3 khúc THREE-GLIDE (VN-GM), lọc gió điều hòa hai lớp VN-LGDH / VN-LGDH-V đến kem tẩy ố kính VN-TOK và viên sủi nước rửa kính — đều được công bố rõ cấu tạo vật liệu, quy cách kích thước và lưu ý an toàn.',
      },
      { loai: 'h2', chu: 'Đặt mua thuận tiện trên gian hàng Shopee chính hãng' },
      {
        loai: 'p',
        chu: 'Từ mọi trang sản phẩm, khách hàng có thể xem thông số chi tiết và chuyển trực tiếp tới gian hàng Shopee chính hãng của VINALSTAR để đặt mua an tâm.',
      },
    ],
  },
  {
    slug: 'gioi-thieu-kem-tay-o-kinh-vntok-lien-tay-cam',
    tieu_de: 'Giới thiệu kem tẩy ố & màng dầu kính ô tô VN-TOK thiết kế liền đế chà',
    tom_tat:
      'Dòng sản phẩm mới VN-TOK (100g) ứng dụng hoạt chất Cerium Dioxide tích hợp sẵn tay cầm và đế mút chà tiện dụng theo tiêu chuẩn Q/LDKj76-2024.',
    ngay: '2026-12-29',
    san_pham: 'tay-o-kinh',
    chuyen_muc: 'Tin sản phẩm',
    loai_bai: 'news',
    anh: IMAGES.tachNen.tokTach,
    noi_dung: [
      {
        loai: 'p',
        chu: 'VINALSTAR bổ sung dòng sản phẩm Kem tẩy ố kính ô tô VN-TOK (100g) vào nhóm giải pháp Chăm sóc kính lái, hướng tới nhu cầu xử lý màng dầu gây lóa đèn ban đêm và vết ố cặn khoáng trên mặt kính ngoài.',
      },
      { loai: 'h2', chu: 'Thiết kế công thái học liền đế chà' },
      {
        loai: 'p',
        chu: 'Thay vì phải chuẩn bị chai dung dịch và mút chà rời, VN-TOK tích hợp bình chứa 100g ngay trong thân tay cầm cùng đế mút có lỗ cấp kem trung tâm và nắp đậy khóa xoay bảo vệ.',
      },
      { loai: 'h2', chu: 'Công bố rõ thành phần & quy chuẩn an toàn' },
      {
        loai: 'p',
        chu: 'Sản phẩm công bố đầy đủ thành phần gồm Cerium Dioxide, cao lanh, glycerol, citral và nước theo tiêu chuẩn cơ sở Q/LDKj76-2024, đi kèm hướng dẫn bảo hộ chi tiết trên trang sản phẩm.',
      },
    ],
  },
];

export function findBrandProductBySlug(
  slug: string,
  list: Product[] = INITIAL_BRAND_PRODUCTS
): Product | undefined {
  const direct = list.find((p) => p.slug === slug);
  if (direct) return direct;
  if (slug === 'gat-mua') {
    return list.find((p) => p.slug === 'gat-mua-aeroglide') || PRODUCTS[0];
  }
  if (slug === 'gat-mua-aeroglide') {
    return list.find((p) => p.slug === 'gat-mua') || INITIAL_BRAND_PRODUCTS[0];
  }
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategorySlug(
  categorySlug: string,
  products: Product[] = INITIAL_BRAND_PRODUCTS
): Product[] {
  if (!categorySlug || categorySlug === 'all') return products;
  if (categorySlug === 'cham-soc-be-mat') {
    return products.filter(
      (p) => p.danh_muc_slug === 'cham-soc-be-mat' || p.slug === 'tay-o-kinh'
    );
  }
  return products.filter((p) => p.danh_muc_slug === categorySlug);
}

export function useBrandHubData() {
  return {
    categories: INITIAL_CATEGORIES,
    products: INITIAL_BRAND_PRODUCTS,
    knowledgeArticles: ARTICLES,
    newsArticles: INITIAL_NEWS,
  };
}
