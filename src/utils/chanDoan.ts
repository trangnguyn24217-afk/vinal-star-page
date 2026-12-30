/**
 * KHÁM XE: từ dấu hiệu khách chọn ra danh sách việc nên làm, đúng thứ tự.
 *
 * Mọi câu ở đây rút từ các bài trong mục Tự chăm xe và lưu ý trên trang sản phẩm. Khi sửa,
 * chỉ viết điều đã có trong thông số và hướng dẫn sử dụng.
 */
export type DauHieuId = 'rit' | 'cao-toc' | 'loa' | 'dom' | 'dieu-hoa' | 'nuoc';

export interface DauHieu {
  id: DauHieuId;
  ten: string;
  /** Cách tự kiểm tra cho chắc trước khi mua */
  tu_kiem: string;
}

export const DAU_HIEU: DauHieu[] = [
  {
    id: 'rit',
    ten: 'Gạt mưa kêu rít, để lại vệt',
    tu_kiem:
      'Vuốt dọc mép cao su của lưỡi gạt. Thấy nứt, sứt hoặc cứng thì nên thay. Còn mềm thì lau sạch kính và lưỡi gạt rồi thử lại.',
  },
  {
    id: 'cao-toc',
    ten: 'Lên cao tốc, thanh gạt rung',
    tu_kiem:
      'Phun nước rồi nhìn đường gạt. Sạch hai đầu mà sót ở giữa, hoặc ngược lại, là thanh gạt không còn ôm theo độ cong của kính.',
  },
  {
    id: 'loa',
    ten: 'Đèn xe đối diện loang khắp kính',
    tu_kiem:
      'Rửa kính, lau khô rồi soi đèn. Vệt loang ánh cầu vồng là màng dầu, nước rửa kính không lấy đi được.',
  },
  {
    id: 'dom',
    ten: 'Kính lấm tấm đốm trắng',
    tu_kiem:
      'Nhìn lúc kính khô. Đốm trắng hoặc vòng tròn, rửa nước hầu như không đổi, là cặn khoáng.',
  },
  {
    id: 'dieu-hoa',
    ten: 'Điều hòa có mùi hoặc gió yếu',
    tu_kiem:
      'Trên nhiều xe, tấm lọc nằm sau hộp đồ ghế phụ. Rút ra xem: ngả đen, có lá khô hoặc có mùi thì nên thay.',
  },
  {
    id: 'nuoc',
    ten: 'Bấm phun nước, vòi im',
    tu_kiem:
      'Mở nắp ca-pô, tìm bình có biểu tượng kính lái với tia nước. Bình cạn thì pha thêm. Còn nước mà vòi vẫn im thì nhờ thợ xem đầu phun.',
  },
];

export interface ViecCanLam {
  san_pham: string;
  vi_sao: string;
  /** Điều nên biết hoặc nên thử trước khi mua */
  luu_y: string;
}

const LA_DAU_HIEU = new Set<string>(DAU_HIEU.map((d) => d.id));

/** Đọc "loa,rit" từ đường dẫn, bỏ giá trị lạ và giá trị trùng. */
export function docDauHieu(raw: string | null | undefined): DauHieuId[] {
  const ids = (raw ?? '').split(',').map((s) => s.trim());
  return DAU_HIEU.map((d) => d.id).filter((id) => ids.includes(id) && LA_DAU_HIEU.has(id));
}

/** Kính sạch trước, rồi mới thay gạt, rồi giữ sạch hằng ngày; lọc gió là việc riêng nên để cuối. */
export function chanDoan(chon: readonly DauHieuId[]): ViecCanLam[] {
  const co = (id: DauHieuId) => chon.includes(id);
  const viec: ViecCanLam[] = [];
  const kinhBan = co('loa') || co('dom');
  const canGat = co('rit') || co('cao-toc');

  if (kinhBan) {
    viec.push({
      san_pham: 'tay-o-kinh',
      vi_sao:
        co('loa') && co('dom')
          ? 'Màng dầu làm đèn loang, cặn khoáng để lại đốm trắng. Cả hai đã bám thì phải chà mới hết.'
          : co('loa')
            ? 'Đèn loang thường do màng dầu bám lâu ngày. Lớp này phải chà mới hết.'
            : 'Đốm trắng thường là cặn khoáng khô lại trên kính. Lớp này phải chà mới hết.',
      luu_y: canGat
        ? 'Làm bước này trước khi thay gạt, vì màng dầu cũng làm gạt mới kêu rít. Đeo găng tay, kính bảo hộ và làm nơi thoáng gió.'
        : 'Đeo găng tay, kính bảo hộ và làm nơi thoáng gió. Kính đã xước hoặc rỗ thì kem không sửa được.',
    });
  }

  if (canGat) {
    const caoToc = co('cao-toc');
    viec.push({
      san_pham: caoToc ? 'gat-mua-three-glide' : 'gat-mua-aeroglide',
      vi_sao: caoToc
        ? 'Khung thép SK5 ép lưỡi gạt ở 8 điểm, vỏ ba đoạn giữ thân gạt đầm chắc trước gió ngược.'
        : 'Lưỡi cao su phủ Graphite Nano để hạn chế tiếng rít, thanh thép 14 mm ôm theo độ cong của kính.',
      luu_y: caoToc
        ? 'Hợp với cần gạt móc chữ U. Cần gạt kiểu nút bấm thì xem AeroGlide.'
        : 'Lau sạch kính và lưỡi gạt cũ trước. Hết kêu thì chưa cần thay.',
    });
  }

  if (co('nuoc')) {
    viec.push({
      san_pham: 'vien-sui-rua-kinh',
      vi_sao: 'Một viên pha với 4 lít nước sạch là đầy bình, không phải chở theo can.',
      luu_y: 'Bình còn nước mà vòi vẫn im thì nhờ thợ xem đầu phun, chưa cần mua gì.',
    });
  }

  if (co('dieu-hoa')) {
    viec.push({
      san_pham: 'loc-gio-dieu-hoa',
      vi_sao: 'Tấm lọc bẩn làm gió yếu và giữ mùi. Giấy F6 giữ bụi mịn, than hoạt tính giảm mùi.',
      luu_y: 'Đo tấm lọc cũ trước khi đặt. Thay lọc mới mà vẫn còn mùi nặng thì nên kiểm tra dàn lạnh.',
    });
  }

  return viec;
}

/** Lời nhắn khách chép sang Messenger hoặc Zalo. */
export function soanLoiNhan(
  xe: string,
  chon: readonly DauHieuId[],
  tenSanPham: readonly string[]
): string {
  const dauHieu = DAU_HIEU.filter((d) => chon.includes(d.id)).map(
    (d) => `- ${d.ten}`
  );
  return [
    'Chào shop, nhờ shop tư vấn giúp mình.',
    `Xe: ${xe.trim() || '(tên xe, đời xe)'}`,
    'Xe đang gặp:',
    ...dauHieu,
    `Mình đang xem: ${tenSanPham.join(', ')}.`,
  ].join('\n');
}
