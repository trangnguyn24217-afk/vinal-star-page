import type { Mang } from '../components/ToiGian';
import { IMAGES, type ImageEntry } from './images';

/**
 * CÂU CHUYỆN SẢN PHẨM
 *
 * Mỗi câu chuyện đi theo ba bước: một tình huống quen thuộc trên xe, lý do vấn đề xảy ra,
 * rồi sản phẩm giải quyết thế nào. Đây là tình huống minh họa, không phải lời kể của khách hàng.
 * Chỉ viết điều có trong thông số và hướng dẫn sử dụng của sản phẩm.
 */
export interface CauChuyen {
  tieu_de: string;
  tinh_huong: string;
  van_de: string;
  giai_phap: string;
  ket: string;
  /** Giới hạn cần nói rõ để khách không kỳ vọng sai */
  luu_y?: string;
  anh: ImageEntry;
}

/** Câu chuyện đầy đủ trên trang từng sản phẩm, tra theo slug. */
export const CAU_CHUYEN: Record<string, CauChuyen> = {
  'gat-mua-aeroglide': {
    tieu_de: 'Cơn mưa lúc năm giờ chiều',
    tinh_huong:
      'Đường về đông xe, mưa đổ xuống không báo trước. Bạn bật gạt mưa và nghe tiếng rít quen thuộc. Một vệt nước nằm lại đúng tầm mắt, bạn phải rướn người nhìn qua khoảng kính còn trong.',
    van_de:
      'Nắng nóng làm lưỡi cao su chai đi từ lúc nào không hay. Lưỡi đã cứng thì không ôm được độ cong của kính, chỗ gạt sạch, chỗ sót nước. Bạn chỉ phát hiện ra vào đúng lúc cần nhìn rõ nhất.',
    giai_phap:
      'AeroGlide không có khung xương. Một thanh thép đàn hồi rộng 14 mm chạy dọc thân gạt, trải đều lực ép theo chiều dài lưỡi. Lưỡi cao su thiên nhiên phủ Graphite Nano giảm ma sát với kính và hạn chế tiếng rít. Có 7 cỡ từ 14 đến 26 inch, lắp bằng nút bấm.',
    ket: 'Mưa vẫn rơi, nhưng bạn ngồi thẳng lưng và nghe tiếp bài hát đang bật dở.',
    luu_y:
      'Kính bám màng dầu cũng làm gạt mưa kêu rít. Hãy lau sạch kính trước khi thay gạt mới.',
    anh: IMAGES.kinhMua,
  },
  'gat-mua-three-glide': {
    tieu_de: 'Mưa ngược gió trên cao tốc',
    tinh_huong:
      'Cuối tuần, cả nhà về quê. Xe vừa lên cao tốc thì gặp mưa lớn, gió tạt thẳng vào đầu xe. Thanh gạt cũ rung lên từng nhịp, nước lọt qua lưỡi ở ngay giữa kính.',
    van_de:
      'Xe chạy càng nhanh, gió càng muốn nhấc thanh gạt khỏi mặt kính. Kính lái lại cong, chỉ cần một đoạn lưỡi không được ép xuống là nước ở lại thành vệt.',
    giai_phap:
      'THREE-GLIDE dùng khung thép nhớ SK5 chia lực ép ra 8 điểm để lưỡi bám theo độ cong của kính. Vỏ 3 đoạn khí động học che khớp nối khỏi bụi và giữ thân gạt đầm chắc trước gió ngược. Lưỡi cao su cũng phủ Graphite Nano để hạn chế kêu rít.',
    ket: 'Gió vẫn tạt, còn khoảng kính trước mặt bạn thì yên.',
    luu_y: 'Mưa lớn thì vẫn nên giảm tốc và giữ khoảng cách, dù gạt mưa còn mới.',
    anh: IMAGES.categories['gat-mua'],
  },
  'loc-gio-dieu-hoa': {
    tieu_de: 'Mùi lạ trên xe mỗi sáng',
    tinh_huong:
      'Bảy giờ sáng, bạn ngồi vào xe và bật điều hòa. Mùi ẩm mốc phả ra trước cả hơi mát. Hạ kính xuống cho thoáng thì gặp ngay khói bụi giờ đi làm, đành đóng lại và chịu vậy đến cơ quan.',
    van_de:
      'Trên nhiều xe, sau hộp đồ ghế phụ có một tấm lọc ít ai mở ra xem. Gió điều hòa đi qua đó rồi mới vào khoang xe. Sau nhiều tháng chạy phố, bụi, lá khô và hơi ẩm bám kín tấm lọc, gió yếu đi và mùi bắt đầu xuất hiện. Xịt thơm chỉ che được mùi, tấm lọc vẫn bẩn.',
    giai_phap:
      'Lọc gió VINALSTAR có hai lớp trong một tấm. Giấy lọc F6 giữ bụi mịn và phấn hoa. Than hoạt tính hấp phụ mùi ẩm mốc, khói xe và mùi đồ ăn. Phần lớn xe tự thay được tại nhà theo 4 bước, có hơn 30 cỡ theo dòng xe.',
    ket: 'Sáng hôm sau, bạn đóng kín cửa xe và bật bài nhạc quen.',
    luu_y: 'Đã thay lọc mà vẫn còn mùi nặng thì nên đưa xe đi kiểm tra dàn lạnh.',
    anh: IMAGES.viral.aiCompanionCockpit,
  },
  'loc-gio-dieu-hoa-cao-cap': {
    tieu_de: 'Chuyến xe về sau bữa nướng',
    tinh_huong:
      'Bữa tối cuối tuần vừa xong, mọi người lên xe với mùi khói nướng trên áo. Cửa đóng, điều hòa chạy, mùi ở lại suốt đường về. Sáng hôm sau mở cửa xe, nó vẫn còn đó.',
    van_de:
      'Khoang xe nhỏ và kín, gió chạy vòng quanh nên mùi cứ lặp lại. Giấy lọc thường chỉ giữ được bụi. Muốn giảm mùi thì cần thêm một lớp vật liệu giữ được mùi.',
    giai_phap:
      'Bản mặt trắng VN-LGDH-V đặt giấy lọc F6 và than hoạt tính chỉ số Iodine 800 mg/g vào cùng một tấm: giấy giữ bụi mịn, than hấp phụ mùi đồ ăn, khói xe và mùi ẩm mốc. Đệm mút quanh viền giúp gió đi qua lớp lọc thay vì lọt qua khe.',
    ket: 'Bữa nướng tuần sau vẫn hẹn nhau, và bạn không còn ngại chuyến xe về.',
    luu_y: 'Bản mặt trắng hiện có 3 cỡ. Hãy đo tấm lọc cũ hoặc gọi hotline trước khi đặt.',
    anh: IMAGES.canCanh.locThan,
  },
  'tay-o-kinh': {
    tieu_de: 'Quầng sáng trên kính lúc chín giờ tối',
    tinh_huong:
      'Trời vừa tạnh mưa. Xe đối diện bật đèn, cả mặt kính bừng lên một quầng sáng. Bạn nheo mắt, giảm ga, chờ xe kia đi qua. Cuối tuần bạn rửa kính thật kỹ, tối hôm sau vẫn thế.',
    van_de:
      'Khói xe, bụi đường và sáp rửa xe tích lại thành một lớp màng dầu trên kính. Ban ngày khó thấy, ban đêm nó làm ánh đèn loang ra. Nước rửa kính cuốn trôi được bụi nhưng không lấy được lớp màng đã bám lâu ngày.',
    giai_phap:
      'Kem VN-TOK chứa Cerium Dioxide và cao lanh, làm sạch màng dầu, vết ố và cặn canxi trên mặt kính ngoài. Chai liền tay cầm và đế chà: bóp kem, chà nhẹ, xịt nước rồi lau khô. Đeo găng tay, kính bảo hộ và làm ở nơi thoáng gió.',
    ket: 'Tối đó bạn đi lại đúng con đường ấy, qua một tấm kính đã sạch.',
    luu_y:
      'Chỉ dùng cho mặt kính bên ngoài. Kính đã xước, rỗ hoặc bị ố ăn mòn vào trong thì kem không sửa được.',
    anh: IMAGES.viral.denDoiDien,
  },
  'vien-sui-rua-kinh': {
    tieu_de: 'Bấm phun nước mà không ra giọt nào',
    tinh_huong:
      'Giữa trưa trên đường dài, xe tải phía trước hất bụi lên kính, thêm vài vết côn trùng đã khô cứng. Bạn bấm phun nước rửa kính. Cần gạt chạy, còn vòi phun thì im.',
    van_de:
      'Bình nước rửa kính hay cạn đúng lúc cần. Chở sẵn một can thì chật cốp. Đổ tạm nước lã thì bụi trôi đi, còn dầu mỡ và vết côn trùng ở lại.',
    giai_phap:
      'Một viên sủi 4g pha với 4 lít nước sạch là thành nước rửa kính, không cần cốc đong. Ghé trạm dừng lấy nước, thả một viên, chờ tan hết là phun được. Lọ 15 viên pha được 60 lít và nằm gọn trong hộc xe.',
    ket: 'Năm phút sau bạn lại lên đường, trong cốp không có thêm can nước nào.',
    luu_y:
      'Không được uống, để xa tầm tay trẻ em. Pha trong can thì chờ hết sủi bọt rồi mới vặn kín nắp.',
    anh: IMAGES.buoc.sui[0],
  },
};

/**
 * TRANG CHỦ: một ngày của người lái xe, kể theo thứ tự thời gian.
 * Mở bằng cảnh chín giờ tối, quay lại buổi sáng rồi đi hết một ngày.
 * Sản phẩm chỉ xuất hiện ở cuối mỗi chương, khi câu chuyện cần lời giải.
 */
export const MO_DAU = {
  tieu_de: ['Chín giờ tối, trời còn mưa.', 'Bạn chỉ muốn về nhà.'],
  loi_dan:
    'Đèn xe đối diện loang ra trên kính, gạt mưa rít lên từng nhịp. Những chuyện nhỏ như vậy đã đi theo bạn từ sáng nay.',
  moi_doc: 'Kể lại từ đầu',
};

export interface Chuong {
  slug: string;
  /** Màu nền của chương, đổi theo ánh sáng trong ngày */
  mang: Mang;
  gio: string;
  tieu_de: string;
  ke: string[];
  san_pham: { ten: string; loi_giai: string; anh: ImageEntry };
  ket: string;
  anh: ImageEntry;
  /** Lớp Tailwind chọn phần ảnh cần giữ lại khi khung cắt bớt hai bên */
  vi_tri_anh?: string;
}

export const MOT_NGAY: Chuong[] = [
  {
    slug: 'loc-gio-dieu-hoa',
    mang: 'suong',
    gio: '7 giờ sáng',
    tieu_de: 'Mùi lạ ra trước hơi mát',
    ke: [
      'Bạn ngồi vào xe, bật điều hòa. Mùi ẩm mốc phả ra trước cả hơi mát. Hạ kính xuống cho thoáng thì gặp ngay khói bụi giờ đi làm, đành đóng lại và chịu vậy đến cơ quan.',
      'Nguyên nhân thường nằm sau hộp đồ ghế phụ: một tấm lọc gió đã giữ bụi, lá khô và hơi ẩm nhiều tháng liền. Ít ai mở ra xem, vì ít ai biết nó ở đó.',
    ],
    san_pham: {
      ten: 'Lọc gió điều hòa F6',
      loi_giai:
        'Giấy lọc giữ bụi mịn, than hoạt tính giảm mùi. Phần lớn xe tự thay được tại nhà.',
      anh: IMAGES.tachNen.locHaiMat,
    },
    ket: 'Sáng mai, bạn đóng kín cửa xe và bật bài nhạc quen.',
    anh: IMAGES.viral.aiCompanionCockpit,
    vi_tri_anh: 'object-[12%_50%]',
  },
  {
    slug: 'vien-sui-rua-kinh',
    mang: 'do',
    gio: '12 giờ trưa',
    tieu_de: 'Bấm phun nước, vòi im lặng',
    ke: [
      'Bạn chạy sang tỉnh bên gặp khách. Xe tải phía trước hất bụi lên kính, thêm vài vết côn trùng đã khô cứng. Bạn bấm phun nước rửa kính. Cần gạt chạy, còn vòi phun thì im.',
      'Bình nước hay cạn đúng lúc cần. Chở theo một can dự phòng thì chật cốp, còn đổ tạm nước lã thì dầu mỡ vẫn ở lại trên kính.',
    ],
    san_pham: {
      ten: 'Viên sủi rửa kính',
      loi_giai:
        'Thả 1 viên vào 4 lít nước sạch, chờ tan hết là có nước rửa kính. Lọ 15 viên pha được 60 lít.',
      anh: IMAGES.tachNen.suiTach,
    },
    ket: 'Ghé trạm dừng năm phút, rồi bạn lại lên đường.',
    anh: IMAGES.buoc.sui[0],
  },
  {
    slug: 'gat-mua-aeroglide',
    mang: 'chi',
    gio: '5 giờ chiều',
    tieu_de: 'Cơn mưa không báo trước',
    ke: [
      'Trên đường về thì mưa đổ xuống. Gạt mưa rít lên, để lại một vệt nước đúng tầm mắt. Bạn rướn người, nhìn đường qua khoảng kính còn trong.',
      'Lưỡi cao su đã chai vì nắng từ lúc nào. Nó cứng dần mỗi ngày một ít, nên bạn chỉ nhận ra vào đúng lúc cần nhìn rõ nhất.',
    ],
    san_pham: {
      ten: 'Gạt mưa AeroGlide',
      loi_giai:
        'Thép đàn hồi 14 mm giúp lưỡi gạt ôm theo độ cong của kính. Lớp phủ Graphite Nano hạn chế tiếng rít.',
      anh: IMAGES.tachNen.aeroTren,
    },
    ket: 'Mưa vẫn rơi, còn bạn ngồi thẳng lưng trở lại.',
    anh: IMAGES.categories['gat-mua'],
  },
  {
    slug: 'tay-o-kinh',
    mang: 'than',
    gio: '9 giờ tối',
    tieu_de: 'Quầng sáng trên mặt kính',
    ke: [
      'Gần về đến nhà. Xe đối diện bật đèn, cả mặt kính bừng lên một quầng sáng. Bạn nheo mắt, giảm ga, chờ xe kia đi qua. Mà cuối tuần trước bạn vừa rửa kính rất kỹ.',
      'Rửa kỹ vẫn chói thì thường là do màng dầu. Khói xe, bụi đường và sáp rửa xe tích lại thành một lớp mỏng, ban ngày khó thấy, ban đêm làm ánh đèn loang ra.',
    ],
    san_pham: {
      ten: 'Kem tẩy ố kính VN-TOK',
      loi_giai:
        'Làm sạch màng dầu, vết ố và cặn canxi ở mặt kính ngoài. Chai liền sẵn đế chà.',
      anh: IMAGES.tachNen.tokTach,
    },
    ket: 'Tối mai, bạn về nhà trên đúng con đường đó, qua một tấm kính đã sạch.',
    anh: IMAGES.viral.denDoiDien,
  },
];
