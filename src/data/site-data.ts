/**
 * ============================================================================
 * DỮ LIỆU CHÍNH SÁCH VÀ DANH SÁCH TỈNH THÀNH – VINAL AUTO / VINALSTAR
 * ============================================================================
 */

import { config } from '../config';

export interface PolicyDocument {
  slug: 'bao-hanh' | 'bao-mat' | 'doi-tra' | 'van-chuyen' | 'khieu-nai';
  title: string;
  summary: string;
  sections: { heading: string; content: string }[];
}

export const POLICY_DOCUMENTS: Record<PolicyDocument['slug'], PolicyDocument> = {
  'bao-hanh': {
    slug: 'bao-hanh',
    title: 'Chính sách bảo hành',
    summary: 'Quy định tiếp nhận và hỗ trợ bảo hành sản phẩm thương hiệu VINALSTAR.',
    sections: [
      {
        heading: 'Tiếp nhận hỗ trợ bảo hành',
        content: `Sản phẩm chính hãng thương hiệu VINALSTAR được hỗ trợ kiểm tra lỗi kỹ thuật từ nhà sản xuất. Quý khách và đối tác đại lý vui lòng liên hệ Hotline ${config.HOTLINE_DISPLAY} để được hướng dẫn quy trình xử lý.`,
      },
      {
        heading: 'Điều kiện áp dụng',
        content:
          'Áp dụng cho sản phẩm còn nguyên hiện trạng lỗi từ nhà sản xuất, chưa bị biến dạng do tác động ngoại lực hoặc lắp đặt sai quy cách.',
      },
    ],
  },
  'doi-tra': {
    slug: 'doi-tra',
    title: 'Chính sách đổi trả',
    summary: 'Quy định hỗ trợ đổi trả sản phẩm thương hiệu VINALSTAR qua hệ thống phân phối chính hãng.',
    sections: [
      {
        heading: 'Điều kiện đổi trả',
        content: `Sản phẩm còn nguyên bao bì, phụ kiện đi kèm và chưa qua sử dụng được hỗ trợ tiếp nhận đổi trả theo quy định của kênh phân phối hoặc liên hệ trực tiếp Hotline ${config.HOTLINE_DISPLAY}.`,
      },
      {
        heading: 'Kênh áp dụng',
        content:
          'Đối với sản phẩm mua qua kênh thương mại điện tử chính hãng (Shopee, TikTok Shop) hoặc hệ thống đại lý, áp dụng đồng thời quy định công khai tại kênh phân phối tương ứng.',
      },
    ],
  },
  'van-chuyen': {
    slug: 'van-chuyen',
    title: 'Chính sách vận chuyển',
    summary: 'Thông tin đóng gói và giao nhận hàng hóa đối với đối tác đại lý và kênh phân phối chính hãng.',
    sections: [
      {
        heading: 'Phạm vi giao nhận',
        content:
          'VINAL AUTO phối hợp với các đơn vị vận chuyển giao hàng trên toàn quốc cho hệ thống đại lý và các kênh phân phối chính hãng.',
      },
      {
        heading: 'Kiểm tra hàng hóa khi nhận',
        content: `Quý đối tác và khách hàng vui lòng kiểm tra đúng mã sản phẩm, số lượng và tình trạng bao bì khi nhận hàng. Mọi phản hồi xin gọi Hotline ${config.HOTLINE_DISPLAY}.`,
      },
    ],
  },
  'khieu-nai': {
    slug: 'khieu-nai',
    title: 'Tiếp nhận khiếu nại',
    summary: 'Cách phản ánh khi sản phẩm hoặc dịch vụ của VINAL AUTO chưa đúng như công bố.',
    sections: [
      {
        heading: 'Gửi khiếu nại ở đâu',
        content: `Gọi Hotline ${config.HOTLINE_DISPLAY} hoặc gửi biểu mẫu ở trang Liên hệ. Nếu mua qua Shopee hoặc TikTok Shop, bạn có thể dùng thêm mục khiếu nại của sàn.`,
      },
      {
        heading: 'Thông tin nên chuẩn bị',
        content:
          'Số điện thoại đặt hàng, tên hoặc mã sản phẩm, nơi mua, ảnh hoặc video thể hiện vấn đề. Có đủ các mục này thì việc kiểm tra nhanh hơn.',
      },
      {
        heading: 'Đơn vị chịu trách nhiệm',
        content: `${config.DOANH_NGHIEP.ten_cong_ty}. Địa chỉ: ${config.DOANH_NGHIEP.dia_chi}.`,
      },
    ],
  },
  'bao-mat': {
    slug: 'bao-mat',
    title: 'Chính sách bảo mật',
    summary: 'Web thu thập thông tin gì, dùng vào việc gì và bạn có quyền gì với thông tin đó.',
    sections: [
      {
        heading: 'Đơn vị quản lý thông tin',
        content: `${config.DOANH_NGHIEP.ten_cong_ty}. Địa chỉ: ${config.DOANH_NGHIEP.dia_chi}. Hotline: ${config.HOTLINE_DISPLAY}.`,
      },
      {
        heading: 'Thông tin bạn gửi qua biểu mẫu',
        content:
          'Web chỉ nhận thông tin bạn chủ động gửi ở trang Liên hệ hoặc Đại lý, gồm họ tên, số điện thoại, tỉnh thành và nội dung trao đổi, kèm thời điểm bạn bấm đồng ý.',
      },
      {
        heading: 'Mục đích sử dụng',
        content:
          'Thông tin trong biểu mẫu chỉ dùng để liên hệ lại về nội dung bạn hỏi hoặc việc hợp tác đại lý. VINAL AUTO không bán và không chuyển thông tin này cho bên khác để quảng cáo.',
      },
      {
        heading: 'Đo lượt xem và quảng cáo',
        content:
          'Khi bạn bấm Đồng ý trên thông báo, web có thể dùng công cụ của Google, Meta và TikTok để đếm lượt xem và đo hiệu quả quảng cáo. Các công cụ này nhận dữ liệu truy cập như trang đã xem, nút đã bấm và loại thiết bị, không nhận họ tên hay số điện thoại bạn điền trong biểu mẫu. Bạn từ chối thì các công cụ này không chạy.',
      },
      {
        heading: 'Bản đồ ở trang Liên hệ',
        content:
          'Trang Liên hệ hiển thị bản đồ của Google. Khi bản đồ tải, Google có thể nhận địa chỉ IP và thông tin trình duyệt của bạn theo chính sách riêng của Google.',
      },
      {
        heading: 'Quyền của bạn',
        content: `Bạn có thể yêu cầu xem, sửa, xóa thông tin đã gửi hoặc rút lại sự đồng ý bất cứ lúc nào qua Hotline ${config.HOTLINE_DISPLAY}.`,
      },
    ],
  },
};

export const VIETNAM_PROVINCES: readonly string[] = [
  'Hà Nội',
  'TP. Hồ Chí Minh',
  'Hải Phòng',
  'Đà Nẵng',
  'Cần Thơ',
  'An Giang',
  'Bà Rịa - Vũng Tàu',
  'Bắc Giang',
  'Bắc Kạn',
  'Bạc Liêu',
  'Bắc Ninh',
  'Bến Tre',
  'Bình Định',
  'Bình Dương',
  'Bình Phước',
  'Bình Thuận',
  'Cà Mau',
  'Cao Bằng',
  'Đắk Lắk',
  'Đắk Nông',
  'Điện Biên',
  'Đồng Nai',
  'Đồng Tháp',
  'Gia Lai',
  'Hà Giang',
  'Hà Nam',
  'Hà Tĩnh',
  'Hải Dương',
  'Hậu Giang',
  'Hòa Bình',
  'Hưng Yên',
  'Khánh Hòa',
  'Kiên Giang',
  'Kon Tum',
  'Lai Châu',
  'Lâm Đồng',
  'Lạng Sơn',
  'Lào Cai',
  'Long An',
  'Nam Định',
  'Nghệ An',
  'Ninh Bình',
  'Ninh Thuận',
  'Phú Thọ',
  'Phú Yên',
  'Quảng Bình',
  'Quảng Nam',
  'Quảng Ngãi',
  'Quảng Ninh',
  'Quảng Trị',
  'Sóc Trăng',
  'Sơn La',
  'Tây Ninh',
  'Thái Bình',
  'Thái Nguyên',
  'Thanh Hóa',
  'Thừa Thiên Huế',
  'Tiền Giang',
  'Trà Vinh',
  'Tuyên Quang',
  'Vĩnh Long',
  'Vĩnh Phúc',
  'Yên Bái',
];
