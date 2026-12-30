/**
 * ============================================================================
 * DỮ LIỆU SẢN PHẨM THƯƠNG HIỆU VINALSTAR
 * ============================================================================
 * Nguồn: bảng "VINAL | SẢN PHẨM", catalogue VN-TOK và tờ HDSD lọc gió của công ty.
 * Viên sủi rửa kính: lấy từ trang vinalstar.store/vinal-vien-sui-rua-kinh-1407.
 * trang_rieng: link trang giới thiệu riêng của sản phẩm, để null thì ẩn nút.
 * Dòng nào còn "[CẦN ĐIỀN]" thì web TỰ ẨN. Thay bằng số liệu thật là tự hiện.
 */

import { IMAGES } from './images';

const T = IMAGES.tachNen;

export const PRODUCTS = [
  {
    slug: 'gat-mua',
    ten_nhom: 'Gạt mưa',
    ten_dong: 'Gạt Mưa Ô Tô VINALSTAR',
    ten_noi_bat: 'AeroGlide',
    cau_ngan: 'Lưỡi cao su phủ Graphite Nano. Hai phiên bản: thân mềm và 3 khúc.',
    ma: 'VN-GMTM',
    san_pham_moi: false,
    mo_ta_ngan:
      'Hai phiên bản AeroGlide thân mềm và THREE-GLIDE 3 khúc. Lưỡi cao su thiên nhiên phủ Graphite Nano giúp giảm ma sát và hạn chế tiếng rít khi gạt.',
    trang_rieng: {
      ten: 'Xem trang AeroGlide',
      url: 'https://vinalstar.store/gat-mua-o-to/aeroglide/',
      ban_hang: false,
    },
    tra_theo_xe: true,
    video_url: '',
    kieu_the: 'anh',
    huy_hieu: [
      { icon: 'droplets', nhan: 'Phủ Graphite Nano' },
      { icon: 'wind', nhan: 'Cánh gió liền khối' },
      { icon: 'wrench', nhan: '7 cỡ từ 14 đến 26 inch' },
    ],
    anh_dai_dien: IMAGES.categories['gat-mua'],
    anh_tach_nen: T.aeroLuoi,
    bo_anh: IMAGES.products.gatMua.gallery,
    tinh_nang: [
      {
        tieu_de: 'Lưỡi phủ Graphite Nano',
        mo_ta: 'Cao su thiên nhiên phủ Graphite Nano, giảm ma sát với kính và hạn chế kêu rít.',
      },
      {
        tieu_de: 'Ôm theo độ cong kính',
        mo_ta: 'Bản AeroGlide thân mềm, không khung xương, lực ép trải đều theo chiều dài lưỡi gạt.',
      },
      {
        tieu_de: 'Lắp bằng nút bấm',
        mo_ta: 'Bản AeroGlide dùng đế nối đa năng kiểu nút bấm. Chọn đúng cỡ và kiểu đầu nối theo đời xe.',
      },
    ],
    phien_ban: [
      {
        ten: 'AeroGlide',
        mo_ta: 'Thân mềm, không khung xương',
        anh: T.aeroTren,
        dong: [
          { nhan: 'Mã', gia_tri: 'VN-GMTM' },
          { nhan: 'Khung', gia_tri: 'Thép carbon cao bản 14 mm, định hình nhiệt' },
          { nhan: 'Thân', gia_tri: 'Cánh gió TPE liền khối' },
          { nhan: 'Đầu nối', gia_tri: 'Đế đa năng kiểu nút bấm' },
        ],
      },
      {
        ten: 'THREE-GLIDE',
        mo_ta: 'Thân 3 khúc khí động học',
        anh: IMAGES.categories['gat-mua'],
        dong: [
          { nhan: 'Mã', gia_tri: 'VN-GM' },
          { nhan: 'Khung', gia_tri: 'Thép nhớ cao carbon SK5, 8 điểm lực ép' },
          { nhan: 'Thân', gia_tri: 'Vỏ 3 đoạn khí động học' },
          { nhan: 'Đầu nối', gia_tri: 'Đầu nối lắp nhanh' },
        ],
      },
    ],
    thong_so: [
      { nhan: 'Mã sản phẩm', gia_tri: 'VN-GMTM (AeroGlide), VN-GM (THREE-GLIDE)' },
      { nhan: 'Kiểu gạt', gia_tri: 'Thân mềm không khung xương (AeroGlide), 3 khúc (THREE-GLIDE)' },
      {
        nhan: 'Kích thước (inch – mm)',
        gia_tri: '14 – 350, 16 – 400, 18 – 450, 20 – 500, 22 – 550, 24 – 600, 26 – 650',
      },
      { nhan: 'Chất liệu lưỡi', gia_tri: 'Cao su thiên nhiên' },
      { nhan: 'Lớp phủ', gia_tri: 'Graphite Nano' },
      { nhan: 'Kiểu ngàm', gia_tri: 'Đế đa năng kiểu nút bấm (AeroGlide), đầu nối lắp nhanh (THREE-GLIDE)' },
      { nhan: 'Độ bền', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Bảo hành', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Xuất xứ', gia_tri: '[CẦN ĐIỀN]' },
    ],
    tai_lieu: [
      { loai: 'catalogue', ten: 'Catalogue sản phẩm (PDF)', url: '' },
      { loai: 'to-roi', ten: 'Tờ rơi sản phẩm (PDF)', url: '' },
      { loai: 'huong-dan', ten: 'Hướng dẫn lắp đặt (PDF)', url: '' },
    ],
    anh_diem_cham: T.aeroLuoi,
    diem_cham: [
      {
        id: 'gm-1',
        x: 76,
        y: 15.5,
        tieu_de: 'Cánh gió TPE liền khối',
        mo_ta: 'Chạy suốt chiều dài thanh gạt, dáng khí động học.',
      },
      {
        id: 'gm-2',
        x: 63,
        y: 33,
        tieu_de: 'Thép carbon bản 14 mm',
        mo_ta: 'Định hình nhiệt để giữ dáng cong, giúp lưỡi ép đều lên kính.',
      },
      {
        id: 'gm-3',
        x: 47.5,
        y: 50,
        tieu_de: 'Lưỡi cao su phủ Graphite Nano',
        mo_ta: 'Cao su thiên nhiên xử lý đặc biệt, lướt êm hơn và hạn chế kêu rít.',
      },
      {
        id: 'gm-4',
        x: 15,
        y: 74,
        tieu_de: 'Đế nối đa năng',
        mo_ta: 'Kiểu nút bấm, lắp vào cần gạt đúng loại đầu nối của xe.',
      },
    ],
    cac_buoc: null,
    luu_y: null,
    hoi_dap: [
      {
        hoi: 'Làm sao biết xe dùng gạt mưa cỡ nào?',
        dap: 'Đo chiều dài thanh gạt đang lắp, tính bằng inch hoặc mm, đo riêng từng bên vì hai bên thường khác cỡ. VINALSTAR có 7 cỡ từ 14 inch (350 mm) đến 26 inch (650 mm). Không chắc thì gọi hotline, đọc tên xe và đời xe.',
      },
      {
        hoi: 'Chọn AeroGlide hay THREE-GLIDE?',
        dap: 'AeroGlide là thân mềm không khung xương, cánh gió liền khối. THREE-GLIDE là thân 3 khúc, khung thép SK5 với 8 điểm lực ép. Cả hai dùng lưỡi cao su phủ Graphite Nano. Điều quan trọng nhất là đúng cỡ và đúng kiểu đầu nối của xe.',
      },
      {
        hoi: 'Tôi có tự lắp được không?',
        dap: 'Được. Dựng cần gạt lên, tháo thanh cũ ở khớp nối rồi gài thanh mới vào đến khi chắc tay. Lót khăn dày lên kính trước khi tháo, vì cần gạt bật ngược lại có thể làm vỡ kính.',
      },
    ],
    kiem_chung: { tieu_de: '[CẦN ĐIỀN]', doan_1: '[CẦN ĐIỀN]', doan_2: '[CẦN ĐIỀN]' },
  },

  {
    slug: 'loc-gio-dieu-hoa',
    ten_nhom: 'Lọc gió điều hòa',
    ten_dong: 'Lọc Gió Điều Hòa Ô Tô VINALSTAR',
    ten_noi_bat: 'Lọc gió điều hòa',
    cau_ngan: 'Giấy lọc F6 giữ bụi, than hoạt tính giảm mùi.',
    ma: 'VN-LGDH',
    san_pham_moi: false,
    mo_ta_ngan:
      'Hai lớp lọc trong một tấm: giấy lọc sợi composite giữ bụi mịn, phấn hoa; than hoạt tính hấp phụ mùi ẩm mốc, khói xe. Đệm mút bao quanh để vừa khít hộc lọc.',
    trang_rieng: {
      ten: 'Tra mã theo xe và đặt hàng',
      url: 'https://vinalstar.store/',
      ban_hang: true,
    },
    tra_theo_xe: true,
    video_url: '',
    kieu_the: 'sang',
    huy_hieu: [
      { icon: 'layers', nhan: '2 lớp lọc' },
      { icon: 'shield', nhan: 'Than hoạt tính Iodine 800' },
      { icon: 'wind', nhan: 'Hơn 30 cỡ theo dòng xe' },
    ],
    anh_dai_dien: IMAGES.categories['loc-gio-dieu-hoa'],
    anh_tach_nen: T.locHaiMat,
    bo_anh: IMAGES.products.locGio.gallery,
    tinh_nang: [
      {
        tieu_de: 'Giữ bụi mịn, phấn hoa',
        mo_ta: 'Giấy lọc sợi composite cấp F6, sợi mảnh và dày, gấp nếp để tăng diện tích lọc.',
      },
      {
        tieu_de: 'Giảm mùi trong xe',
        mo_ta: 'Than hoạt tính chỉ số Iodine 800 mg/g hấp phụ mùi ẩm mốc, khói xe, đồ ăn.',
      },
      {
        tieu_de: 'Vừa khít hộc lọc',
        mo_ta: 'Viền ép chắc chắn, có đệm mút bao quanh để gió đi qua lớp lọc.',
      },
    ],
    phien_ban: [
      {
        ten: 'Mặt xanh',
        mo_ta: 'Bản tiêu chuẩn',
        anh: T.locXanh,
        dong: [
          { nhan: 'Mã', gia_tri: 'VN-LGDH' },
          { nhan: 'Lớp lọc', gia_tri: 'Giấy lọc F6 và than hoạt tính' },
          { nhan: 'Kích thước', gia_tri: 'Hơn 30 cỡ theo dòng xe, đời xe' },
        ],
      },
      {
        ten: 'Mặt trắng',
        mo_ta: 'Bản cao cấp',
        anh: IMAGES.products.locGio.gallery[4],
        dong: [
          { nhan: 'Mã', gia_tri: 'VN-LGDH-V' },
          { nhan: 'Lớp lọc', gia_tri: 'Giấy lọc F6 và than hoạt tính' },
          { nhan: 'Kích thước', gia_tri: '215×190×29, 218×197×35, 210×205×29 mm' },
        ],
      },
    ],
    thong_so: [
      { nhan: 'Mã sản phẩm', gia_tri: 'VN-LGDH (mặt xanh), VN-LGDH-V (mặt trắng)' },
      { nhan: 'Kích thước D×R×C (mm)', gia_tri: 'Hơn 30 cỡ theo dòng xe và đời xe' },
      { nhan: 'Vật liệu lọc', gia_tri: 'Giấy lọc sợi composite cấp F6, than hoạt tính' },
      { nhan: 'Số lớp lọc', gia_tri: '2 lớp, có đệm mút bao quanh viền' },
      { nhan: 'Than hoạt tính', gia_tri: 'Chỉ số Iodine 800 mg/g' },
      { nhan: 'Hiệu suất lọc bụi', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Chu kỳ thay', gia_tri: 'Kiểm tra sau 6 tháng hoặc 8.000 – 10.000 km. Thay ngay khi lọc bẩn hoặc có mùi' },
      { nhan: 'Bảo hành', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Xuất xứ', gia_tri: '[CẦN ĐIỀN]' },
    ],
    tai_lieu: [
      { loai: 'catalogue', ten: 'Catalogue sản phẩm (PDF)', url: '' },
      { loai: 'to-roi', ten: 'Tờ rơi sản phẩm (PDF)', url: '' },
      { loai: 'huong-dan', ten: 'Hướng dẫn thay lọc gió (PDF)', url: '/tai-lieu/huong-dan-thay-loc-gio-vinalstar.pdf' },
    ],
    anh_diem_cham: T.locHaiMat,
    diem_cham: [
      {
        id: 'lg-1',
        x: 36,
        y: 48,
        tieu_de: 'Lớp than hoạt tính',
        mo_ta: 'Dạng tổ ong, hấp phụ mùi ẩm mốc, khói xe và mùi đồ ăn.',
      },
      {
        id: 'lg-2',
        x: 78,
        y: 40,
        tieu_de: 'Lớp giấy lọc xanh',
        mo_ta: 'Sợi composite cấp F6, giữ bụi mịn và phấn hoa.',
      },
      {
        id: 'lg-3',
        x: 98,
        y: 58,
        tieu_de: 'Đệm mút quanh viền',
        mo_ta: 'Giúp tấm lọc vừa khít hộc, hạn chế gió lọt qua khe.',
      },
    ],
    cac_buoc: {
      tieu_de: 'Tự thay lọc trong 4 bước',
      danh_sach: [
        { tieu_de: 'Mở ngăn chứa lọc gió', mo_ta: 'Tắt máy, dọn hộp đồ ghế phụ rồi mở nắp ngăn.', anh: IMAGES.buoc.loc[0] },
        { tieu_de: 'Rút lọc gió cũ ra', mo_ta: 'Nhớ chiều mũi tên trên tấm lọc cũ.', anh: IMAGES.buoc.loc[1] },
        { tieu_de: 'Vệ sinh khoang chứa', mo_ta: 'Lau sạch bụi và lá khô còn sót.', anh: IMAGES.buoc.loc[2] },
        { tieu_de: 'Lắp lọc mới, đóng nắp', mo_ta: 'Đặt phẳng, đúng chiều rồi bật điều hòa kiểm tra.', anh: IMAGES.buoc.loc[3] },
      ],
    },
    luu_y: {
      tieu_de: 'Lưu ý',
      danh_sach: [
        'Không bật điều hòa khi chưa lắp lọc gió.',
        'Không rửa nước, sấy nóng hoặc dùng khí nén mạnh với tấm lọc.',
        'Một số xe đặt lọc dưới kính chắn gió, trong khoang động cơ.',
      ],
    },
    hoi_dap: [
      {
        hoi: 'Bao lâu thì kiểm tra lọc gió một lần?',
        dap: 'Kiểm tra sau 6 tháng hoặc 8.000 – 10.000 km. Xe hay đi đường bụi, đô thị đông xe nên xem sớm hơn. Lọc bẩn hoặc có mùi thì thay ngay.',
      },
      {
        hoi: 'Mặt xanh và mặt trắng khác nhau thế nào?',
        dap: 'Cả hai đều có giấy lọc F6 và than hoạt tính. Mặt xanh là bản tiêu chuẩn, có hơn 30 cỡ theo dòng xe. Mặt trắng là bản cao cấp, hiện có 3 cỡ.',
      },
      {
        hoi: 'Có rửa lọc rồi dùng lại được không?',
        dap: 'Không nên. Nước, hơi nóng và khí nén mạnh đều có thể làm hỏng lớp lọc. Lọc đã bẩn thì thay tấm mới.',
      },
      {
        hoi: 'Lắp ngược chiều có sao không?',
        dap: 'Trên tấm lọc cũ thường có mũi tên chỉ chiều gió. Nhớ chiều đó trước khi rút ra và lắp tấm mới đúng như vậy để lọc làm việc đúng thiết kế.',
      },
    ],
    kiem_chung: { tieu_de: '[CẦN ĐIỀN]', doan_1: '[CẦN ĐIỀN]', doan_2: '[CẦN ĐIỀN]' },
  },

  {
    slug: 'tay-o-kinh',
    ten_nhom: 'Tẩy ố kính',
    ten_dong: 'Tẩy Ố Kính Ô Tô VN-TOK',
    ten_noi_bat: 'Tẩy ố kính VN-TOK',
    cau_ngan: 'Kem 100g liền tay cầm và đế chà, xử lý màng dầu trên kính.',
    ma: 'VN-TOK',
    san_pham_moi: true,
    mo_ta_ngan:
      'Kem làm sạch kính chứa Cerium Dioxide, xử lý vết ố, cặn canxi và màng dầu trên mặt kính ngoài. Chai liền tay cầm và đế chà, không cần chuẩn bị thêm dụng cụ.',
    trang_rieng: null,
    tra_theo_xe: false,
    video_url: '',
    kieu_the: 'toi',
    huy_hieu: [
      { icon: 'sparkles', nhan: 'Sạch màng dầu' },
      { icon: 'droplets', nhan: 'Tẩy ố, cặn canxi' },
      { icon: 'wrench', nhan: 'Liền tay cầm, đế chà' },
    ],
    anh_dai_dien: IMAGES.categories['tay-o-kinh'],
    anh_tach_nen: T.tokTach,
    bo_anh: IMAGES.products.tayOKinh.gallery,
    tinh_nang: [
      {
        tieu_de: 'Xử lý màng dầu, vết ố',
        mo_ta: 'Kem chứa Cerium Dioxide và cao lanh, làm sạch màng dầu, vết ố, cặn canxi và xác côn trùng.',
      },
      {
        tieu_de: 'Tay cầm liền đế chà',
        mo_ta: 'Kem ra từ lỗ ở giữa đế chà khi bóp chai, chà trực tiếp lên kính.',
      },
      {
        tieu_de: 'Nắp đậy có nút xoay',
        mo_ta: 'Nắp trong suốt che mặt mút, ngày sản xuất và hạn sử dụng in trên nắp.',
      },
    ],
    phien_ban: [],
    thong_so: [
      { nhan: 'Mã sản phẩm', gia_tri: 'VN-TOK' },
      { nhan: 'Dạng', gia_tri: 'Kem, chai liền tay cầm và đế chà mút' },
      { nhan: 'Khối lượng tịnh', gia_tri: '100g' },
      { nhan: 'Thành phần chính', gia_tri: 'Cerium dioxide, cao lanh, glycerol, citral, nước' },
      { nhan: 'Công dụng', gia_tri: 'Loại bỏ màng dầu, vết ố, cặn canxi, bụi và xác côn trùng trên kính' },
      { nhan: 'Bề mặt sử dụng', gia_tri: 'Mặt kính bên ngoài ô tô' },
      { nhan: 'Hạn sử dụng', gia_tri: '3 năm' },
      { nhan: 'Tiêu chuẩn', gia_tri: 'Q/LDKj76-2024' },
      { nhan: 'Bảo quản', gia_tri: 'Nơi thoáng mát, dưới 40°C, tránh nắng trực tiếp' },
      { nhan: 'Xuất xứ', gia_tri: '[CẦN ĐIỀN]' },
    ],
    tai_lieu: [
      { loai: 'catalogue', ten: 'Catalogue sản phẩm (PDF)', url: '' },
      { loai: 'to-roi', ten: 'Tờ rơi sản phẩm (PDF)', url: '' },
      { loai: 'huong-dan', ten: 'Hướng dẫn sử dụng (PDF)', url: '' },
    ],
    anh_diem_cham: T.tokTach,
    diem_cham: [
      {
        id: 'tok-1',
        x: 95,
        y: 5,
        tieu_de: 'Nắp đậy trong suốt',
        mo_ta: 'Xoay nút đen ở giữa để mở. Đậy lại sau khi dùng để giữ kem.',
      },
      {
        id: 'tok-2',
        x: 50,
        y: 7,
        tieu_de: 'Đế chà mút',
        mo_ta: 'Có lỗ ở giữa cho kem ra khi bóp chai.',
      },
      {
        id: 'tok-3',
        x: 40,
        y: 74,
        tieu_de: 'Tay cầm chứa kem',
        mo_ta: '100g kem nằm trong thân chai, cầm chắc tay khi chà.',
      },
    ],
    cac_buoc: {
      tieu_de: 'Dùng trong 4 bước',
      danh_sach: [
        { tieu_de: 'Rửa sạch, lau khô kính', mo_ta: 'Rửa hết bụi và cát để không làm xước kính.', anh: IMAGES.buoc.tok[0] },
        { tieu_de: 'Lắc đều, bóp kem ra', mo_ta: 'Xoay nút đen mở nắp, bóp chai cho kem ra từ lỗ giữa đế chà.', anh: IMAGES.buoc.tok[1] },
        { tieu_de: 'Chà đều mặt kính', mo_ta: 'Chà nhẹ tay, làm lại ở chỗ còn vệt dầu.', anh: IMAGES.buoc.tok[2] },
        { tieu_de: 'Xịt nước, lau khô', mo_ta: 'Rửa hết kem còn sót, lau khô rồi đậy chặt nắp.', anh: IMAGES.buoc.tok[3] },
      ],
    },
    luu_y: {
      tieu_de: 'An toàn khi dùng',
      danh_sach: [
        'Chỉ dùng cho mặt kính bên ngoài, không dùng cho nội thất hay vật liệu khác.',
        'Đeo găng tay và kính bảo hộ. Sản phẩm có thể gây dị ứng da.',
        'Dùng ngoài trời hoặc nơi thông gió tốt, tránh hít phải hơi sản phẩm.',
        'Nếu dính vào mắt hoặc da, rửa ngay bằng nước. Kích ứng kéo dài thì đi khám.',
        'Để xa tầm tay trẻ em.',
        'Không sửa được vết xước, rỗ hoặc nứt kính.',
      ],
    },
    hoi_dap: [
      {
        hoi: 'Kính đã dùng nhiều năm có tẩy được không?',
        dap: 'Tùy tình trạng kính, không tùy tuổi xe. Màng dầu và cặn bám bên ngoài thì phù hợp để xử lý. Kính đã xước, rỗ hoặc bị ố ăn mòn vào trong thì kem không sửa được, nên đưa xe tới thợ kính xem.',
      },
      {
        hoi: 'VN-TOK có tạo lớp phủ chống bám nước không?',
        dap: 'Không. Đây là kem làm sạch, không phải sản phẩm phủ nano. Nếu kính đang có lớp phủ, hãy hỏi nơi đã phủ trước khi dùng.',
      },
      {
        hoi: 'Bao lâu dùng một lần?',
        dap: 'Chỉ dùng khi kính có màng dầu hoặc vết ố. Rửa xe hằng ngày thì nước rửa kính thông thường là đủ.',
      },
      {
        hoi: 'Dùng cho mặt trong kính được không?',
        dap: 'Không. Sản phẩm chỉ dùng cho mặt kính bên ngoài, không dùng cho nội thất hay vật liệu khác.',
      },
      {
        hoi: 'Cần chuẩn bị gì trước khi dùng?',
        dap: 'Găng tay, kính bảo hộ, nước sạch và khăn lau. Làm ngoài trời hoặc nơi thoáng gió, rửa hết bụi cát trên kính trước khi chà.',
      },
    ],
    kiem_chung: { tieu_de: '[CẦN ĐIỀN]', doan_1: '[CẦN ĐIỀN]', doan_2: '[CẦN ĐIỀN]' },
  },
  {
    slug: 'vien-sui-rua-kinh',
    ten_nhom: 'Viên sủi rửa kính',
    ten_dong: 'Viên Sủi Nước Rửa Kính Ô Tô VINALSTAR',
    ten_noi_bat: 'Viên sủi rửa kính',
    cau_ngan: 'Một viên pha 4 lít nước rửa kính, một lọ pha được 60 lít.',
    ma: '[CẦN ĐIỀN]',
    san_pham_moi: false,
    mo_ta_ngan:
      'Thả một viên 4g vào 4 lít nước sạch là có nước rửa kính cho xe. Lọ 15 viên cất gọn trong cốp, thay cho can nước pha sẵn cồng kềnh.',
    trang_rieng: {
      ten: 'Xem trang viên sủi',
      url: 'https://vinalstar.store/vinal-vien-sui-rua-kinh-1407',
      ban_hang: false,
    },
    tra_theo_xe: false,
    video_url: '',
    kieu_the: 'anh-rong',
    huy_hieu: [
      { icon: 'droplets', nhan: '1 viên pha 4 lít nước' },
      { icon: 'layers', nhan: 'Lọ 15 viên, pha được 60 lít' },
      { icon: 'sparkles', nhan: 'Làm sạch bụi, dầu mỡ, vết côn trùng' },
    ],
    anh_dai_dien: IMAGES.categories['vien-sui-rua-kinh'],
    anh_tach_nen: T.suiTach,
    bo_anh: IMAGES.products.vienSui.gallery,
    tinh_nang: [
      {
        tieu_de: 'Không phải chở can nước',
        mo_ta: 'Lọ 15 viên nằm gọn trong cốp hoặc hộc xe. Hết nước rửa kính thì pha ngay tại chỗ.',
      },
      {
        tieu_de: 'Tỷ lệ dễ nhớ',
        mo_ta: 'Một viên cho 4 lít, hai viên cho 8 lít. Không cần cốc đong.',
      },
      {
        tieu_de: 'Dùng được cả trong nhà',
        mo_ta: 'Pha cùng tỷ lệ để lau cửa sổ và gương. Thử trên một vùng nhỏ trước.',
      },
    ],
    phien_ban: [],
    thong_so: [
      { nhan: 'Mã sản phẩm', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Quy cách', gia_tri: 'Lọ 15 viên x 4g' },
      { nhan: 'Khối lượng tịnh', gia_tri: '60g' },
      { nhan: 'Tỷ lệ pha', gia_tri: '1 viên với 4 lít nước sạch' },
      { nhan: 'Lượng pha được', gia_tri: '60 lít mỗi lọ' },
      { nhan: 'Thành phần chính', gia_tri: 'Sodium Bicarbonate, Fumaric Acid, Sodium Lauryl Sulfate' },
      { nhan: 'Công dụng', gia_tri: 'Làm sạch bụi bẩn, dầu mỡ và vết côn trùng trên kính' },
      { nhan: 'Bề mặt sử dụng', gia_tri: 'Kính lái, cửa sổ kính và gương' },
      { nhan: 'Bảo quản', gia_tri: 'Đậy kín nắp, để nơi khô ráo, thoáng mát, tránh nắng trực tiếp' },
      { nhan: 'Hạn sử dụng', gia_tri: '[CẦN ĐIỀN]' },
      { nhan: 'Xuất xứ', gia_tri: '[CẦN ĐIỀN]' },
    ],
    tai_lieu: [
      { loai: 'catalogue', ten: 'Catalogue sản phẩm (PDF)', url: '' },
      { loai: 'to-roi', ten: 'Tờ rơi sản phẩm (PDF)', url: '' },
      { loai: 'huong-dan', ten: 'Hướng dẫn sử dụng (PDF)', url: '' },
    ],
    anh_diem_cham: T.suiTach,
    diem_cham: [
      {
        id: 'sui-1',
        x: 83,
        y: 7,
        tieu_de: 'Nắp lọ',
        mo_ta: 'Đậy kín ngay sau khi lấy viên, vì viên sủi hút ẩm sẽ tan dần.',
      },
      {
        id: 'sui-2',
        x: 34,
        y: 72,
        tieu_de: 'Hộp 15 viên',
        mo_ta: 'Khối lượng tịnh 60g, pha được 60 lít nước rửa kính.',
      },
      {
        id: 'sui-3',
        x: 59,
        y: 95,
        tieu_de: 'Viên nén 4g',
        mo_ta: 'Mỗi viên đủ cho 4 lít nước sạch.',
      },
    ],
    cac_buoc: {
      tieu_de: 'Pha trong 3 bước',
      danh_sach: [
        { tieu_de: 'Thả 1 viên', mo_ta: 'Thả viên sủi vào bình nước rửa kính của xe.', anh: IMAGES.buoc.sui[0] },
        { tieu_de: 'Đổ 4 lít nước sạch', mo_ta: 'Dùng nước sạch, ít cặn để hạn chế đóng cặn trong bình và đầu phun.', anh: IMAGES.buoc.sui[1] },
        { tieu_de: 'Chờ tan rồi dùng', mo_ta: 'Đợi viên tan hết, nước đều màu là phun được.', anh: IMAGES.buoc.sui[2] },
      ],
    },
    luu_y: {
      tieu_de: 'An toàn khi dùng',
      danh_sach: [
        'Không được uống. Để xa tầm tay trẻ em.',
        'Pha sẵn trong can thì chờ hết sủi bọt rồi mới vặn kín nắp, vì viên sủi sinh khí khi tan.',
        'Thử trên một vùng nhỏ trước khi dùng cho bề mặt khác ngoài kính.',
        'Đậy kín nắp lọ, để nơi khô ráo, thoáng mát, tránh nắng trực tiếp.',
      ],
    },
    hoi_dap: [
      {
        hoi: 'Một viên pha được bao nhiêu lít?',
        dap: 'Một viên pha với 4 lít nước sạch. Một lọ 15 viên pha được 60 lít.',
      },
      {
        hoi: 'Bình nước rửa kính của xe nhỏ hơn 4 lít thì sao?',
        dap: 'Pha một viên với 4 lít nước trong can sạch, chờ hết sủi bọt rồi rót vào bình xe. Phần còn lại để dành lần sau.',
      },
      {
        hoi: 'Nên dùng nước gì để pha?',
        dap: 'Nước sạch, ít cặn khoáng. Nước nhiều tạp chất dễ đóng cặn trong bình và đầu phun.',
      },
      {
        hoi: 'Mùa mưa và mùa nóng có pha khác nhau không?',
        dap: 'Không. Tỷ lệ vẫn là một viên với 4 lít nước sạch.',
      },
      {
        hoi: 'Viên sủi có tẩy được ố kính không?',
        dap: 'Viên sủi dùng để rửa bụi, dầu mỡ và vết côn trùng hằng ngày. Kính đã bám màng dầu lâu ngày hoặc cặn canxi thì cần kem tẩy ố VN-TOK.',
      },
    ],
    kiem_chung: { tieu_de: '[CẦN ĐIỀN]', doan_1: '[CẦN ĐIỀN]', doan_2: '[CẦN ĐIỀN]' },
  },
];
