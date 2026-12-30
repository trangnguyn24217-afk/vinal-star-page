import { IMAGES, type ImageEntry } from './images';

/**
 * Hàng giải pháp trên trang chủ và trang Sản phẩm & Dịch vụ: bắt đầu từ chuyện khách gặp,
 * rồi mới nói sản phẩm giải quyết thế nào. Tra theo slug sản phẩm.
 */
export interface GiaiPhap {
  chu: string;
  anh: ImageEntry;
}

export const GIAI_PHAP: Record<string, GiaiPhap> = {
  'gat-mua-aeroglide': {
    chu: 'Mưa đổ xuống giữa đường về, gạt mưa rít lên và để lại một vệt nước ngay tầm mắt. AeroGlide có thanh thép đàn hồi 14 mm ôm theo độ cong của kính, lưỡi cao su phủ Graphite Nano để hạn chế tiếng rít. Có 7 cỡ từ 14 đến 26 inch.',
    anh: IMAGES.viral.wiperAeroGlide,
  },
  'gat-mua-three-glide': {
    chu: 'Xe chạy càng nhanh, gió càng muốn nhấc thanh gạt khỏi mặt kính. THREE-GLIDE dùng khung thép nhớ SK5 chia lực ép ra 8 điểm, vỏ ba đoạn khí động học giữ thân gạt đầm chắc trước gió ngược.',
    anh: IMAGES.categories['gat-mua'],
  },
  'loc-gio-dieu-hoa': {
    chu: 'Bật điều hòa mà mùi ẩm mốc ra trước hơi mát thường là do tấm lọc nằm sau hộp đồ ghế phụ. Lọc gió VINALSTAR giữ bụi mịn bằng giấy lọc F6 và giảm mùi bằng than hoạt tính. Có hơn 30 cỡ, phần lớn xe tự thay được tại nhà.',
    anh: IMAGES.viral.cabinFilterF6,
  },
  'loc-gio-dieu-hoa-cao-cap': {
    chu: 'Mùi đồ ăn và khói xe hay ở lại rất lâu trong khoang xe kín. Bản mặt trắng VN-LGDH-V ghép giấy lọc F6 và than hoạt tính Iodine 800 mg/g vào cùng một tấm, hiện có 3 cỡ.',
    anh: IMAGES.products.locGio.gallery[5],
  },
  'tay-o-kinh': {
    chu: 'Kính rửa rất kỹ mà đêm về đèn xe đối diện vẫn loang khắp mặt kính, đó thường là màng dầu. Kem VN-TOK chứa Cerium Dioxide, làm sạch màng dầu, vết ố và cặn canxi ở mặt kính ngoài. Chai liền sẵn đế chà.',
    anh: IMAGES.buoc.tok[2],
  },
  'vien-sui-rua-kinh': {
    chu: 'Đường dài nhiều bụi, bấm phun nước mà không ra giọt nào. Thả 1 viên sủi vào 4 lít nước sạch là có nước rửa kính, không phải chở theo can. Lọ 15 viên pha được 60 lít.',
    anh: IMAGES.buoc.sui[0],
  },
};
