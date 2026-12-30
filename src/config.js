/**
 * ============================================================================
 * TỆP CẤU HÌNH TRUNG TÂM – CÔNG TY VINAL AUTO & THƯƠNG HIỆU VINALSTAR
 * ============================================================================
 * Trường nào còn "[CẦN ĐIỀN]" thì giao diện TỰ ẨN, khách không nhìn thấy.
 * Chỉ cần thay "[CẦN ĐIỀN]" bằng nội dung thật là mục đó tự hiện ra trên web.
 */

export const config = {
  /** Tên miền chính thức (dùng cho canonical, og:url, sitemap.xml, JSON-LD) */
  SITE_URL: 'https://vinalauto.vn',

  /** Hotline giữ nguyên theo yêu cầu */
  HOTLINE_RAW: '0964277628',
  HOTLINE_DISPLAY: '0964 277 628',

  /** Số Zalo nhận tin nhắn, chỉ ghi số (ví dụ '0912345678'). Để '' thì nút Zalo tự ẩn. */
  ZALO_SDT: '',

  /** Link nhắn tin Messenger của fanpage Phụ Kiện Xe Hơi VinalStar */
  MESSENGER_URL: 'https://m.me/514328478439578',

  /** Link Google Maps của công ty, dùng cho nút "Chỉ đường". */
  GOOGLE_MAPS_URL: 'https://maps.app.goo.gl/xKowGx37eCi82Zee6',

  /** Tọa độ để hiện bản đồ ở trang Liên hệ. Để '' thì chỉ còn nút "Chỉ đường". */
  GOOGLE_MAPS_TOA_DO: '21.0425448,105.9274345',

  /** Web đặt hàng chung cho mọi sản phẩm (link từng sản phẩm nằm ở trang_rieng trong products.js). Có link thì nút "Đặt hàng" tự hiện. */
  WEB_DAT_HANG_URL: '',

  /**
   * Link mua từng sản phẩm trên sàn Shopee khi bấm nút "Thêm vào giỏ hàng".
   * Dòng nào để '' thì tự động dẫn về gian hàng Shopee chính hãng (default).
   */
  SHOPEE_SAN_PHAM: {
    default: 'https://shopee.vn/vinalauto',
    'gat-mua': '',
    'gat-mua-aeroglide': '',
    'gat-mua-three-glide': '',
    'loc-gio-dieu-hoa': '',
    'loc-gio-dieu-hoa-cao-cap': '',
    'tay-o-kinh': '',
    'vien-sui-rua-kinh': '',
  },

  /**
   * Giá bán hiện trên trang sản phẩm, ví dụ '239.000đ/chiếc'. Dòng nào còn "[CẦN ĐIỀN]" thì tự ẩn.
   * Chỉ điền giá đang bán thật và nhớ sửa khi đổi giá trên Shopee.
   */
  GIA_BAN: {
    'gat-mua-aeroglide': '[CẦN ĐIỀN]',
    'gat-mua-three-glide': '[CẦN ĐIỀN]',
    'loc-gio-dieu-hoa': '[CẦN ĐIỀN]',
    'loc-gio-dieu-hoa-cao-cap': '[CẦN ĐIỀN]',
    'tay-o-kinh': '[CẦN ĐIỀN]',
    'vien-sui-rua-kinh': '[CẦN ĐIỀN]',
  },

  /** Web tra cứu mã theo xe. Có link thì nút "Tra cỡ theo xe" tự hiện. */
  WEB_TRA_CUU_URL: '',

  /** Kênh phân phối chính hãng (điền đường dẫn thật khi sẵn sàng) */
  KENH_PHAN_PHOI: [
    {
      id: 'facebook',
      ten: 'Facebook',
      mo_ta: 'Trang thông tin chính thức của VINAL AUTO & VINALSTAR',
      url: 'https://www.facebook.com/phukienxehoivinalstar',
      loai: 'online',
    },
    {
      id: 'shopee',
      ten: 'Shopee',
      mo_ta: 'Gian hàng chính hãng VINALSTAR trên Shopee',
      url: 'https://shopee.vn/vinalauto',
      loai: 'online',
    },
    {
      id: 'tiktokshop',
      ten: 'TikTok',
      mo_ta: 'Kênh Vinal Auto Store trên TikTok: video sản phẩm và hướng dẫn sử dụng',
      url: 'https://www.tiktok.com/@vinal2025',
      loai: 'online',
    },
  ],

  /**
   * Nơi nhận biểu mẫu. NÊN để trống ở đây và điền FORM_WEBHOOK_URL trong phần
   * Secrets của máy chủ, vì tệp này được gửi xuống trình duyệt của khách.
   * Cách làm từng bước: xem HUONG-DAN-DIEN-THONG-TIN.md
   */
  SHEET_WEBHOOK_URL: '',

  /**
   * Mã đo lường. Để '' thì không tải gì. Tất cả CHỈ chạy sau khi khách bấm "Đồng ý".
   * GA4 dạng 'G-XXXXXXX', Meta Pixel và TikTok Pixel là dãy số/chữ do nền tảng cấp.
   */
  GA4_ID: '',
  META_PIXEL_ID: '',
  TIKTOK_PIXEL_ID: '',

  /** Mã xác minh Google Search Console (chỉ phần nội dung trong content="...") */
  GOOGLE_SITE_VERIFICATION: '',

  /**
   * Đánh giá THẬT của khách, đã xin phép hoặc đã che tên. Để [] thì mục này tự ẩn.
   * Mẫu: { noi_dung: '...', nguoi: 'Anh T., Vios 2019', nguon: 'Shopee', san_pham: 'loc-gio-dieu-hoa' }
   */
  DANH_GIA_KHACH: [],

  /** Chính sách đại lý. Dòng nào còn "[CẦN ĐIỀN]" thì tự ẩn. */
  CHINH_SACH_DAI_LY: [
    { nhan: 'Đơn nhập đầu tiên', gia_tri: '[CẦN ĐIỀN]' },
    { nhan: 'Mức chiết khấu', gia_tri: '[CẦN ĐIỀN]' },
    { nhan: 'Đổi trả hàng lỗi', gia_tri: '[CẦN ĐIỀN]' },
    { nhan: 'Hỗ trợ bán hàng', gia_tri: '[CẦN ĐIỀN]' },
    { nhan: 'Giao hàng', gia_tri: '[CẦN ĐIỀN]' },
  ],

  /** Thông tin doanh nghiệp VINAL AUTO */
  DOANH_NGHIEP: {
    ten_thuong_mai: 'VINAL AUTO',
    ten_thuong_hieu: 'VINALSTAR',
    ten_cong_ty: 'Công ty TNHH VINAL',
    nam_thanh_lap: '[CẦN ĐIỀN]',
    ma_so_thue: '[CẦN ĐIỀN]',
    dia_chi: 'Số nhà 21/50/9, ngõ 201, đường Phúc Lợi, phường Phúc Lợi, thành phố Hà Nội',
    email: '[CẦN ĐIỀN]',
    gio_lam_viec: '[CẦN ĐIỀN]',
    /** Hero trang chủ: video thật (để '' sẽ dùng ảnh thật IMAGES.hero) */
    hero_video_url: '',
    dinh_vi_ngan: 'Kính trong. Xe thoáng.',
    gioi_thieu_ngan:
      'Công ty TNHH VINAL nhập khẩu và phân phối phụ kiện ô tô mang thương hiệu VINALSTAR.',
    cau_chuyen_cong_ty: '[CẦN ĐIỀN]',
    /** Trang Giới thiệu: câu cam kết in đậm chốt dưới đoạn giới thiệu */
    cau_cam_ket: '[CẦN ĐIỀN]',
    /** Trang Giới thiệu: đường dẫn video giới thiệu công ty (MP4 thật, để '' hiện khung chờ) */
    video_gioi_thieu_url: '',
    /** Trang Giới thiệu: câu tuyên bố lớn phía trên ảnh toàn cảnh */
    tuyen_bo_lon: '[CẦN ĐIỀN]',
    gioi_thieu_thuong_hieu_vinalstar:
      'VINALSTAR gồm bốn dòng sản phẩm: gạt mưa, lọc gió điều hòa, kem tẩy ố kính và viên sủi rửa kính ô tô.',

    con_so_noi_bat: [
      { nhan: 'Năm thành lập', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Số sản phẩm', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Số đại lý', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Số khách hàng', gia_tri: '[CẦN ĐIỀN]' },
    ],

    tam_nhin: '[CẦN ĐIỀN]',
    su_menh: '[CẦN ĐIỀN]',
    gia_tri_cot_loi: '[CẦN ĐIỀN]',

    cam_ket_chat_luong: [
      {
        so: '01',
        tieu_de: 'Quy trình kiểm tra',
        noi_dung: '[CẦN ĐIỀN]',
      },
      {
        so: '02',
        tieu_de: 'Chính sách bảo hành',
        noi_dung: '[CẦN ĐIỀN]',
      },
      {
        so: '03',
        tieu_de: 'Chứng nhận & tiêu chuẩn',
        noi_dung: '[CẦN ĐIỀN]',
      },
    ],

    nang_luc: [
      {
        id: 'kho',
        tieu_de: 'Hệ thống kho hàng',
        noi_dung: '[CẦN ĐIỀN]',
      },
      {
        id: 'san-xuat',
        tieu_de: 'Năng lực sản xuất & cung ứng',
        noi_dung: '[CẦN ĐIỀN]',
      },
      {
        id: 'kiem-dinh',
        tieu_de: 'Kiểm định chất lượng',
        noi_dung: '[CẦN ĐIỀN]',
      },
    ],

    chung_nhan_chi_tiet: '[CẦN ĐIỀN]',
    he_thong_phan_phoi_mo_ta: '[CẦN ĐIỀN]',
  },

  /** Ảnh Open Graph JPG 1200×630 */
  OG_IMAGES: {
    default: '/og/trang-chu.jpg',
    'gat-mua': '/og/gat-mua-o-to.jpg',
    'loc-gio-dieu-hoa': '/og/loc-gio-dieu-hoa-o-to.jpg',
    'tay-o-kinh': '/og/tay-o-kinh-o-to.jpg',
    'vien-sui-rua-kinh': '/og/vien-sui-rua-kinh-o-to.jpg',
  },
};

export default config;
