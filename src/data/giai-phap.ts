import { IMAGES, type ImageEntry } from './images';

/**
 * Hàng sản phẩm trên trang chủ và trang Sản phẩm, tra theo slug.
 *
 * Mỗi hàng đi theo một nhịp: cảnh khách gặp trên xe, một con số dễ nhớ, rồi sản phẩm gỡ thế nào.
 * Con số lấy từ thông số trong products.js, không tự đặt ra.
 */
export interface GiaiPhap {
  /** Cảnh quen thuộc trên xe, chưa nhắc tới sản phẩm */
  canh: string;
  /** Con số lớn đứng riêng */
  so: string;
  so_nghia: string;
  /** Sản phẩm giải quyết thế nào */
  chu: string;
  anh: ImageEntry;
}

export const GIAI_PHAP: Record<string, GiaiPhap> = {
  'gat-mua-aeroglide': {
    canh: 'Mưa đổ xuống giữa đường về. Gạt mưa rít lên, để lại một vệt nước ngay tầm mắt.',
    so: '7 cỡ',
    so_nghia: 'từ 14 đến 26 inch, chọn riêng cho từng bên',
    chu: 'Thanh thép đàn hồi 14 mm ôm theo độ cong của kính. Lưỡi cao su phủ Graphite Nano để hạn chế tiếng rít.',
    anh: IMAGES.viral.wiperAeroGlide,
  },
  'gat-mua-three-glide': {
    canh: 'Xe lên cao tốc, gió tạt ngược. Thanh gạt rung, nước lọt qua ngay giữa kính.',
    so: '8 điểm',
    so_nghia: 'ép lưỡi gạt nằm sát mặt kính',
    chu: 'Khung thép nhớ SK5 chia đều lực ép dọc theo lưỡi. Vỏ ba đoạn khí động học giữ thân gạt đầm chắc trước gió ngược.',
    anh: IMAGES.categories['gat-mua'],
  },
  'loc-gio-dieu-hoa': {
    canh: 'Bảy giờ sáng, bạn bật điều hòa. Mùi ẩm mốc phả ra trước cả hơi mát.',
    so: 'Hơn 30 cỡ',
    so_nghia: 'theo dòng xe và đời xe',
    chu: 'Giấy lọc F6 giữ bụi mịn, than hoạt tính giảm mùi. Phần lớn xe tự thay được tại nhà theo 4 bước.',
    anh: IMAGES.viral.cabinFilterF6,
  },
  'loc-gio-dieu-hoa-cao-cap': {
    canh: 'Bữa nướng đã xong. Mùi khói theo mọi người lên xe và ở lại đến sáng hôm sau.',
    so: '800 mg/g',
    so_nghia: 'chỉ số Iodine của lớp than hoạt tính',
    chu: 'Bản mặt trắng VN-LGDH-V ghép giấy lọc F6 và than hoạt tính vào cùng một tấm. Hiện có 3 cỡ.',
    anh: IMAGES.products.locGio.gallery[5],
  },
  'tay-o-kinh': {
    canh: 'Kính rửa rất kỹ mà đêm về, đèn xe đối diện vẫn loang khắp mặt kính.',
    so: '1 chai',
    so_nghia: 'có sẵn kem, tay cầm và đế chà',
    chu: 'Quầng sáng ấy thường là do màng dầu. Kem VN-TOK chứa Cerium Dioxide, làm sạch màng dầu, vết ố và cặn canxi ở mặt kính ngoài.',
    anh: IMAGES.buoc.tok[2],
  },
  'vien-sui-rua-kinh': {
    canh: 'Đường dài nhiều bụi. Bạn bấm phun nước mà không ra giọt nào.',
    so: '60 lít',
    so_nghia: 'nước rửa kính, pha từ một lọ 15 viên',
    chu: 'Thả 1 viên vào 4 lít nước sạch là dùng được, không phải chở theo can.',
    anh: IMAGES.buoc.sui[0],
  },
};
