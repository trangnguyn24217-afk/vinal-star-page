import { CAU_CHUYEN } from './cau-chuyen';
import { IMAGES, type ImageEntry } from './images';

/**
 * TRANG CÂU CHUYỆN (/cau-chuyen và /cau-chuyen/<slug>)
 *
 * Mỗi chuyện đi theo cùng một mạch:
 *   1. mo_dau     cảnh quen thuộc trên xe
 *   2. nguyen_do  vì sao chuyện đó xảy ra
 *   3. con_so     một con số dễ nhớ, lấy từ thông số sản phẩm
 *   4. giai_phap  từng phần của sản phẩm gỡ từng phần của vấn đề
 *   5. tu_lam     khách tự làm được gì ngay
 *   6. ket        quay lại đúng cảnh ban đầu
 *
 * Đây là tình huống minh họa, không phải lời kể của khách hàng. Chỉ viết điều có trong
 * thông số và hướng dẫn sử dụng của sản phẩm.
 */
export interface TrangCauChuyen {
  slug: string;
  /** Bỏ trống khi câu chuyện nói về cả bộ sản phẩm */
  san_pham?: string;
  nhom: string;
  tieu_de: string;
  tom_tat: string;
  anh: ImageEntry;
  /** Lớp Tailwind chọn phần ảnh cần giữ khi khung đầu trang cắt bớt */
  vi_tri_anh?: string;
  /** Ảnh cho thẻ, khi ảnh đầu trang không hợp khung nhỏ */
  anh_the?: ImageEntry;
  mo_dau: string[];
  nguyen_do: { tieu_de: string; chu: string[]; anh: ImageEntry };
  con_so: { so: string; chu: string };
  giai_phap: { tieu_de: string; phan: { tieu_de: string; chu: string; anh?: ImageEntry }[] };
  tu_lam: {
    tieu_de: string;
    buoc: string[];
    anh?: ImageEntry;
    lien_ket: { ten: string; href: string };
  };
  ket: string;
  luu_y?: string;
}

export const TRANG_CAU_CHUYEN: TrangCauChuyen[] = [
  {
    slug: 'mot-buoi-sang-o-gara',
    nhom: 'Phụ tùng và thiết bị ô tô',
    tieu_de: 'Một buổi sáng ở gara',
    tom_tat: 'Bạn mang xe tới vì một tiếng rít nhỏ. Người thợ tìm ra bốn món đã bị quên từ lâu.',
    anh: IMAGES.viral.nhomSanPham,
    vi_tri_anh: 'object-bottom',
    mo_dau: [
      'Sáng thứ Bảy, bạn đưa xe tới gara vì một tiếng rít trên kính lái. Người thợ chưa mở nắp ca-pô vội. Anh đi một vòng quanh xe, nhìn và chạm vào vài chỗ.',
      'Anh vuốt ngón tay dọc lưỡi gạt, cao su đã cứng. Mở hộp đồ ghế phụ, rút ra một tấm lọc đen bụi. Soi đèn vào mặt kính, thấy một lớp màng loang. Bấm phun nước, vòi im. Bốn món, món nào cũng nhỏ, và món nào bạn cũng đã chịu đựng khá lâu.',
    ],
    nguyen_do: {
      tieu_de: 'Món nhỏ thường bị quên nhất',
      chu: [
        'Dầu máy và lốp xe thì có lịch nhắc. Lưỡi gạt, tấm lọc gió, mặt kính và bình nước rửa kính thì ít ai để ý. Chúng xuống dần từng chút một, nên bạn quen với sự khó chịu trước khi kịp nhận ra.',
        'Mà đó lại là những thứ quyết định bạn nhìn thấy gì và hít thở gì mỗi khi cầm lái.',
      ],
      anh: IMAGES.viral.heroRainDrive,
    },
    con_so: {
      so: '4 món',
      chu: 'nhỏ, không món nào có trong lịch nhắc thay dầu hay đảo lốp.',
    },
    giai_phap: {
      tieu_de: 'Bốn món, bốn việc',
      phan: [
        {
          tieu_de: 'Gạt mưa: gạt sạch, bớt rít',
          chu: 'AeroGlide và THREE-GLIDE đều dùng lưỡi cao su thiên nhiên phủ Graphite Nano, có 7 cỡ từ 14 đến 26 inch để lắp đúng từng bên.',
          anh: IMAGES.categories['gat-mua'],
        },
        {
          tieu_de: 'Lọc gió điều hòa: giữ bụi, giảm mùi',
          chu: 'Giấy lọc F6 giữ bụi mịn và phấn hoa, than hoạt tính hấp phụ mùi ẩm mốc và khói xe. Có hơn 30 cỡ theo dòng xe.',
          anh: IMAGES.viral.cabinFilterF6,
        },
        {
          tieu_de: 'Kem tẩy ố VN-TOK: xử lý màng dầu',
          chu: 'Dùng khi kính đã rửa sạch mà đèn xe đối diện vẫn loang. Kem làm sạch màng dầu, vết ố và cặn canxi ở mặt kính ngoài.',
          anh: IMAGES.buoc.tok[2],
        },
        {
          tieu_de: 'Viên sủi: luôn có nước rửa kính',
          chu: 'Một viên pha với 4 lít nước sạch. Lọ 15 viên nằm gọn trong hộc xe, pha được 60 lít.',
          anh: IMAGES.buoc.sui[0],
        },
      ],
    },
    tu_lam: {
      tieu_de: 'Lịch nhắc cho bốn món nhỏ',
      buoc: [
        'Mỗi tháng: lau lưỡi gạt bằng khăn ẩm, xem mực nước rửa kính và nhìn mặt kính dưới đèn buổi tối.',
        'Sau 6 tháng hoặc 8.000 – 10.000 km: mở xem tấm lọc gió. Ngả đen hoặc có mùi thì thay.',
        'Sau 6 đến 12 tháng: kiểm tra lại lưỡi gạt, nhất là trước mùa mưa.',
      ],
      lien_ket: {
        ten: 'Lịch kiểm tra đầy đủ theo số km',
        href: '/kien-thuc/lich-kiem-tra-vat-tu-tam-nhin-va-khoang-lai-theo-km',
      },
    },
    ket: 'Lúc lái xe ra khỏi gara, bạn mới nhận ra mình đã chịu đựng những món nhỏ ấy lâu đến thế nào.',
    luu_y:
      'Mỗi dòng xe dùng một cỡ khác nhau. Chưa chắc cỡ nào thì đọc tên xe và đời xe cho hotline trước khi mua.',
  },
  {
    slug: 'con-mua-luc-nam-gio-chieu',
    san_pham: 'gat-mua-aeroglide',
    nhom: 'Gạt mưa',
    tieu_de: 'Cơn mưa lúc năm giờ chiều',
    tom_tat:
      'Một lưỡi gạt chai vì nắng có thể nằm yên nhiều tháng mà không ai để ý. Cho tới khi trời đổ mưa.',
    anh: IMAGES.kinhMua,
    mo_dau: [
      'Năm giờ chiều, đường về đông xe. Mây kéo đến rất nhanh, rồi mưa đổ xuống. Bạn bật gạt mưa theo thói quen.',
      'Tiếng rít đầu tiên vang lên, rồi tiếng thứ hai. Một vệt nước nằm lại đúng tầm mắt, kéo dài theo từng nhịp gạt. Bạn rướn người về phía trước, nhìn đường qua khoảng kính còn trong.',
    ],
    nguyen_do: {
      tieu_de: 'Chuyện bắt đầu từ những ngày nắng',
      chu: [
        'Lưỡi gạt hỏng dần vào những ngày trời đẹp. Xe đỗ ngoài nắng, mặt kính nóng lên, lưỡi cao su nằm ép trên đó từ sáng đến chiều. Mỗi ngày nó cứng thêm một chút.',
        'Lưỡi đã cứng thì không còn uốn theo độ cong của kính. Chỗ ép được thì sạch, chỗ hở thì sót nước. Bạn không thấy gì khác lạ, cho tới đúng lúc cần nhìn rõ nhất.',
      ],
      anh: IMAGES.categories['gat-mua'],
    },
    con_so: {
      so: '14 mm',
      chu: 'là bề rộng thanh thép đàn hồi chạy dọc thân AeroGlide, giữ cho lưỡi ôm theo mặt kính.',
    },
    giai_phap: {
      tieu_de: 'Một thanh gạt ôm theo mặt kính',
      phan: [
        {
          tieu_de: 'Thép đàn hồi thay cho khung xương',
          chu: 'AeroGlide là gạt mưa thân mềm. Bên trong là một thanh thép carbon rộng 14 mm đã định hình nhiệt, chạy dọc thân gạt. Thanh thép giữ sẵn độ cong, nhờ vậy lực ép trải đều suốt chiều dài lưỡi.',
          anh: IMAGES.canCanh.aeroTay,
        },
        {
          tieu_de: 'Lưỡi cao su phủ Graphite Nano',
          chu: 'Lưỡi làm từ cao su thiên nhiên, phủ một lớp Graphite Nano. Lớp phủ giảm ma sát khi lưỡi trượt trên kính và hạn chế tiếng rít.',
          anh: IMAGES.canCanh.aeroDau,
        },
        {
          tieu_de: 'Cánh gió liền khối',
          chu: 'Cánh gió bằng nhựa dẻo TPE chạy dọc thân gạt, giảm lực cản của gió khi xe chạy.',
          anh: IMAGES.canCanh.aeroDe,
        },
      ],
    },
    tu_lam: {
      tieu_de: 'Tự thay tại nhà',
      buoc: [
        'Đo chiều dài từng bên, vì hai bên thường khác cỡ. AeroGlide có 7 cỡ từ 14 đến 26 inch.',
        'Lót khăn dày lên kính, dựng cần gạt lên rồi tháo thanh cũ ở khớp nối.',
        'Gài thanh mới đến khi chắc tay, kéo nhẹ thử lại rồi mới hạ cần xuống.',
      ],
      anh: IMAGES.canCanh.aeroNgam,
      lien_ket: {
        ten: 'Cách chọn đúng cỡ gạt mưa',
        href: '/kien-thuc/cach-chon-kich-thuoc-gat-mua',
      },
    },
    ket: 'Chiều hôm sau trời lại mưa. Bạn ngồi thẳng lưng và nghe tiếp bài hát đang bật dở.',
    luu_y: CAU_CHUYEN['gat-mua-aeroglide'].luu_y,
  },
  {
    slug: 'mua-nguoc-gio-tren-cao-toc',
    san_pham: 'gat-mua-three-glide',
    nhom: 'Gạt mưa',
    tieu_de: 'Mưa ngược gió trên cao tốc',
    tom_tat: 'Xe chạy càng nhanh, gió càng muốn nhấc thanh gạt khỏi mặt kính.',
    anh: IMAGES.categories['gat-mua'],
    mo_dau: [
      'Sáng thứ Bảy, cả nhà về quê. Lúc ra khỏi thành phố trời còn trong, tới đoạn cao tốc thì gặp mưa lớn. Gió tạt thẳng vào đầu xe.',
      'Thanh gạt cũ bắt đầu rung. Nước lọt qua lưỡi ở ngay giữa kính, gạt mãi không hết. Bạn giảm tốc, giữ chắc vô-lăng. Hàng ghế sau im hẳn.',
    ],
    nguyen_do: {
      tieu_de: 'Kính cong, gió mạnh, lưỡi gạt hở',
      chu: [
        'Kính lái là một mặt cong. Muốn gạt sạch, lưỡi phải được ép đều từ đầu này sang đầu kia. Một đoạn bị ép yếu thôi, nước sẽ ở lại thành vệt ngay chỗ đó.',
        'Khi xe chạy nhanh, gió ngược len xuống dưới thân gạt và đẩy nó lên. Đoạn nào vốn ép yếu thì hở ra trước.',
      ],
      anh: IMAGES.kinhMua,
    },
    con_so: {
      so: '8 điểm',
      chu: 'ép dọc theo lưỡi gạt THREE-GLIDE, để không đoạn nào hở ra trước gió.',
    },
    giai_phap: {
      tieu_de: 'Giữ lưỡi gạt nằm yên trên kính',
      phan: [
        {
          tieu_de: 'Tám điểm ép',
          chu: 'THREE-GLIDE dùng khung thép nhớ SK5, chia lực của cần gạt ra 8 điểm dọc theo lưỡi. Mỗi đoạn lưỡi có điểm ép riêng nên bám được theo độ cong của kính.',
        },
        {
          tieu_de: 'Vỏ ba khúc',
          chu: 'Lớp vỏ ba đoạn có dáng khí động học, che khớp nối khỏi bụi và giữ thân gạt đầm chắc trước gió ngược.',
        },
        {
          tieu_de: 'Lưỡi phủ Graphite Nano',
          chu: 'Lưỡi cao su thiên nhiên phủ Graphite Nano để trượt nhẹ trên kính và hạn chế tiếng rít.',
        },
      ],
    },
    tu_lam: {
      tieu_de: 'Kiểm tra trước chuyến đi xa',
      buoc: [
        'Lau lưỡi gạt bằng khăn ẩm đến khi khăn hết vết đen.',
        'Vuốt dọc mép cao su. Thấy nứt, sứt hoặc cứng thì nên thay.',
        'Xem kiểu đầu nối trên cần gạt trước khi mua. THREE-GLIDE hợp với các xe phổ thông dùng cần móc chữ U.',
      ],
      lien_ket: {
        ten: 'Gạt mưa kêu rít, để lại vệt nước: cách xử lý',
        href: '/kien-thuc/gat-mua-keu-rit-de-lai-vet',
      },
    },
    ket: 'Gió vẫn tạt. Khoảng kính trước mặt bạn thì yên, và hàng ghế sau lại bắt đầu nói chuyện.',
    luu_y: CAU_CHUYEN['gat-mua-three-glide'].luu_y,
  },
  {
    slug: 'mui-la-tren-xe-moi-sang',
    san_pham: 'loc-gio-dieu-hoa',
    nhom: 'Lọc gió điều hòa',
    tieu_de: 'Mùi lạ trên xe mỗi sáng',
    tom_tat:
      'Có một tấm lọc nằm sau hộp đồ ghế phụ. Nhiều người đi xe mấy năm liền mà chưa từng thấy nó.',
    anh: IMAGES.viral.aiCompanionCockpit,
    mo_dau: [
      'Bảy giờ sáng, bạn ngồi vào xe và bật điều hòa. Mùi ẩm mốc phả ra trước cả hơi mát.',
      'Bạn hạ kính xuống cho thoáng thì gặp ngay khói bụi giờ đi làm. Đóng kính lại, mùi vẫn còn đó. Lọ nước hoa treo trên gương đã thay mấy lần mà không ăn thua.',
    ],
    nguyen_do: {
      tieu_de: 'Thứ nằm sau hộp đồ ghế phụ',
      chu: [
        'Trên nhiều xe, gió điều hòa đi qua một tấm lọc trước khi vào khoang lái. Bụi, lá khô và hơi ẩm dừng lại ở đó. Sau nhiều tháng chạy phố, tấm lọc ngả đen, gió yếu đi và mùi bắt đầu xuất hiện.',
        'Nước hoa chỉ che được mùi. Tấm lọc bẩn vẫn ở nguyên chỗ cũ, và sáng nào gió cũng thổi qua nó.',
      ],
      anh: IMAGES.buoc.loc[1],
    },
    con_so: {
      so: '2 lớp',
      chu: 'trong một tấm lọc: giấy F6 giữ bụi, than hoạt tính giảm mùi.',
    },
    giai_phap: {
      tieu_de: 'Hai lớp lọc trong một tấm',
      phan: [
        {
          tieu_de: 'Giấy lọc F6 giữ bụi',
          chu: 'Giấy sợi composite cấp F6 giữ bụi mịn và phấn hoa. Giấy được gấp nếp để có thêm diện tích lọc trong cùng một khung nhỏ.',
          anh: IMAGES.canCanh.locGiay,
        },
        {
          tieu_de: 'Than hoạt tính giảm mùi',
          chu: 'Lớp than dạng tổ ong, chỉ số Iodine 800 mg/g, hấp phụ mùi ẩm mốc, khói xe và mùi đồ ăn.',
          anh: IMAGES.canCanh.locThan,
        },
        {
          tieu_de: 'Đệm mút khít hộc lọc',
          chu: 'Viền mút ôm sát khoang chứa để gió đi qua lớp lọc thay vì lọt qua khe. Có hơn 30 cỡ theo dòng xe.',
          anh: IMAGES.tachNen.locXanh,
        },
      ],
    },
    tu_lam: {
      tieu_de: 'Bốn bước, ngay tại nhà',
      buoc: [
        'Tắt máy, dọn hộp đồ ghế phụ rồi mở nắp ngăn chứa lọc.',
        'Rút tấm lọc cũ ra và nhớ chiều mũi tên trên đó.',
        'Lau sạch bụi và lá khô trong khoang chứa.',
        'Đặt tấm mới nằm phẳng, đúng chiều, đóng nắp rồi bật điều hòa kiểm tra.',
      ],
      anh: IMAGES.buoc.loc[3],
      lien_ket: {
        ten: 'Hướng dẫn thay lọc gió chi tiết',
        href: '/kien-thuc/cach-thay-loc-gio-dieu-hoa-tai-nha',
      },
    },
    ket: 'Sáng hôm sau, bạn đóng kín cửa xe và bật bài nhạc quen. Lọ nước hoa trên gương được tháo xuống.',
    luu_y: CAU_CHUYEN['loc-gio-dieu-hoa'].luu_y,
  },
  {
    slug: 'chuyen-xe-ve-sau-bua-nuong',
    san_pham: 'loc-gio-dieu-hoa-cao-cap',
    nhom: 'Lọc gió cao cấp',
    tieu_de: 'Chuyến xe về sau bữa nướng',
    tom_tat: 'Bữa ăn đã xong. Mùi khói thì theo mọi người lên xe.',
    anh: IMAGES.viral.cabinFilterF6,
    mo_dau: [
      'Tối cuối tuần, cả nhóm ngồi quanh bếp nướng tới khuya. Lúc ra về, mùi khói bám trên áo, trên tóc, rồi theo mọi người lên xe.',
      'Cửa đóng, điều hòa chạy, mùi ở lại suốt đường về. Sáng hôm sau mở cửa xe đi làm, nó vẫn còn đó.',
    ],
    nguyen_do: {
      tieu_de: 'Khoang xe nhỏ, mùi đi vòng quanh',
      chu: [
        'Khi để chế độ lấy gió trong, không khí chạy vòng qua hệ thống điều hòa rồi quay lại khoang xe. Mùi cũng đi theo vòng đó.',
        'Giấy lọc giữ được hạt bụi, còn mùi thì lọt qua. Muốn giảm mùi, trên đường gió đi phải có thêm một lớp vật liệu giữ được mùi.',
      ],
      anh: IMAGES.viral.aiCompanionCockpit,
    },
    con_so: {
      so: '800 mg/g',
      chu: 'là chỉ số Iodine của lớp than hoạt tính trong tấm lọc mặt trắng.',
    },
    giai_phap: {
      tieu_de: 'Đặt một lớp than trên đường gió đi',
      phan: [
        {
          tieu_de: 'Than hoạt tính tổ ong',
          chu: 'Chỉ số Iodine 800 mg/g. Khi gió đi qua các ô tổ ong, than hấp phụ mùi đồ ăn, khói xe và mùi ẩm mốc.',
          anh: IMAGES.canCanh.locThan,
        },
        {
          tieu_de: 'Bản mặt trắng, ba cỡ',
          chu: 'VN-LGDH-V ghép giấy lọc F6 và than hoạt tính vào cùng một tấm viền trắng. Hiện có 3 cỡ: 215×190×29, 218×197×35 và 210×205×29 mm.',
          anh: IMAGES.products.locGio.gallery[5],
        },
      ],
    },
    tu_lam: {
      tieu_de: 'Chọn đúng tấm lọc cho xe',
      buoc: [
        'Rút tấm lọc cũ ra, đo dài, rộng và dày bằng mm.',
        'So với ba cỡ của bản mặt trắng. Không khớp thì chọn bản mặt xanh, có hơn 30 cỡ.',
        'Chưa chắc thì gọi hotline, đọc tên xe và đời xe.',
      ],
      lien_ket: {
        ten: 'Bao lâu nên thay lọc gió điều hòa?',
        href: '/kien-thuc/bao-lau-thay-loc-gio-dieu-hoa',
      },
    },
    ket: 'Bữa nướng tuần sau vẫn hẹn nhau, và bạn không còn ngại chuyến xe về.',
  },
  {
    slug: 'quang-sang-tren-kinh-luc-chin-gio-toi',
    san_pham: 'tay-o-kinh',
    nhom: 'Tẩy ố kính',
    tieu_de: 'Quầng sáng trên kính lúc chín giờ tối',
    tom_tat:
      'Kính rửa rất kỹ mà đêm về vẫn chói. Vấn đề nằm ở một lớp màng ban ngày khó nhìn thấy.',
    anh: IMAGES.viral.heroRainDrive,
    mo_dau: [
      'Trời vừa tạnh mưa. Xe đối diện bật đèn, cả mặt kính bừng lên một quầng sáng. Bạn nheo mắt, giảm ga, chờ xe kia đi qua.',
      'Cuối tuần bạn rửa kính thật kỹ, lau hai lượt khăn. Tối hôm sau, quầng sáng vẫn ở đó.',
    ],
    nguyen_do: {
      tieu_de: 'Lớp màng ban ngày khó thấy',
      chu: [
        'Khói xe, bụi đường và sáp rửa xe tích lại trên kính thành một lớp màng dầu mỏng. Ban ngày khó thấy. Ban đêm, dưới ánh đèn, nó làm ánh sáng loang ra, có khi ánh lên màu cầu vồng.',
        'Nước rửa kính cuốn trôi bụi, còn màng dầu bám lâu ngày thì ở lại. Những đốm trắng do nước khô đi để lại khoáng cũng vậy.',
      ],
      anh: IMAGES.viral.denDoiDien,
    },
    con_so: {
      so: '100 g',
      chu: 'kem nằm sẵn trong tay cầm. Bóp nhẹ là kem ra ở giữa đế chà.',
    },
    giai_phap: {
      tieu_de: 'Vết đã bám chặt thì phải chà',
      phan: [
        {
          tieu_de: 'Kem có hạt mịn',
          chu: 'VN-TOK chứa Cerium Dioxide và cao lanh, làm sạch màng dầu, vết ố và cặn canxi trên mặt kính ngoài.',
          anh: IMAGES.products.tayOKinh.gallery[2],
        },
        {
          tieu_de: 'Chai liền đế chà',
          chu: 'Tay cầm, kem và đế mút nằm trong một chai 100g. Bóp nhẹ là kem ra từ lỗ giữa đế chà, không cần chuẩn bị thêm dụng cụ chà.',
          anh: IMAGES.buoc.tok[1],
        },
      ],
    },
    tu_lam: {
      tieu_de: 'Làm từng bước cho an toàn',
      buoc: [
        'Đeo găng tay và kính bảo hộ, làm nơi thoáng gió, đỗ xe chỗ râm cho kính nguội.',
        'Rửa hết bụi cát rồi lau khô, vì cát còn sót có thể làm xước kính.',
        'Lắc đều chai, bóp kem ra và chà nhẹ tay. Chỗ còn vệt thì làm lại.',
        'Xịt nước rửa hết kem, lau khô rồi đậy chặt nắp. Để xa tầm tay trẻ em.',
      ],
      anh: IMAGES.buoc.tok[2],
      lien_ket: { ten: 'Cách tẩy ố kính an toàn', href: '/kien-thuc/cach-tay-o-kinh-o-to-tai-nha' },
    },
    ket: 'Tối đó bạn đi lại đúng con đường ấy, qua một tấm kính đã sạch.',
    luu_y: CAU_CHUYEN['tay-o-kinh'].luu_y,
  },
  {
    slug: 'bam-phun-nuoc-ma-khong-ra-giot-nao',
    san_pham: 'vien-sui-rua-kinh',
    nhom: 'Viên sủi rửa kính',
    tieu_de: 'Bấm phun nước mà không ra giọt nào',
    tom_tat: 'Nước rửa kính hay cạn đúng vào lúc kính bẩn nhất.',
    anh: IMAGES.viral.effervescentTablet,
    anh_the: IMAGES.buoc.sui[0],
    mo_dau: [
      'Giữa trưa, trên đường dài. Xe tải phía trước hất bụi lên kính, thêm vài vết côn trùng đã khô cứng. Bạn bấm phun nước rửa kính.',
      'Cần gạt chạy, còn vòi phun thì im. Bụi khô bị kéo thành một vệt mờ ngang tầm mắt.',
    ],
    nguyen_do: {
      tieu_de: 'Can nước trong cốp, hay lọ nhỏ trong hộc xe',
      chu: [
        'Nhiều người chở sẵn một can nước rửa kính cho chắc. Can chiếm chỗ, lăn qua lăn lại, rồi cũng có hôm quên mang.',
        'Đổ tạm nước lã thì bụi trôi đi, còn dầu mỡ và vết côn trùng ở lại trên kính.',
      ],
      anh: IMAGES.categories['vien-sui-rua-kinh'],
    },
    con_so: {
      so: '60 lít',
      chu: 'nước rửa kính, pha từ một lọ 15 viên nằm gọn trong hộc xe.',
    },
    giai_phap: {
      tieu_de: 'Một viên, bốn lít nước sạch',
      phan: [
        {
          tieu_de: 'Pha ngay tại chỗ',
          chu: 'Một viên sủi 4g pha với 4 lít nước sạch là thành nước rửa kính, không cần cốc đong.',
          anh: IMAGES.canCanh.suiTan,
        },
        {
          tieu_de: 'Nằm gọn trong hộc xe',
          chu: 'Một lọ 15 viên pha được 60 lít. Trên đường đi, bạn chỉ cần tìm nước sạch ở trạm dừng gần nhất.',
          anh: IMAGES.products.vienSui.gallery[3],
        },
        {
          tieu_de: 'Dành cho vết bẩn hằng ngày',
          chu: 'Dùng cho bụi đường, dầu mỡ mới bám và vết côn trùng. Kính bám màng dầu lâu ngày thì cần kem tẩy ố.',
          anh: IMAGES.canCanh.suiBot,
        },
      ],
    },
    tu_lam: {
      tieu_de: 'Pha thẳng vào bình của xe',
      buoc: [
        'Tắt máy, mở nắp ca-pô, tìm bình có biểu tượng kính lái với tia nước. Đừng nhầm với bình nước làm mát.',
        'Thả một viên vào bình rồi đổ 4 lít nước sạch. Bình nhỏ hơn 4 lít thì pha trong can sạch trước.',
        'Chờ viên tan hết rồi đậy nắp.',
      ],
      anh: IMAGES.buoc.sui[1],
      lien_ket: {
        ten: 'Cách pha viên sủi đúng tỷ lệ',
        href: '/kien-thuc/cach-pha-vien-sui-rua-kinh-o-to',
      },
    },
    ket: 'Năm phút sau bạn lại lên đường, trong cốp không có thêm can nước nào.',
    luu_y: CAU_CHUYEN['vien-sui-rua-kinh'].luu_y,
  },
];

export function getStoryBySlug(slug: string): TrangCauChuyen | undefined {
  return TRANG_CAU_CHUYEN.find((s) => s.slug === slug);
}

/** Đường dẫn trang câu chuyện của một sản phẩm, không có thì trả về undefined. */
export function getStoryPathByProduct(productSlug: string): string | undefined {
  const story = TRANG_CAU_CHUYEN.find((s) => s.san_pham === productSlug);
  return story && `/cau-chuyen/${story.slug}`;
}

/** Số phút đọc, tính theo khoảng 220 tiếng một phút. */
export function getReadingMinutes(story: TrangCauChuyen): number {
  const text = [
    story.tom_tat,
    ...story.mo_dau,
    ...story.nguyen_do.chu,
    story.con_so.chu,
    ...story.giai_phap.phan.map((p) => p.chu),
    ...story.tu_lam.buoc,
    story.ket,
    story.luu_y ?? '',
  ].join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}
