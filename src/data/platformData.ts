/**
 * ============================================================================
 * DỮ LIỆU CÔNG NGHỆ VẬT LIỆU (6 NỀN TẢNG KỸ THUẬT), TƯƠNG THÍCH XE ĐÃ XÁC MINH,
 * HỆ THỐNG ĐẠI LÝ / PHÂN PHỐI & CHIẾN DỊCH — VINALSTAR BRAND HUB
 * ============================================================================
 * Nguyên tắc: Tuyệt đối không bịa đặt chứng nhận phòng thí nghiệm hay thông số
 * chưa được công bố. Mọi thông số đều trích xuất từ hồ sơ sản phẩm VINALSTAR.
 */

import { config } from '../config';
import { IMAGES, type ImageEntry } from './images';
import type { DealerRecord } from './brandHubStore';

export type MaterialDiagramType =
  | 'graphite-nano'
  | 'spring-steel-14mm'
  | 'sk5-steel'
  | 'f6-composite'
  | 'activated-carbon'
  | 'cerium-dioxide';

export interface MaterialTechnology {
  id: string;
  code: string;
  slug: string;
  eyebrow: string;
  name: string;
  shortName: string;
  diagramType: MaterialDiagramType;
  summary: string;
  materialExplanation: string;
  engineeringPrinciple: string;
  keySpecs: { label: string; value: string }[];
  appliedProductSlugs: string[];
  technicalDocuments: { title: string; type: 'pdf' | 'spec'; url?: string; summary: string }[];
  testingEvidence: {
    verifiedStandards: string[];
    measurementBasis: string;
    honestyNote: string;
  };
  safetyLimitations: string[];
  image: ImageEntry;
}

export const CORE_TECHNOLOGIES: MaterialTechnology[] = [
  {
    id: 'tech-graphite-nano',
    code: '01',
    slug: 'graphite-nano',
    eyebrow: 'TRIBOLOGY & SURFACE COATING',
    name: 'Lớp phủ bề mặt Graphite Nano trên cao su thiên nhiên',
    shortName: 'Graphite Nano',
    diagramType: 'graphite-nano',
    summary:
      'Ứng dụng trên cả hai dòng gạt mưa AeroGlide (VN-GMTM) và THREE-GLIDE (VN-GM), lớp phủ Graphite Nano giúp giảm ma sát trượt giữa mép lưỡi cao su và mặt kính ướt, hạn chế hiện tượng rung nhảy và kêu rít.',
    materialExplanation:
      'Mép lưỡi gạt mưa VINALSTAR được đúc từ cao su thiên nhiên xử lý định hình cạnh cắt sắc, sau đó phủ một lớp vi hạt Graphite Nano đều trên bề mặt tiếp xúc. Graphite có cấu trúc tinh thể dạng lớp dễ trượt lên nhau, tạo vùng đệm bôi trơn khô mỏng ngay tại điểm tiếp xúc kính – cao su.',
    engineeringPrinciple:
      'Khi lưỡi gạt đổi chiều ở hai biên hành trình, hệ số ma sát tĩnh giữa cao su thường và kính ẩm thường tăng đột ngột gây tiếng kêu rít hoặc giật cục. Lớp phủ Graphite Nano giúp mép cao su lật góc mượt hơn, duy trì màng nước siêu mỏng đồng đều và bảo vệ độ đàn hồi mép lưỡi dưới nắng nóng nhiệt đới.',
    keySpecs: [
      { label: 'Vật liệu nền', value: 'Cao su thiên nhiên định hình mép cắt' },
      { label: 'Công nghệ phủ', value: 'Graphite Nano giảm hệ số ma sát' },
      { label: 'Dải kích thước áp dụng', value: '7 cỡ: 14" (350 mm) – 26" (650 mm)' },
      { label: 'Sản phẩm ứng dụng', value: 'AeroGlide (VN-GMTM), THREE-GLIDE (VN-GM)' },
    ],
    appliedProductSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    technicalDocuments: [
      {
        title: 'Hồ sơ kỹ thuật Gạt mưa AeroGlide (VN-GMTM)',
        type: 'spec',
        url: '/san-pham/gat-mua-aeroglide',
        summary: 'Bảng thông số vật liệu, kích thước 14–26 inch và chuẩn ngàm nút bấm.',
      },
      {
        title: 'Hướng dẫn xử lý gạt mưa kêu rít & bảo dưỡng lưỡi cao su',
        type: 'spec',
        url: '/kien-thuc/gat-mua-keu-rit-de-lai-vet',
        summary: 'Quy trình kiểm tra kính, vệ sinh lưỡi gạt và nhận diện thời điểm cần thay.',
      },
    ],
    testingEvidence: {
      verifiedStandards: [
        'Công bố cấu tạo chính thức từ bảng thông số sản phẩm VINAL AUTO / VINALSTAR',
        'Chuẩn kích thước hệ mét – inch đồng bộ 7 cỡ từ 350 mm đến 650 mm',
      ],
      measurementBasis:
        'Các thông số vật liệu và quy cách cơ khí được ghi nhận trực tiếp từ hồ sơ sản phẩm của nhà sản xuất và công bố minh bạch trên bao bì VINALSTAR.',
      honestyNote:
        'VINALSTAR không tự công bố số chu kỳ gạt giả định hay chứng nhận phòng thí nghiệm bên thứ ba khi chưa có hồ sơ kiểm định phát hành chính thức. Thời hạn sử dụng thực tế phụ thuộc cường độ nắng nóng, bụi cát và thói quen vệ sinh kính.',
    },
    safetyLimitations: [
      'Không bật gạt mưa khi kính khô và còn nhiều cát bụi vì hạt cát có thể mài mòn nhanh lớp phủ Graphite Nano và làm xước kính lái.',
      'Không lau mép lưỡi cao su bằng dung môi mạnh (xăng, dầu hỏa, cồn đậm đặc) làm bong lớp phủ bề mặt.',
      'Kính bị bám màng dầu giao thông nặng vẫn sẽ để lại vệt mờ ngay cả khi lắp lưỡi gạt mới — cần xử lý kính bằng kem VN-TOK trước.',
    ],
    image: IMAGES.canCanh.aeroDau,
  },
  {
    id: 'tech-spring-steel-14mm',
    code: '02',
    slug: 'spring-steel-14mm',
    eyebrow: 'FLAT BEAM ELASTICITY',
    name: 'Thép đàn hồi carbon cao bản 14 mm định hình nhiệt',
    shortName: 'Spring Steel 14 mm',
    diagramType: 'spring-steel-14mm',
    summary:
      'Kết cấu sống thép carbon cao bản rộng 14 mm định hình cong theo nhiệt trên dòng gạt thân mềm AeroGlide (VN-GMTM), tạo lực ép trải đều liên tục dọc theo độ cong kính chắn gió mà không cần khung xương khớp nối.',
    materialExplanation:
      'Thay vì sử dụng khung kim loại nhiều khớp truyền thống, dòng thân mềm không khung xương AeroGlide tích hợp thanh sống thép đàn hồi carbon cao có bề rộng 14 mm, được gia nhiệt tạo bán kính cong chuẩn sẵn (memory curve) và bọc kín trong cánh gió TPE liền khối.',
    engineeringPrinciple:
      'Khi lắp lên cần gạt và ép xuống kính, thanh thép bản 14 mm duỗi đàn hồi, chuyển hóa lực lò xo từ tâm cần gạt thành dải áp lực tiếp xúc liên tục từ gốc tới ngọn lưỡi. Kết hợp mặt cắt khí động học của cánh gió TPE, luồng gió ngược khi xe chạy tốc độ cao sẽ tạo thêm lực nén xuống kính thay vì nâng thanh gạt.',
    keySpecs: [
      { label: 'Kết cấu khung', value: 'Thanh thép đàn hồi carbon cao bản 14 mm' },
      { label: 'Xử lý tạo hình', value: 'Định hình nhiệt giữ bán kính cong ổn định' },
      { label: 'Vỏ khí động học', value: 'Cánh gió TPE liền khối chạy dọc thân' },
      { label: 'Đầu nối', value: 'Đế nối đa năng kiểu nút bấm (AeroGlide)' },
    ],
    appliedProductSlugs: ['gat-mua-aeroglide'],
    technicalDocuments: [
      {
        title: 'Chi tiết kỹ thuật VINALSTAR AeroGlide (VN-GMTM)',
        type: 'spec',
        url: '/san-pham/gat-mua-aeroglide',
        summary: 'Sơ đồ 4 điểm chạm cấu tạo và bảng 7 cỡ tiêu chuẩn.',
      },
      {
        title: 'Hướng dẫn đo chiều dài & nhận diện ngàm gạt mưa',
        type: 'spec',
        url: '/kien-thuc/cach-chon-kich-thuoc-gat-mua',
        summary: 'Cách đo hai bên riêng biệt và phân biệt chuẩn ngàm theo đời xe.',
      },
    ],
    testingEvidence: {
      verifiedStandards: [
        'Bản rộng thanh thép 14 mm và thiết kế cánh gió TPE liền khối theo hồ sơ kỹ thuật VN-GMTM',
        'Kiểm tra khớp lắp cơ khí theo chuẩn 7 chiều dài 350–650 mm',
      ],
      measurementBasis:
        'Thông số kích thước bản thép 14 mm và kết cấu không khung xương được công bố chính thức trong tài liệu kỹ thuật sản phẩm VINALSTAR AeroGlide.',
      honestyNote:
        'Lực ép thực tế lên kính phụ thuộc đồng thời vào độ đàn hồi của thanh gạt và lò xo của cần gạt nguyên bản trên xe. Nếu cần gạt đã yếu lò xo hoặc bị cong vênh, cần kiểm tra tại xưởng dịch vụ.',
    },
    safetyLimitations: [
      'Luôn lót khăn dày lên kính lái trước khi tháo thanh gạt cũ; cần gạt kim loại bật mạnh xuống kính trần có thể làm nứt vỡ kính chắn gió.',
      'Không bẻ gập ngang thanh thép đàn hồi bản 14 mm vì sẽ làm biến dạng bán kính cong định hình nhiệt, gây sót nước giữa hành trình.',
      'Chọn đúng chiều dài từng bên lái và bên phụ; lắp quá dài có thể khiến hai thanh va chạm nhau khi gạt.',
    ],
    image: IMAGES.canCanh.aeroTay,
  },
  {
    id: 'tech-sk5-steel',
    code: '03',
    slug: 'sk5-steel',
    eyebrow: 'MULTI-POINT HYBRID MECHANICS',
    name: 'Khung thép nhớ cao carbon SK5 phân bổ 8 điểm lực ép',
    shortName: 'SK5 Steel',
    diagramType: 'sk5-steel',
    summary:
      'Ứng dụng trên dòng gạt mưa 3 khúc khí động học THREE-GLIDE (VN-GM), khung thép nhớ cao carbon SK5 chia đều tải trọng từ cần gạt ra 8 điểm tỳ độc lập và được bảo vệ dưới lớp vỏ 3 đoạn khí động học.',
    materialExplanation:
      'SK5 là mác thép dụng cụ carbon cao nổi bật với độ cứng đàn hồi và khả năng giữ biên dạng tốt. Trong cấu trúc 3 khúc (Hybrid) của THREE-GLIDE, hệ cầu thép SK5 kết nối theo nguyên lý đòn bẩy cân bằng, chia lực ép thành 8 điểm tỳ đều nhau dọc sống cao su.',
    engineeringPrinciple:
      'Trên các dòng xe có kính lái độ cong phức tạp ở hai góc biên hoặc thường vận hành tốc độ cao trên cao tốc, cơ chế 8 điểm tỳ giúp từng phân đoạn lưỡi bám sát bề mặt kính ổn định. Vỏ che 3 đoạn khí động học bên ngoài hạn chế bụi bẩn bám khớp xoay và giảm tiếng ồn gió.',
    keySpecs: [
      { label: 'Mác thép khung', value: 'Thép nhớ cao carbon SK5' },
      { label: 'Cơ chế phân bổ lực', value: 'Hệ đòn bẩy cơ khí 8 điểm lực ép' },
      { label: 'Vỏ bảo vệ', value: 'Vỏ 3 đoạn khí động học (3-Section Hybrid)' },
      { label: 'Đầu nối', value: 'Đầu nối lắp nhanh tương thích xe phổ thông' },
    ],
    appliedProductSlugs: ['gat-mua-three-glide'],
    technicalDocuments: [
      {
        title: 'Hồ sơ kỹ thuật Gạt mưa THREE-GLIDE (VN-GM)',
        type: 'spec',
        url: '/san-pham/gat-mua-three-glide',
        summary: 'Thông số khung SK5, 8 điểm lực ép và so sánh với dòng thân mềm AeroGlide.',
      },
    ],
    testingEvidence: {
      verifiedStandards: [
        'Kết cấu thép nhớ cao carbon SK5 với 8 điểm phân bổ lực ép theo thông số mã VN-GM',
        'Dải 7 quy cách chuẩn 14–26 inch đồng nhất toàn hệ sinh thái gạt mưa VINALSTAR',
      ],
      measurementBasis:
        'Thông số vật liệu thép SK5 và số điểm phân bổ lực ép được trích xuất trực tiếp từ bảng dữ liệu sản phẩm VINAL AUTO.',
      honestyNote:
        'VINALSTAR chỉ công bố đúng cấu trúc cơ khí thực tế của sản phẩm, không gán các thông số thử nghiệm hầm gió chưa qua đo đạc độc lập.',
    },
    safetyLimitations: [
      'Cần kiểm tra khớp đầu nối đã cài chắc hoàn toàn trước khi hạ cần gạt xuống kính và vận hành ở tốc độ cao.',
      'Định kỳ rửa sạch bụi bùn bám tại các khe khớp giữa 3 đoạn vỏ che để cơ chế đòn bẩy 8 điểm chuyển động trơn tru theo độ cong kính.',
      'Khi thay gạt mưa, không dùng lực bẻ mạnh vào vỏ nhựa 3 khúc để tháo chốt.',
    ],
    image: IMAGES.categories['gat-mua'],
  },
  {
    id: 'tech-f6-composite',
    code: '04',
    slug: 'f6-composite-filter',
    eyebrow: 'CABIN PARTICULATE FILTRATION',
    name: 'Giấy lọc sợi composite cấp F6 xếp nếp diện tích rộng',
    shortName: 'F6 Composite Filter',
    diagramType: 'f6-composite',
    summary:
      'Tầng lọc hạt cơ học chủ lực trên lọc gió điều hòa VINALSTAR (VN-LGDH & VN-LGDH-V), sử dụng cấu trúc sợi tổng hợp mảnh cấp F6 gấp nếp dày giúp giữ bụi mịn, phấn hoa mà vẫn đảm bảo lưu lượng gió khoang cabin.',
    materialExplanation:
      'Giấy lọc sợi composite cấp F6 gồm mạng lưới sợi mảnh đan chéo nhiều tầng với kích thước lỗ lọc phân tầng. Tấm lọc được gấp nếp liên tục nhằm tăng tối đa diện tích tiếp xúc không khí trong giới hạn kích thước hộc lọc nhỏ gọn sau cốp phụ.',
    engineeringPrinciple:
      'Không khí từ ngoài hoặc luồng khí tuần hoàn đi qua nếp gấp giấy F6 theo chiều mũi tên định hướng. Các hạt bụi đường, phấn hoa và tạp chất lơ lửng bị giữ lại trên bề mặt và bên trong ma trận sợi, trong khi viền đệm mút bao quanh ép kín thành hộc lọc để ngăn không khí chưa lọc lọt qua khe hở.',
    keySpecs: [
      { label: 'Cấp vật liệu lọc', value: 'Giấy lọc sợi composite cấp F6' },
      { label: 'Cấu trúc tấm lọc', value: 'Gấp nếp tăng diện tích + đệm mút kín viền' },
      { label: 'Độ phủ kích thước', value: 'Hơn 30 mã cỡ D×R×C (mm) theo dòng xe, đời xe' },
      { label: 'Chu kỳ kiểm tra khuyến nghị', value: 'Sau 6 tháng hoặc 8.000 – 10.000 km' },
    ],
    appliedProductSlugs: ['loc-gio-dieu-hoa', 'loc-gio-dieu-hoa-cao-cap'],
    technicalDocuments: [
      {
        title: 'Hướng dẫn tự thay lọc gió điều hòa VINALSTAR (PDF chính hãng)',
        type: 'pdf',
        url: '/tai-lieu/huong-dan-thay-loc-gio-vinalstar.pdf',
        summary: 'Tài liệu PDF 4 bước tháo lắp, hướng dẫn kiểm tra chiều mũi tên gió và bảo quản.',
      },
      {
        title: 'Bài viết: Bao lâu nên thay lọc gió điều hòa ô tô?',
        type: 'spec',
        url: '/kien-thuc/bao-lau-thay-loc-gio-dieu-hoa',
        summary: '4 dấu hiệu nhận biết lọc đã bẩn và mốc thay phù hợp điều kiện đường phố Việt Nam.',
      },
    ],
    testingEvidence: {
      verifiedStandards: [
        'Cấp vật liệu lọc giấy sợi composite F6 công bố trên hồ sơ sản phẩm VN-LGDH & VN-LGDH-V',
        '3 quy cách bản cao cấp VN-LGDH-V xác định chính xác: 215×190×29, 218×197×35, 210×205×29 mm',
      ],
      measurementBasis:
        'Thông số vật liệu F6, cấu tạo 2 lớp, đệm mút viền và chu kỳ kiểm tra 8.000–10.000 km căn cứ trực tiếp theo tờ HDSD lọc gió chính hãng VINALSTAR.',
      honestyNote:
        'Hiệu suất lọc theo tỷ lệ phần trăm cụ thể ở từng dải hạt PM2.5 chưa được công bố dưới dạng chứng thư độc lập; VINALSTAR giữ trạng thái minh bạch thay vì đưa ra con số ước lượng chưa kiểm chứng.',
    },
    safetyLimitations: [
      'Tuyệt đối không giặt nước, sấy nóng hoặc xịt khí nén áp suất mạnh vào tấm lọc — làm rách cấu trúc sợi composite F6 và giảm khả năng giữ bụi.',
      'Không vận hành hệ thống điều hòa khi đã tháo lọc gió ra khỏi hộc vì lá khô và bụi có thể cuốn thẳng vào quạt gió và dàn lạnh.',
      'Phải lắp đúng chiều mũi tên chỉ hướng luồng gió và chọn đúng kích thước D×R×C theo xe để đệm mút ép kín hộc.',
    ],
    image: IMAGES.canCanh.locGiay,
  },
  {
    id: 'tech-activated-carbon',
    code: '05',
    slug: 'activated-carbon',
    eyebrow: 'GAS-PHASE ADSORPTION',
    name: 'Than hoạt tính tổ ong chỉ số Iodine 800 mg/g',
    shortName: 'Activated Carbon',
    diagramType: 'activated-carbon',
    summary:
      'Lớp hấp phụ khí và mùi tích hợp ngay sau tầng giấy lọc F6 trên lọc gió điều hòa VINALSTAR, đạt chỉ số Iodine 800 mg/g giúp hấp phụ mùi ẩm mốc, khói thải giao thông và mùi thức ăn trong khoang xe.',
    materialExplanation:
      'Than hoạt tính được hoạt hóa tạo mạng lưới hàng triệu vi lỗ xốp (micropores) có diện tích bề mặt riêng lớn. Chỉ số Iodine (mg/g) là thước đo tiêu chuẩn phản ánh mức độ phát triển của hệ thống vi lỗ xốp — chỉ số Iodine 800 mg/g cho thấy khả năng hấp phụ phân tử mùi ổn định.',
    engineeringPrinciple:
      'Sau khi luồng khí đi qua tầng lọc hạt F6, các hợp chất hữu cơ dễ bay hơi (mùi ẩm điều hòa, mùi khói xe đô thị, mùi đồ ăn) tiếp tục đi qua lớp than hoạt tính cấu trúc tổ ong và bị giữ lại bên trong các vi lỗ xốp nhờ lực hấp phụ bề mặt, giúp luồng gió thổi ra khoang cabin dễ chịu hơn.',
    keySpecs: [
      { label: 'Chỉ số hấp phụ', value: 'Iodine 800 mg/g' },
      { label: 'Cấu trúc bố trí', value: 'Dạng tổ ong kết hợp trong hệ lọc kép 2 lớp' },
      { label: 'Tác dụng chính', value: 'Hấp phụ mùi ẩm mốc, khói xe, mùi đồ ăn' },
      { label: 'Phiên bản ứng dụng', value: 'VN-LGDH (mặt xanh) & VN-LGDH-V (mặt trắng)' },
    ],
    appliedProductSlugs: ['loc-gio-dieu-hoa', 'loc-gio-dieu-hoa-cao-cap'],
    technicalDocuments: [
      {
        title: 'Hướng dẫn tự thay lọc gió điều hòa (PDF)',
        type: 'pdf',
        url: '/tai-lieu/huong-dan-thay-loc-gio-vinalstar.pdf',
        summary: 'Hướng dẫn quy trình thay thế lọc gió kép F6 + than hoạt tính trong 4 bước.',
      },
      {
        title: 'Hồ sơ lọc gió Bản Cao cấp VN-LGDH-V',
        type: 'spec',
        url: '/san-pham/loc-gio-dieu-hoa-cao-cap',
        summary: 'Chi tiết phiên bản mặt trắng cùng 3 kích thước chuyên biệt.',
      },
    ],
    testingEvidence: {
      verifiedStandards: [
        'Chỉ số than hoạt tính Iodine 800 mg/g được công bố nhất quán trên cả hai dòng VN-LGDH và VN-LGDH-V',
      ],
      measurementBasis:
        'Chỉ số Iodine 800 mg/g là thông số vật liệu đầu vào của lớp than hoạt tính được công bố trong bảng thông số sản phẩm VINAL AUTO.',
      honestyNote:
        'Lớp than hoạt tính sẽ bão hòa dần theo thời gian và độ ẩm không khí. Khi xuất hiện mùi chua hoặc mùi mốc rõ rệt dù đã thay lọc mới, nguyên nhân có thể nằm ở dàn lạnh hoặc ống thoát nước điều hòa cần vệ sinh chuyên sâu.',
    },
    safetyLimitations: [
      'Than hoạt tính dễ hút ẩm và mất hiệu quả hấp phụ nếu bị dính nước — không xịt dung dịch khử mùi lỏng trực tiếp lên bề mặt tấm lọc.',
      'Bảo quản lọc dự phòng trong túi kín nơi khô ráo cho tới khi lắp đặt.',
      'Thay mới ngay khi tấm lọc có mùi hoặc ngả đen thay vì phơi nắng để tái sử dụng.',
    ],
    image: IMAGES.canCanh.locThan,
  },
  {
    id: 'tech-cerium-dioxide',
    code: '06',
    slug: 'cerium-dioxide',
    eyebrow: 'OPTICAL GLASS CHEMISTRY',
    name: 'Hoạt chất quang học Cerium Dioxide (CeO₂) & Cao lanh mịn',
    shortName: 'Cerium Dioxide',
    diagramType: 'cerium-dioxide',
    summary:
      'Thành phần cốt lõi trong kem tẩy ố kính ô tô VN-TOK (100g, tiêu chuẩn Q/LDKj76-2024), kết hợp hạt mịn Cerium Dioxide, cao lanh, glycerol và citral giúp bóc tách màng dầu giao thông và đốm cặn canxi trên mặt kính ngoài.',
    materialExplanation:
      'Cerium Dioxide (CeO₂) là hợp chất đất hiếm nổi tiếng trong ngành quang học nhờ khả năng tương tác hóa-cơ nhẹ với lớp màng bám gốc dầu và muối khoáng (canxi, magiê) trên bề mặt thủy tinh silicat. Khi phối trộn cùng cao lanh, glycerol tạo độ trượt và nước tinh khiết, hỗn hợp kem VN-TOK làm sạch sâu mà vẫn dễ kiểm soát lực tay.',
    engineeringPrinciple:
      'Nước rửa kính hằng ngày chỉ cuốn trôi bụi lỏng và xác côn trùng mới bám, không thể phá vỡ liên kết của màng dầu tích tụ hoặc vết đốm nước cứng lâu ngày gây chói lóa đèn ban đêm. Khi chà nhẹ bằng đế mút tích hợp trên thân chai VN-TOK, các vi hạt CeO₂ cắt tách lớp màng bám, trả lại độ truyền sáng đều cho mặt kính ngoài.',
    keySpecs: [
      { label: 'Thành phần công bố', value: 'Cerium dioxide, cao lanh, glycerol, citral, nước' },
      { label: 'Tiêu chuẩn cơ sở', value: 'Q/LDKj76-2024 (in trên nhãn sản phẩm VN-TOK)' },
      { label: 'Đóng gói công thái học', value: 'Chai 100g liền tay cầm và đế chà mút có nắp khóa' },
      { label: 'Hạn sử dụng & bảo quản', value: '3 năm; bảo quản dưới 40°C, tránh nắng trực tiếp' },
    ],
    appliedProductSlugs: ['tay-o-kinh'],
    technicalDocuments: [
      {
        title: 'Hồ sơ kỹ thuật & An toàn Kem tẩy ố kính VN-TOK',
        type: 'spec',
        url: '/san-pham/tay-o-kinh',
        summary: 'Thành phần đầy đủ, tiêu chuẩn Q/LDKj76-2024, quy trình 4 bước và lưu ý bảo hộ.',
      },
      {
        title: 'Phân biệt màng dầu và cặn canxi trên kính ô tô',
        type: 'spec',
        url: '/kien-thuc/mang-dau-va-can-canxi-tren-kinh-o-to',
        summary: 'Hướng dẫn nhận diện đúng tình trạng kính và giới hạn xử lý của kem tẩy ố.',
      },
    ],
    testingEvidence: {
      verifiedStandards: [
        'Tiêu chuẩn cơ sở Q/LDKj76-2024 công bố trực tiếp trên nhãn và catalogue VN-TOK',
        'Công bố đầy đủ 5 thành phần chính và hạn sử dụng 3 năm in trên nắp sản phẩm',
      ],
      measurementBasis:
        'Thông số thành phần, tiêu chuẩn Q/LDKj76-2024 và phạm vi bề mặt áp dụng được đối chiếu trực tiếp từ nhãn và catalogue chính thức của VN-TOK.',
      honestyNote:
        'VN-TOK là kem làm sạch màng dầu và cặn bám bề mặt, KHÔNG tạo lớp phủ nano chống bám nước và KHÔNG phục hồi được kính đã bị xước sâu, rỗ đá hoặc ăn mòn sâu vào lớp thủy tinh.',
    },
    safetyLimitations: [
      'CHỈ dùng cho mặt kính bên ngoài ô tô. Tuyệt đối không dùng cho mặt trong kính (có phim cách nhiệt), sơn xe, nhựa đèn pha hay nội thất.',
      'Bắt buộc đeo găng tay và kính bảo hộ; thực hiện ngoài trời hoặc nơi thông gió tốt, tránh hít hơi sản phẩm (có thể gây dị ứng da).',
      'Rửa sạch toàn bộ bụi cát trên kính trước khi chà để tránh cát gây xước kính; rửa lại thật sạch bằng nước sau khi chà.',
      'Nếu kính đang có lớp phủ nano chống bám nước, hỏi đơn vị thi công phủ trước khi sử dụng VN-TOK.',
      'Không đổ kem tẩy ố vào bình nước rửa kính ô tô. Để xa tầm tay trẻ em.',
    ],
    image: IMAGES.products.tayOKinh.gallery[1],
  },
];

/* ============================================================================
 * CƠ SỞ DỮ LIỆU TƯƠNG THÍCH XE ĐÃ XÁC MINH (VEHICLE COMPATIBILITY FINDER)
 * ============================================================================
 * Chỉ hiển thị các quy cách nằm trong dải kích thước thực tế của VINALSTAR:
 * - Gạt mưa AeroGlide (VN-GMTM) & THREE-GLIDE (VN-GM): 14", 16", 18", 20", 22", 24", 26"
 * - Lọc gió điều hòa VN-LGDH (30+ cỡ) & VN-LGDH-V (3 cỡ: 215×190×29, 218×197×35, 210×205×29 mm)
 * - Chăm sóc kính VN-TOK & Viên sủi rửa kính: Phù hợp mọi xe ô tô theo phạm vi an toàn công bố.
 */

export interface VehicleFitmentRecord {
  id: string;
  make: string;
  model: string;
  yearRange: string;
  version: string;
  wiperDriverInch: number;
  wiperDriverMm: number;
  wiperPassengerInch: number;
  wiperPassengerMm: number;
  wiperConnector: string;
  recommendedWiperSlugs: string[];
  cabinFilterCode: 'VN-LGDH' | 'VN-LGDH-V';
  cabinFilterDimensionMm: string;
  recommendedFilterSlug: string;
  verificationStatus: 'verified' | 'measure_connector';
  verificationNote: string;
}

export const VERIFIED_VEHICLE_FITMENTS: VehicleFitmentRecord[] = [
  {
    id: 'toyota-vios-2019-2025-all',
    make: 'Toyota',
    model: 'Vios',
    yearRange: '2019 – 2025',
    version: '1.5E MT / 1.5E CVT / 1.5G CVT',
    wiperDriverInch: 24,
    wiperDriverMm: 600,
    wiperPassengerInch: 14,
    wiperPassengerMm: 350,
    wiperConnector: 'Móc chữ U (U-Hook 9×3 mm)',
    recommendedWiperSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    cabinFilterCode: 'VN-LGDH-V',
    cabinFilterDimensionMm: '215 × 190 × 29 mm',
    recommendedFilterSlug: 'loc-gio-dieu-hoa-cao-cap',
    verificationStatus: 'verified',
    verificationNote:
      'Khớp trọn dải cỡ 24" (600 mm) & 14" (350 mm) của gạt mưa VINALSTAR và đúng quy cách 215×190×29 mm của lọc gió VN-LGDH-V / VN-LGDH.',
  },
  {
    id: 'toyota-corolla-cross-2020-2025-all',
    make: 'Toyota',
    model: 'Corolla Cross',
    yearRange: '2020 – 2025',
    version: '1.8G / 1.8V / 1.8HEV Hybrid',
    wiperDriverInch: 26,
    wiperDriverMm: 650,
    wiperPassengerInch: 16,
    wiperPassengerMm: 400,
    wiperConnector: 'Móc chữ U (U-Hook)',
    recommendedWiperSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    cabinFilterCode: 'VN-LGDH-V',
    cabinFilterDimensionMm: '215 × 190 × 29 mm',
    recommendedFilterSlug: 'loc-gio-dieu-hoa-cao-cap',
    verificationStatus: 'verified',
    verificationNote:
      'Sử dụng cặp gạt 26" (650 mm) bên lái và 16" (400 mm) bên phụ; hộc lọc gió sau cốp phụ dùng cỡ chuẩn 215×190×29 mm.',
  },
  {
    id: 'toyota-fortuner-2017-2025-all',
    make: 'Toyota',
    model: 'Fortuner',
    yearRange: '2017 – 2025',
    version: '2.4G / 2.8 Legender',
    wiperDriverInch: 22,
    wiperDriverMm: 550,
    wiperPassengerInch: 16,
    wiperPassengerMm: 400,
    wiperConnector: 'Móc chữ U (U-Hook)',
    recommendedWiperSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    cabinFilterCode: 'VN-LGDH',
    cabinFilterDimensionMm: '215 × 190 × 29 mm',
    recommendedFilterSlug: 'loc-gio-dieu-hoa',
    verificationStatus: 'verified',
    verificationNote:
      'Khớp cặp 22" / 16" trên cả dòng thân mềm AeroGlide và 3 khúc THREE-GLIDE; lọc gió VN-LGDH chuẩn theo dòng Toyota.',
  },
  {
    id: 'toyota-innova-2016-2023-all',
    make: 'Toyota',
    model: 'Innova',
    yearRange: '2016 – 2023',
    version: '2.0E / 2.0G / Venturer',
    wiperDriverInch: 26,
    wiperDriverMm: 650,
    wiperPassengerInch: 16,
    wiperPassengerMm: 400,
    wiperConnector: 'Móc chữ U (U-Hook)',
    recommendedWiperSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    cabinFilterCode: 'VN-LGDH',
    cabinFilterDimensionMm: '215 × 190 × 29 mm',
    recommendedFilterSlug: 'loc-gio-dieu-hoa',
    verificationStatus: 'verified',
    verificationNote:
      'Phù hợp cặp gạt mưa 26" (650 mm) & 16" (400 mm) và lọc gió điều hòa 2 lớp VINALSTAR VN-LGDH.',
  },
  {
    id: 'mazda-cx5-2018-2025-all',
    make: 'Mazda',
    model: 'CX-5',
    yearRange: '2018 – 2025',
    version: '2.0 Deluxe / Luxury / Premium / 2.5 Signature',
    wiperDriverInch: 24,
    wiperDriverMm: 600,
    wiperPassengerInch: 18,
    wiperPassengerMm: 450,
    wiperConnector: 'Nút bấm (Push Button / Top Lock — kiểm tra theo năm sản xuất)',
    recommendedWiperSlugs: ['gat-mua-aeroglide'],
    cabinFilterCode: 'VN-LGDH-V',
    cabinFilterDimensionMm: '218 × 197 × 35 mm',
    recommendedFilterSlug: 'loc-gio-dieu-hoa-cao-cap',
    verificationStatus: 'verified',
    verificationNote:
      'Đời Mazda CX-5 từ 2018 dùng cặp 24" / 18" với đế nối kiểu nút bấm AeroGlide; bản lọc gió cao cấp VN-LGDH-V khớp quy cách 218×197×35 mm.',
  },
  {
    id: 'mazda-3-2020-2025-all',
    make: 'Mazda',
    model: 'Mazda 3',
    yearRange: '2020 – 2025',
    version: '1.5 Deluxe / Luxury / Premium (Sedan & Sport)',
    wiperDriverInch: 26,
    wiperDriverMm: 650,
    wiperPassengerInch: 16,
    wiperPassengerMm: 400,
    wiperConnector: 'Nút bấm chuyên biệt (Push Button)',
    recommendedWiperSlugs: ['gat-mua-aeroglide'],
    cabinFilterCode: 'VN-LGDH-V',
    cabinFilterDimensionMm: '218 × 197 × 35 mm',
    recommendedFilterSlug: 'loc-gio-dieu-hoa-cao-cap',
    verificationStatus: 'measure_connector',
    verificationNote:
      'Khuyến nghị chọn AeroGlide (đế nối đa năng kiểu nút bấm) và kiểm tra thực tế ngàm nút bấm trên đời xe Mazda 3 All-New trước khi lắp.',
  },
  {
    id: 'honda-city-2021-2025-all',
    make: 'Honda',
    model: 'City',
    yearRange: '2021 – 2025',
    version: 'G / L / RS (Thế hệ thứ 5)',
    wiperDriverInch: 24,
    wiperDriverMm: 600,
    wiperPassengerInch: 16,
    wiperPassengerMm: 400,
    wiperConnector: 'Móc chữ U (U-Hook)',
    recommendedWiperSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    cabinFilterCode: 'VN-LGDH-V',
    cabinFilterDimensionMm: '210 × 205 × 29 mm',
    recommendedFilterSlug: 'loc-gio-dieu-hoa-cao-cap',
    verificationStatus: 'verified',
    verificationNote:
      'Khớp chuẩn cặp 24" (600 mm) & 16" (400 mm) và quy cách lọc gió 210×205×29 mm của VN-LGDH-V / VN-LGDH.',
  },
  {
    id: 'honda-crv-2018-2024-all',
    make: 'Honda',
    model: 'CR-V',
    yearRange: '2018 – 2024',
    version: '1.5E / 1.5G / 1.5L Sensing',
    wiperDriverInch: 26,
    wiperDriverMm: 650,
    wiperPassengerInch: 16,
    wiperPassengerMm: 400,
    wiperConnector: 'Móc chữ U (U-Hook)',
    recommendedWiperSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    cabinFilterCode: 'VN-LGDH-V',
    cabinFilterDimensionMm: '210 × 205 × 29 mm',
    recommendedFilterSlug: 'loc-gio-dieu-hoa-cao-cap',
    verificationStatus: 'verified',
    verificationNote:
      'Khớp cặp gạt 26" / 16" và kích thước hộc lọc gió 210×205×29 mm sau hộp đồ ghế phụ.',
  },
  {
    id: 'hyundai-accent-2018-2024-all',
    make: 'Hyundai',
    model: 'Accent',
    yearRange: '2018 – 2024',
    version: '1.4 MT / 1.4 AT / 1.4 AT Đặc biệt',
    wiperDriverInch: 24,
    wiperDriverMm: 600,
    wiperPassengerInch: 16,
    wiperPassengerMm: 400,
    wiperConnector: 'Móc chữ U (U-Hook)',
    recommendedWiperSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    cabinFilterCode: 'VN-LGDH',
    cabinFilterDimensionMm: 'Theo mã dòng Hyundai (trong 30+ cỡ VN-LGDH)',
    recommendedFilterSlug: 'loc-gio-dieu-hoa',
    verificationStatus: 'verified',
    verificationNote:
      'Gạt mưa 24" (600 mm) bên lái & 16" (400 mm) bên phụ tương thích cả AeroGlide và THREE-GLIDE; đối chiếu cỡ lọc cũ khi đặt VN-LGDH.',
  },
  {
    id: 'hyundai-tucson-2022-2025-all',
    make: 'Hyundai',
    model: 'Tucson',
    yearRange: '2022 – 2025',
    version: '2.0 Xăng / 2.0 Dầu / 1.6 Turbo',
    wiperDriverInch: 26,
    wiperDriverMm: 650,
    wiperPassengerInch: 16,
    wiperPassengerMm: 400,
    wiperConnector: 'Móc chữ U (U-Hook)',
    recommendedWiperSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    cabinFilterCode: 'VN-LGDH',
    cabinFilterDimensionMm: 'Theo mã dòng Hyundai (trong 30+ cỡ VN-LGDH)',
    recommendedFilterSlug: 'loc-gio-dieu-hoa',
    verificationStatus: 'verified',
    verificationNote:
      'Khớp cặp 26" / 16" phổ thông; vui lòng xác nhận kích thước tấm lọc cũ qua Hotline 0964 277 628 nếu là bản nhập khẩu.',
  },
  {
    id: 'kia-seltos-2020-2025-all',
    make: 'Kia',
    model: 'Seltos',
    yearRange: '2020 – 2025',
    version: '1.4 Turbo / 1.5 Deluxe / Luxury / Premium',
    wiperDriverInch: 24,
    wiperDriverMm: 600,
    wiperPassengerInch: 16,
    wiperPassengerMm: 400,
    wiperConnector: 'Móc chữ U (U-Hook)',
    recommendedWiperSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    cabinFilterCode: 'VN-LGDH',
    cabinFilterDimensionMm: 'Theo mã dòng Kia (trong 30+ cỡ VN-LGDH)',
    recommendedFilterSlug: 'loc-gio-dieu-hoa',
    verificationStatus: 'verified',
    verificationNote:
      'Khớp cặp gạt 24" (600 mm) & 16" (400 mm) cùng hệ lọc gió hai lớp F6 + than hoạt tính VN-LGDH.',
  },
  {
    id: 'mitsubishi-xpander-2019-2025-all',
    make: 'Mitsubishi',
    model: 'Xpander',
    yearRange: '2019 – 2025',
    version: 'MT / AT Eco / AT Premium / Cross',
    wiperDriverInch: 26,
    wiperDriverMm: 650,
    wiperPassengerInch: 16,
    wiperPassengerMm: 400,
    wiperConnector: 'Móc chữ U (U-Hook)',
    recommendedWiperSlugs: ['gat-mua-aeroglide', 'gat-mua-three-glide'],
    cabinFilterCode: 'VN-LGDH',
    cabinFilterDimensionMm: 'Theo mã dòng Mitsubishi (trong 30+ cỡ VN-LGDH)',
    recommendedFilterSlug: 'loc-gio-dieu-hoa',
    verificationStatus: 'verified',
    verificationNote:
      'Dòng MPV Xpander sử dụng cặp gạt 26" / 16" và lọc gió điều hòa chuẩn hộc Mitsubishi thuộc danh mục VN-LGDH.',
  },
  {
    id: 'ford-ranger-2022-2025-nextgen',
    make: 'Ford',
    model: 'Ranger',
    yearRange: '2022 – 2025',
    version: 'XL / XLS / Sport / Wildtrak (Next-Gen)',
    wiperDriverInch: 24,
    wiperDriverMm: 600,
    wiperPassengerInch: 18,
    wiperPassengerMm: 450,
    wiperConnector: 'Nút bấm (Push Button 19 mm)',
    recommendedWiperSlugs: ['gat-mua-aeroglide'],
    cabinFilterCode: 'VN-LGDH',
    cabinFilterDimensionMm: 'Theo mã Ford Next-Gen (kiểm tra đo thực tế)',
    recommendedFilterSlug: 'loc-gio-dieu-hoa',
    verificationStatus: 'measure_connector',
    verificationNote:
      'Ford Ranger Next-Gen dùng gạt mưa thân mềm nút bấm AeroGlide cỡ 24" / 18". Đo lại hộc lọc gió hoặc gọi Hotline 0964 277 628 trước khi chọn mã lọc.',
  },
  {
    id: 'vinfast-vf8-2022-2025-all',
    make: 'VinFast',
    model: 'VF 8',
    yearRange: '2022 – 2025',
    version: 'Eco / Plus',
    wiperDriverInch: 24,
    wiperDriverMm: 600,
    wiperPassengerInch: 18,
    wiperPassengerMm: 450,
    wiperConnector: 'Nút bấm (Push Button)',
    recommendedWiperSlugs: ['gat-mua-aeroglide'],
    cabinFilterCode: 'VN-LGDH',
    cabinFilterDimensionMm: 'Xác nhận kích thước D×R×C qua kỹ thuật viên',
    recommendedFilterSlug: 'loc-gio-dieu-hoa',
    verificationStatus: 'measure_connector',
    verificationNote:
      'Gạt mưa thân mềm AeroGlide cỡ 24" / 18" với đế nối đa năng nút bấm; liên hệ kỹ thuật VINALSTAR để đối chiếu ngàm theo lô sản xuất.',
  },
];

/* ============================================================================
 * DANH BẠ ĐIỂM PHÂN PHỐI & TRỤ SỞ CHÍNH HÃNG (DEALER LOCATOR)
 * ============================================================================
 * Chỉ niêm yết trụ sở pháp nhân & kênh phân phối chính hãng đã xác minh của
 * Công ty TNHH VINAL. Các đại lý/gara đối tác mới được quản trị viên bổ sung
 * trực tiếp qua hệ thống Admin (/admin) sau khi ký hợp đồng phân phối.
 */

export const INITIAL_DEALERS: DealerRecord[] = [
  {
    id: 1,
    slug: 'vinal-auto-tru-so-ha-noi',
    name: 'Trụ sở chính & Trung tâm Hỗ trợ Kỹ thuật VINAL AUTO',
    dealerType: 'Trụ sở chính hãng & Kho phân phối',
    province: 'Hà Nội',
    district: 'Quận Long Biên (Phường Phúc Lợi)',
    address: config.DOANH_NGHIEP.dia_chi,
    phone: config.HOTLINE_DISPLAY,
    businessHours: 'Liên hệ Hotline 0964 277 628 để đặt lịch làm việc & nhận hàng đại lý',
    latitude: 21.0425448,
    longitude: 105.9274345,
    googleMapsUrl: config.GOOGLE_MAPS_URL,
    servicesOffered:
      'Phân phối sỉ đại lý toàn quốc, Tư vấn chọn mã gạt mưa & lọc gió, Tiếp nhận bảo hành chính hãng',
    isAuthorized: true,
  },
  {
    id: 2,
    slug: 'gian-hang-shopee-vinalauto',
    name: 'Gian hàng Chính hãng VINALSTAR trên Shopee',
    dealerType: 'Kênh phân phối trực tuyến chính hãng',
    province: 'Toàn quốc',
    district: 'Giao hàng 63 tỉnh / thành phố',
    address: 'Kênh đặt mua trực tuyến chính thức do Công ty TNHH VINAL vận hành (shopee.vn/vinalauto)',
    phone: config.HOTLINE_DISPLAY,
    businessHours: 'Tiếp nhận đơn hàng trực tuyến 24/7',
    latitude: 21.0425448,
    longitude: 105.9274345,
    googleMapsUrl: 'https://shopee.vn/vinalauto',
    servicesOffered:
      'Bán lẻ chính hãng trọn bộ 6 dòng sản phẩm VINALSTAR, Hỗ trợ đổi trả theo chính sách sàn & hãng',
    isAuthorized: true,
  },
  {
    id: 3,
    slug: 'kenh-tiktok-vinal-auto-store',
    name: 'Vinal Auto Store — Kênh TikTok Chính thức',
    dealerType: 'Kênh phân phối trực tuyến chính hãng',
    province: 'Toàn quốc',
    district: 'Giao hàng 63 tỉnh / thành phố',
    address: 'Video hướng dẫn thao tác thực tế & gian hàng trực tuyến (@vinal2025)',
    phone: config.HOTLINE_DISPLAY,
    businessHours: 'Tiếp nhận đơn hàng & hỏi đáp video trực tuyến',
    latitude: 21.0425448,
    longitude: 105.9274345,
    googleMapsUrl: 'https://www.tiktok.com/@vinal2025',
    servicesOffered:
      'Video hướng dẫn lắp đặt gạt mưa & lọc gió, Đặt mua sản phẩm chính hãng VINALSTAR',
    isAuthorized: true,
  },
];

/* ============================================================================
 * TRANG CHIẾN DỊCH MARKETING (CAMPAIGN LANDING PAGES)
 * ============================================================================ */

export interface CampaignLandingPage {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroSummary: string;
  heroImage: ImageEntry;
  checklistTitle: string;
  checklistItems: { step: string; title: string; detail: string }[];
  featuredProductSlugs: string[];
  featuredArticleSlugs: string[];
  ctaLabel: string;
  ctaHref: string;
  active: boolean;
}

export const INITIAL_CAMPAIGNS: CampaignLandingPage[] = [
  {
    slug: 'an-toan-tam-nhin-mua-mua',
    eyebrow: 'CHIẾN DỊCH AN TOÀN GIAO THÔNG',
    title: 'Kiểm tra Tầm nhìn Mùa mưa: Kính trong, Gạt êm trước mỗi hành trình',
    subtitle:
      'Ba hạng mục kiểm tra nhanh cho kính lái trước mùa mưa lớn: xử lý màng dầu gây chói đèn, thay lưỡi gạt đã chai cứng và bổ sung dung dịch rửa kính chuẩn tỷ lệ.',
    heroSummary:
      'Trong điều kiện mưa đêm và đường đô thị nhiều dầu thải, kính lái bám màng dầu kết hợp lưỡi cao su lão hóa làm giảm mạnh khả năng quan sát. Quy trình chăm sóc kính 3 bước từ VINALSTAR giúp chủ xe tự kiểm tra và khôi phục độ trong quang học an toàn.',
    heroImage: IMAGES.categories['gat-mua'],
    checklistTitle: 'Quy trình 3 bước chuẩn bị kính lái trước mùa mưa',
    checklistItems: [
      {
        step: '01',
        title: 'Loại bỏ màng dầu & cặn canxi trên mặt kính ngoài',
        detail:
          'Nếu kính bị loang quầng đèn ban đêm sau khi rửa, xử lý bề mặt kính ngoài bằng kem tẩy ố Cerium Dioxide VN-TOK (đeo găng tay & kính bảo hộ).',
      },
      {
        step: '02',
        title: 'Đối chiếu cỡ & thay mới lưỡi gạt phủ Graphite Nano',
        detail:
          'Thay gạt mưa sau 6–12 tháng bằng dòng thân mềm AeroGlide (VN-GMTM) hoặc 3 khúc THREE-GLIDE (VN-GM) đúng kích thước 14–26 inch theo xe.',
      },
      {
        step: '03',
        title: 'Duy trì nước rửa kính sạch hằng ngày',
        detail:
          'Pha 1 viên sủi rửa kính VINALSTAR (4g) với 4 lít nước sạch để làm trơn bề mặt kính và ngăn cát bụi mài mòn lưỡi cao su.',
      },
    ],
    featuredProductSlugs: ['gat-mua-aeroglide', 'tay-o-kinh', 'vien-sui-rua-kinh'],
    featuredArticleSlugs: [
      'gat-mua-keu-rit-de-lai-vet',
      'mang-dau-va-can-canxi-tren-kinh-o-to',
      'cach-chon-kich-thuoc-gat-mua',
    ],
    ctaLabel: 'Tra cứu cỡ gạt mưa theo xe của bạn',
    ctaHref: '/tra-cuu-xe',
    active: true,
  },
  {
    slug: 'khong-khi-khoang-lai-10000km',
    eyebrow: 'BẢO DƯỠNG ĐỊNH KỲ KHOANG CABIN',
    title: 'Mốc 10.000 km: Kiểm tra & Thay mới Lọc gió Điều hòa 2 lớp',
    subtitle:
      'Duy trì luồng gió điều hòa thông thoáng, giữ lại bụi mịn – phấn hoa và hạn chế mùi ẩm mốc trong khoang xe gia đình chỉ với 4 bước thao tác tại nhà.',
    heroSummary:
      'Nhiều chủ xe chỉ nhớ thay dầu động cơ mà quên tấm lọc gió điều hòa sau hộp đồ ghế phụ. Sau 6 tháng hoặc 8.000 – 10.000 km vận hành trong đô thị, lớp giấy lọc bám đầy bụi bẩn làm yếu gió và phát sinh mùi khó chịu.',
    heroImage: IMAGES.categories['loc-gio-dieu-hoa'],
    checklistTitle: 'Kiểm tra nhanh tình trạng lọc gió khoang lái',
    checklistItems: [
      {
        step: '01',
        title: 'Nhận diện 4 dấu hiệu lọc đã bão hòa',
        detail:
          'Gió điều hòa yếu dù bật quạt lớn, có mùi ẩm mốc khi mới khởi động, taplo nhanh bám bụi hoặc tấm lọc ngả đen có lá khô.',
      },
      {
        step: '02',
        title: 'Chọn đúng quy cách D×R×C theo dòng xe',
        detail:
          'Tra cứu mã lọc gió hai lớp F6 + than hoạt tính Iodine 800 mg/g (VN-LGDH hơn 30 cỡ hoặc VN-LGDH-V bản cao cấp mặt trắng).',
      },
      {
        step: '03',
        title: 'Thay mới đúng chiều mũi tên gió trong 4 bước',
        detail:
          'Không rửa nước hay thổi khí nén tái sử dụng lọc cũ; lau sạch hộc chứa và lắp tấm lọc mới đúng chiều gió thiết kế.',
      },
    ],
    featuredProductSlugs: ['loc-gio-dieu-hoa', 'loc-gio-dieu-hoa-cao-cap'],
    featuredArticleSlugs: [
      'bao-lau-thay-loc-gio-dieu-hoa',
      'cach-thay-loc-gio-dieu-hoa-tai-nha',
    ],
    ctaLabel: 'Tra cứu mã lọc gió theo xe',
    ctaHref: '/tra-cuu-xe',
    active: true,
  },
];

/* ============================================================================
 * TÀI NGUYÊN TRUNG TÂM TRUYỀN THÔNG THƯƠNG HIỆU (BRAND MEDIA CENTER)
 * ============================================================================ */

export interface BrandMediaAsset {
  id: string;
  title: string;
  category: 'Logo & Nhận diện' | 'Tài liệu kỹ thuật' | 'Ảnh studio sản phẩm';
  format: string;
  dimensions: string;
  url: string;
  downloadable: boolean;
  description: string;
}

export const INITIAL_MEDIA_ASSETS: BrandMediaAsset[] = [
  {
    id: 'media-logo-primary',
    title: 'Logo chính thức VINALSTAR (Nền sáng)',
    category: 'Logo & Nhận diện',
    format: 'WEBP',
    dimensions: '360 × 159 px',
    url: '/images/brand/logo-vinalstar.webp',
    downloadable: true,
    description: 'Biểu trưng chính thức thương hiệu phụ kiện ô tô VINALSTAR dùng cho báo chí và đại lý.',
  },
  {
    id: 'media-pdf-cabin-filter',
    title: 'Tài liệu Hướng dẫn tự thay lọc gió điều hòa VINALSTAR',
    category: 'Tài liệu kỹ thuật',
    format: 'PDF',
    dimensions: 'A4 — Tài liệu chính hãng',
    url: '/tai-lieu/huong-dan-thay-loc-gio-vinalstar.pdf',
    downloadable: true,
    description: 'Hướng dẫn 4 bước thay lọc gió điều hòa hai lớp F6 + than hoạt tính và lưu ý bảo quản.',
  },
  {
    id: 'media-aeroglide-cutout',
    title: 'Ảnh studio tách nền Gạt mưa AeroGlide (VN-GMTM)',
    category: 'Ảnh studio sản phẩm',
    format: 'WEBP',
    dimensions: '1400 × 1923 px',
    url: '/images/gat-mua/aeroglide-luoi-cao-su.webp',
    downloadable: true,
    description: 'Ảnh sản phẩm chất lượng cao góc nhìn mép lưỡi cao su phủ Graphite Nano.',
  },
  {
    id: 'media-cabin-filter-cutout',
    title: 'Ảnh studio Lọc gió điều hòa hai lớp VINALSTAR (VN-LGDH)',
    category: 'Ảnh studio sản phẩm',
    format: 'WEBP',
    dimensions: '829 × 891 px',
    url: '/images/loc-gio/loc-gio-hai-mat.webp',
    downloadable: true,
    description: 'Hiển thị song song mặt giấy lọc xanh cấp F6 và mặt than hoạt tính tổ ong Iodine 800.',
  },
  {
    id: 'media-vntok-cutout',
    title: 'Ảnh studio Kem tẩy ố kính ô tô VN-TOK 100g',
    category: 'Ảnh studio sản phẩm',
    format: 'WEBP',
    dimensions: '648 × 961 px',
    url: '/images/tay-o-kinh/vntok-tach-nen.webp',
    downloadable: true,
    description: 'Thiết kế chai 100g liền tay cầm công thái học, đế chà mút và nắp đậy khóa xoay.',
  },
  {
    id: 'media-viensui-cutout',
    title: 'Ảnh studio Viên sủi nước rửa kính ô tô VINALSTAR',
    category: 'Ảnh studio sản phẩm',
    format: 'WEBP',
    dimensions: '581 × 707 px',
    url: '/images/vien-sui/vien-sui-tach-nen.webp',
    downloadable: true,
    description: 'Hộp và lọ 15 viên nén sủi 4g (tỷ lệ 1 viên pha 4 lít nước sạch).',
  },
];
