import { IMAGES, type ImageEntry } from './images';

/**
 * "Xe bạn đang gặp chuyện gì?" trên trang chủ. Khách chọn theo điều đang làm mình khó chịu,
 * không cần biết trước tên sản phẩm. Mỗi dòng dẫn tới một câu chuyện trong trang-cau-chuyen.ts.
 */
export interface ChuyenGap {
  dau_hieu: string;
  nguyen_do: string;
  cau_chuyen: string;
  anh: ImageEntry;
}

export const CHUYEN_GAP: ChuyenGap[] = [
  {
    dau_hieu: 'Gạt mưa kêu rít, để lại vệt',
    nguyen_do: 'Thường là lưỡi cao su đã chai vì nắng.',
    cau_chuyen: 'con-mua-luc-nam-gio-chieu',
    anh: IMAGES.categories['gat-mua'],
  },
  {
    dau_hieu: 'Đèn xe đối diện loang khắp kính',
    nguyen_do: 'Thường là màng dầu bám lâu ngày.',
    cau_chuyen: 'quang-sang-tren-kinh-luc-chin-gio-toi',
    anh: IMAGES.viral.denDoiDien,
  },
  {
    dau_hieu: 'Bật điều hòa là có mùi',
    nguyen_do: 'Thường là tấm lọc gió đã bẩn.',
    cau_chuyen: 'mui-la-tren-xe-moi-sang',
    anh: IMAGES.viral.aiCompanionCockpit,
  },
  {
    dau_hieu: 'Bấm phun nước, vòi im',
    nguyen_do: 'Thường là bình nước rửa kính đã cạn.',
    cau_chuyen: 'bam-phun-nuoc-ma-khong-ra-giot-nao',
    anh: IMAGES.buoc.sui[0],
  },
];
