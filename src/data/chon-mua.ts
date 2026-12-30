/**
 * GIÚP KHÁCH QUYẾT ĐỊNH trên trang từng sản phẩm, tra theo slug.
 *
 * Nói cả trường hợp chưa hợp: khách mua đúng thì ít đổi trả và tin shop hơn.
 * Chỉ viết điều đã có trong thông số, hỏi đáp và bài hướng dẫn.
 */
export interface ChonMua {
  hop: string[];
  chua_hop: string[];
  di_cung: { slug: string; vi_sao: string }[];
}

export const CHON_MUA: Record<string, ChonMua> = {
  'gat-mua-aeroglide': {
    hop: [
      'Gạt cũ kêu rít, để lại vệt dù đã lau sạch.',
      'Cần gạt của xe dùng kiểu nút bấm.',
      'Bạn thích thân gạt liền khối, không khung xương.',
    ],
    chua_hop: [
      'Cần gạt móc chữ U: xem THREE-GLIDE trước.',
      'Kính còn màng dầu: làm sạch kính đã, nếu không gạt mới vẫn kêu.',
    ],
    di_cung: [
      { slug: 'tay-o-kinh', vi_sao: 'Làm sạch màng dầu trước khi lắp gạt mới.' },
      { slug: 'vien-sui-rua-kinh', vi_sao: 'Có nước rửa kính thì lưỡi gạt không phải kéo bụi khô.' },
    ],
  },
  'gat-mua-three-glide': {
    hop: [
      'Cần gạt của xe là móc chữ U.',
      'Hay chạy cao tốc, gạt cũ rung khi gặp gió ngược.',
      'Kính cong, gạt cũ sót nước ở giữa.',
    ],
    chua_hop: [
      'Cần gạt kiểu nút bấm: xem AeroGlide trước.',
      'Đã thay lưỡi mới mà vẫn rung: nhờ thợ kiểm tra lực ép của cần gạt.',
    ],
    di_cung: [
      { slug: 'tay-o-kinh', vi_sao: 'Làm sạch màng dầu trước khi lắp gạt mới.' },
      { slug: 'vien-sui-rua-kinh', vi_sao: 'Có nước rửa kính thì lưỡi gạt không phải kéo bụi khô.' },
    ],
  },
  'loc-gio-dieu-hoa': {
    hop: [
      'Bật điều hòa có mùi ẩm mốc, hoặc gió yếu dù quạt mạnh.',
      'Đã 6 tháng hoặc 8.000 – 10.000 km chưa mở ra xem.',
      'Bạn muốn tự thay tại nhà.',
    ],
    chua_hop: [
      'Vừa thay lọc mà vẫn còn mùi nặng: nên kiểm tra dàn lạnh.',
      'Chưa biết cỡ: đo tấm lọc cũ hoặc gọi hotline trước khi đặt.',
    ],
    di_cung: [
      { slug: 'gat-mua-aeroglide', vi_sao: 'Cùng mốc 6 tháng, xem luôn lưỡi gạt.' },
      { slug: 'vien-sui-rua-kinh', vi_sao: 'Mở nắp ca-pô thì châm luôn nước rửa kính.' },
    ],
  },
  'loc-gio-dieu-hoa-cao-cap': {
    hop: [
      'Xe dùng một trong ba cỡ 215×190×29, 218×197×35 hoặc 210×205×29 mm.',
      'Trong xe hay có mùi đồ ăn, khói xe.',
    ],
    chua_hop: [
      'Xe dùng cỡ khác: chọn bản mặt xanh, có hơn 30 cỡ.',
      'Vừa thay lọc mà vẫn còn mùi nặng: nên kiểm tra dàn lạnh.',
    ],
    di_cung: [
      { slug: 'gat-mua-aeroglide', vi_sao: 'Cùng mốc 6 tháng, xem luôn lưỡi gạt.' },
      { slug: 'vien-sui-rua-kinh', vi_sao: 'Mở nắp ca-pô thì châm luôn nước rửa kính.' },
    ],
  },
  'tay-o-kinh': {
    hop: [
      'Rửa kính sạch rồi mà đèn xe đối diện vẫn loang.',
      'Kính có đốm trắng, lau nước không hết.',
      'Gạt mưa để lại lớp mờ dù lưỡi gạt còn tốt.',
    ],
    chua_hop: [
      'Kính đã xước, rỗ hoặc nứt: nên đưa thợ kính xem.',
      'Mờ ở mặt trong kính: dùng sấy kính hoặc thông gió.',
      'Kính đang có lớp phủ: hỏi nơi đã phủ trước khi dùng.',
    ],
    di_cung: [
      { slug: 'gat-mua-aeroglide', vi_sao: 'Kính sạch rồi mà vẫn sót nước thì tới lượt lưỡi gạt.' },
      { slug: 'vien-sui-rua-kinh', vi_sao: 'Rửa bụi hằng ngày, để dành kem cho vết bám lâu.' },
    ],
  },
  'vien-sui-rua-kinh': {
    hop: [
      'Hay đi đường dài, kính nhanh bám bụi và vết côn trùng.',
      'Không muốn chở theo can nước.',
      'Muốn dùng chung cho cửa sổ và gương trong nhà.',
    ],
    chua_hop: [
      'Kính bám màng dầu lâu ngày: cần kem tẩy ố.',
      'Bình còn nước mà vòi không phun: nhờ thợ xem đầu phun.',
    ],
    di_cung: [
      { slug: 'tay-o-kinh', vi_sao: 'Cho màng dầu và cặn khoáng mà nước rửa kính không lấy được.' },
      { slug: 'gat-mua-aeroglide', vi_sao: 'Phun nước rồi mà vẫn để lại vệt thì xem lưỡi gạt.' },
    ],
  },
};
CHON_MUA['gat-mua'] = CHON_MUA['gat-mua-aeroglide'];
