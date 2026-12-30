import { config } from '../config';
import { IMAGES, type ImageEntry } from './images';

/**
 * BÀI HƯỚNG DẪN (/kien-thuc). Thêm bài mới: chép một khối bên dưới, đổi slug và nội dung.
 * Web tự thêm bài vào trang Kiến thức, trang sản phẩm liên quan và sitemap.
 */
export type ArticleBlock =
  | { loai: 'h2'; chu: string }
  | { loai: 'p'; chu: string }
  | { loai: 'ds'; muc: string[] }
  | { loai: 'buoc'; muc: string[] }
  | { loai: 'luuy'; chu: string };

export interface Article {
  slug: string;
  tieu_de: string;
  tom_tat: string;
  ngay: string;
  san_pham: string;
  chuyen_muc?: string;
  loai_bai?: 'knowledge' | 'news';
  anh: ImageEntry;
  noi_dung: ArticleBlock[];
  nguon?: { ten: string; url: string }[];
}

const { canCanh, buoc } = IMAGES;
const HOTLINE = config.HOTLINE_DISPLAY;

export type KnowledgeCategoryKey =
  | 'all'
  | 'bao-duong-dinh-ky'
  | 'huong-dan-gat-mua'
  | 'huong-dan-loc-gio'
  | 'cham-soc-kinh-lai'
  | 'huong-dan-tu-thao-tac'
  | 'bai-viet-ky-thuat'
  | 'tin-tuc-cau-chuyen';

export const KNOWLEDGE_CATEGORIES: { key: KnowledgeCategoryKey; label: string; englishLabel: string }[] = [
  { key: 'all', label: 'Tất cả chủ đề', englishLabel: 'All Topics' },
  { key: 'bao-duong-dinh-ky', label: 'Bảo dưỡng định kỳ', englishLabel: 'Automotive Maintenance' },
  { key: 'huong-dan-gat-mua', label: 'Hướng dẫn Gạt mưa', englishLabel: 'Wiper Guides' },
  { key: 'huong-dan-loc-gio', label: 'Hướng dẫn Lọc gió điều hòa', englishLabel: 'Cabin Filter Guides' },
  { key: 'cham-soc-kinh-lai', label: 'Chăm sóc kính lái', englishLabel: 'Windshield Care' },
  { key: 'huong-dan-tu-thao-tac', label: 'Hướng dẫn tự thao tác', englishLabel: 'Product Tutorials' },
  { key: 'bai-viet-ky-thuat', label: 'Bài viết kỹ thuật', englishLabel: 'Technical Articles' },
  { key: 'tin-tuc-cau-chuyen', label: 'Tin tức & Câu chuyện', englishLabel: 'News & Stories' },
];

export const ARTICLES: Article[] = [
  {
    slug: 'bao-lau-thay-loc-gio-dieu-hoa',
    tieu_de: 'Bao lâu nên thay lọc gió điều hòa ô tô?',
    tom_tat: 'Mốc kiểm tra theo thời gian, số km và những dấu hiệu cho biết lọc đã bẩn.',
    ngay: '2026-12-29',
    san_pham: 'loc-gio-dieu-hoa',
    chuyen_muc: 'huong-dan-loc-gio',
    loai_bai: 'knowledge',
    anh: canCanh.locGiay,
    noi_dung: [
      { loai: 'p', chu: 'Kiểm tra lọc gió điều hòa sau 6 tháng hoặc 8.000 – 10.000 km, tùy mốc nào đến trước. Lọc đã bẩn hoặc có mùi thì thay luôn, không cần chờ đủ mốc.' },
      { loai: 'h2', chu: 'Khi nào nên xem sớm hơn' },
      { loai: 'p', chu: 'Lọc bẩn nhanh hay chậm phụ thuộc vào không khí xe đi qua. Nên mở ra xem sớm hơn nếu xe thường:' },
      { loai: 'ds', muc: ['Chạy trong đô thị đông xe, nhiều khói.', 'Đi qua công trường, đường đất, khu vực nhiều bụi cát.', 'Đỗ dưới tán cây, lá và phấn hoa rơi vào khe lấy gió.', 'Chạy vùng biển hoặc nơi ẩm, dễ sinh mùi mốc.'] },
      { loai: 'h2', chu: 'Bốn dấu hiệu lọc cần thay' },
      { loai: 'ds', muc: ['Gió ra yếu dù đã bật quạt mức cao.', 'Có mùi mốc hoặc mùi chua khi mới bật điều hòa.', 'Tấm lọc ngả đen, có lá khô hoặc bụi bám thành mảng.', 'Mặt taplo nhanh bám bụi dù đóng kín cửa.'] },
      { loai: 'p', chu: 'Gió yếu và có mùi cũng có thể do quạt gió hoặc dàn lạnh. Nếu thay lọc mới mà vẫn còn, nên đưa xe đi kiểm tra hệ thống điều hòa.' },
      { loai: 'h2', chu: 'Có rửa lọc để dùng lại không?' },
      { loai: 'p', chu: 'Không nên. Nước, hơi nóng và khí nén mạnh có thể làm hỏng giấy lọc và lớp than hoạt tính. Lọc bẩn thì thay tấm mới, đúng kích thước của xe.' },
    ],
  },
  {
    slug: 'cach-thay-loc-gio-dieu-hoa-tai-nha',
    tieu_de: 'Cách tự thay lọc gió điều hòa ô tô tại nhà',
    tom_tat: 'Phần lớn xe đặt lọc sau hộp đồ ghế phụ, tự thay được theo 4 bước.',
    ngay: '2026-12-29',
    san_pham: 'loc-gio-dieu-hoa',
    chuyen_muc: 'huong-dan-tu-thao-tac',
    loai_bai: 'knowledge',
    anh: buoc.loc[3],
    noi_dung: [
      { loai: 'p', chu: 'Trên nhiều xe, lọc gió điều hòa nằm sau hộp đồ ghế phụ. Một số xe đặt lọc dưới kính chắn gió, trong khoang động cơ. Sách hướng dẫn của xe có ghi vị trí chính xác.' },
      { loai: 'h2', chu: 'Các bước thay' },
      { loai: 'buoc', muc: ['Tắt máy, dọn hộp đồ. Nếu hộp có thanh giảm chấn thì tháo ra, bóp nhẹ hai thành rồi hạ hộp xuống.', 'Mở nắp ngăn chứa, rút tấm lọc cũ. Nhớ chiều mũi tên trên tấm lọc.', 'Lau sạch bụi và lá khô trong khoang chứa.', 'Đặt tấm lọc mới đúng chiều, nằm phẳng rồi đóng nắp, lắp lại hộp đồ.'] },
      { loai: 'p', chu: 'Lắp xong, bật điều hòa ở mức gió cao để kiểm tra. Có tiếng rít hoặc tiếng lạch cạch thì mở ra xem tấm lọc đã nằm khít chưa.' },
      { loai: 'luuy', chu: 'Không bật điều hòa khi chưa lắp lọc gió, bụi và lá khô có thể lọt vào quạt và dàn lạnh.' },
      { loai: 'h2', chu: 'Chọn đúng cỡ' },
      { loai: 'p', chu: `Mỗi dòng xe, đời xe dùng một cỡ lọc khác nhau. Đo dài, rộng, dày của tấm lọc cũ tính bằng mm, hoặc gọi ${HOTLINE} và đọc tên xe, đời xe để được tư vấn.` },
    ],
  },
  {
    slug: 'gat-mua-keu-rit-de-lai-vet',
    tieu_de: 'Gạt mưa kêu rít, để lại vệt nước: nguyên nhân và cách xử lý',
    tom_tat: 'Thử vệ sinh kính và lưỡi gạt trước, chưa hết mới tính đến thay.',
    ngay: '2026-12-29',
    san_pham: 'gat-mua',
    chuyen_muc: 'huong-dan-gat-mua',
    loai_bai: 'knowledge',
    anh: canCanh.aeroDau,
    noi_dung: [
      { loai: 'p', chu: 'Gạt mưa kêu rít thường do kính bám bẩn, lưỡi cao su đã chai hoặc thanh gạt không áp đều lên kính. Làm theo thứ tự dưới đây để khỏi thay nhầm.' },
      { loai: 'h2', chu: 'Bước 1: làm sạch kính và lưỡi gạt' },
      { loai: 'p', chu: 'Rửa sạch kính lái, lau lưỡi cao su bằng khăn ẩm đến khi khăn hết vết đen. Kính bám màng dầu vẫn loang sau khi rửa bằng nước, lúc đó cần kem làm sạch kính chuyên dụng.' },
      { loai: 'h2', chu: 'Bước 2: xem lưỡi cao su' },
      { loai: 'ds', muc: ['Mép cao su nứt, sứt hoặc cứng: nên thay.', 'Lưỡi cong về một phía, không tự lật khi đổi chiều gạt: nên thay.', 'Phần nhựa hoặc kim loại lộ ra: ngừng dùng ngay để không làm xước kính.'] },
      { loai: 'h2', chu: 'Bước 3: xem thanh gạt và cần gạt' },
      { loai: 'p', chu: 'Nếu gạt sạch hai đầu nhưng sót ở giữa, hoặc ngược lại, thanh gạt không còn ôm theo độ cong kính. Đã thay lưỡi mới mà vẫn rung thì nên nhờ thợ kiểm tra lực ép của cần gạt.' },
      { loai: 'h2', chu: 'Bao lâu nên thay gạt mưa?' },
      { loai: 'p', chu: 'Với khí hậu nắng nóng ở Việt Nam, mốc thường được khuyên là 6 đến 12 tháng. Xe đỗ ngoài nắng nhiều thì cao su chai nhanh hơn, nên xem lưỡi gạt trước mùa mưa.' },
      { loai: 'luuy', chu: 'Không bật gạt mưa khi kính khô và nhiều cát bụi. Hãy phun nước rửa kính trước.' },
    ],
    nguon: [
      { ten: 'VOH: Hướng dẫn tự thay gạt nước ô tô', url: 'https://voh.com.vn/giao-duc/huong-dan-tu-thay-gat-nuoc-o-to-256290.html' },
      { ten: 'VTC News: Dấu hiệu phải thay cần gạt nước', url: 'https://vtcnews.vn/dau-hieu-canh-bao-o-to-phai-thay-can-gat-nuoc-ar914026.html' },
    ],
  },
  {
    slug: 'cach-chon-kich-thuoc-gat-mua',
    tieu_de: 'Cách chọn đúng cỡ gạt mưa cho xe',
    tom_tat: 'Đo hai bên riêng, đổi inch sang mm và xem kiểu đầu nối trước khi mua.',
    ngay: '2026-12-29',
    san_pham: 'gat-mua',
    chuyen_muc: 'huong-dan-gat-mua',
    loai_bai: 'knowledge',
    anh: canCanh.aeroNgam,
    noi_dung: [
      { loai: 'p', chu: 'Chọn gạt mưa cần đúng hai thứ: chiều dài và kiểu đầu nối. Sai một trong hai thì hoặc không lắp được, hoặc gạt không sạch.' },
      { loai: 'h2', chu: 'Đo chiều dài' },
      { loai: 'p', chu: 'Dùng thước dây đo thanh gạt đang lắp từ đầu này đến đầu kia. Đo riêng bên lái và bên phụ, vì nhiều xe dùng hai cỡ khác nhau.' },
      { loai: 'ds', muc: ['14 inch: 350 mm', '16 inch: 400 mm', '18 inch: 450 mm', '20 inch: 500 mm', '22 inch: 550 mm', '24 inch: 600 mm', '26 inch: 650 mm'] },
      { loai: 'p', chu: 'Lắp dài hơn cỡ gốc có thể khiến hai thanh chạm nhau hoặc đập vào viền kính. Lắp ngắn hơn thì phần kính được gạt bị hẹp lại.' },
      { loai: 'h2', chu: 'Xem kiểu đầu nối' },
      { loai: 'p', chu: 'Lật thanh gạt lên và nhìn chỗ gắn với cần gạt. Cần gạt có thể là móc chữ U, nút bấm, kẹp hoặc chốt bên. Chụp lại chỗ này để đối chiếu khi mua.' },
      { loai: 'h2', chu: 'Khi tháo lắp' },
      { loai: 'ds', muc: ['Lót khăn dày lên kính trước khi tháo.', 'Giữ cần gạt trong lúc chưa có lưỡi, vì cần bật xuống có thể làm vỡ kính.', 'Gài đến khi chắc tay, kéo nhẹ thử lại rồi mới hạ cần xuống.'] },
      { loai: 'p', chu: `Chưa chắc cỡ nào, gọi ${HOTLINE} và đọc tên xe, đời xe.` },
    ],
  },
  {
    slug: 'mang-dau-va-can-canxi-tren-kinh-o-to',
    tieu_de: 'Kính ô tô bị ố: phân biệt màng dầu và cặn canxi',
    tom_tat: 'Hai loại vết nhìn giống nhau nhưng khác nguyên nhân. Nhận đúng thì xử lý mới đúng.',
    ngay: '2026-12-29',
    san_pham: 'tay-o-kinh',
    chuyen_muc: 'cham-soc-kinh-lai',
    loai_bai: 'knowledge',
    anh: buoc.tok[0],
    noi_dung: [
      { loai: 'p', chu: 'Rửa xe xong mà kính vẫn loang hoặc lấm tấm trắng thì thường là màng dầu hoặc cặn khoáng. Cách nhận biết nhanh: màng dầu loang thành vệt, cặn khoáng thành đốm tròn.' },
      { loai: 'h2', chu: 'Màng dầu' },
      { loai: 'p', chu: 'Hình thành từ dầu mỡ, bụi đường, khói xe, sáp hoặc hóa chất rửa xe tích lại trên kính.' },
      { loai: 'ds', muc: ['Vệt loang, có ánh cầu vồng dưới đèn.', 'Gạt mưa xong vẫn còn vệt mờ.', 'Ban đêm dễ chói khi có đèn xe đối diện.'] },
      { loai: 'h2', chu: 'Cặn canxi' },
      { loai: 'p', chu: 'Nước có nhiều khoáng như canxi, magiê khô đi và để lại vết trắng.' },
      { loai: 'ds', muc: ['Đốm trắng hoặc vòng tròn, nhìn rõ khi kính khô.', 'Rửa bằng nước hầu như không đổi.', 'Để lâu, vết có thể ăn mòn vào kính.'] },
      { loai: 'h2', chu: 'Khi nào kem tẩy ố không giúp được' },
      { loai: 'p', chu: 'Kính đã xước, rỗ, nứt hoặc ố ăn mòn vào trong là kính hỏng, không còn là vết bẩn. Đừng cố chà mạnh, hãy để thợ kính xem.' },
      { loai: 'luuy', chu: 'Hơi nước đọng ở mặt trong kính là chuyện khác. Hãy dùng chức năng sấy kính hoặc thông gió, không dùng kem tẩy ố cho mặt trong.' },
    ],
    nguon: [
      { ten: 'GT Tools: How to Remove Hard Water Spots from Glass', url: 'https://www.gtglass.com/blogs/learn-page/how-to-remove-hard-water-spots-from-glass' },
    ],
  },
  {
    slug: 'cach-tay-o-kinh-o-to-tai-nha',
    tieu_de: 'Cách tẩy ố kính ô tô tại nhà an toàn',
    tom_tat: 'Bốn bước làm với kem VN-TOK và những điều cần tránh để không làm hỏng kính.',
    ngay: '2026-12-29',
    san_pham: 'tay-o-kinh',
    chuyen_muc: 'huong-dan-tu-thao-tac',
    loai_bai: 'knowledge',
    anh: buoc.tok[2],
    noi_dung: [
      { loai: 'luuy', chu: 'Đeo găng tay và kính bảo hộ, làm ngoài trời hoặc nơi thoáng gió. Kem có thể gây dị ứng da. Để xa tầm tay trẻ em.' },
      { loai: 'h2', chu: 'Chuẩn bị' },
      { loai: 'p', chu: 'Kem VN-TOK, nước sạch, bình xịt và khăn lau mềm. Đỗ xe chỗ râm để kính nguội. Kính đang có lớp phủ thì hỏi nơi đã phủ trước khi dùng.' },
      { loai: 'h2', chu: 'Bốn bước làm' },
      { loai: 'buoc', muc: ['Rửa hết bụi cát trên kính rồi lau khô. Bụi cát còn sót có thể làm xước kính khi chà.', 'Lắc đều chai, xoay nút đen mở nắp, bóp cho kem ra từ lỗ giữa đế chà.', 'Chà đều, nhẹ tay trên mặt kính ngoài. Chỗ còn vệt thì làm lại, không ấn mạnh.', 'Xịt nước rửa hết kem, lau khô rồi đậy chặt nắp.'] },
      { loai: 'h2', chu: 'Những điều cần tránh' },
      { loai: 'ds', muc: ['Không dùng cho mặt trong kính, nhựa, sơn xe hoặc nội thất.', 'Không dùng cho kính đang nứt, rỗ hoặc xước.', 'Không để kem dính vào mắt, da. Nếu dính, rửa ngay bằng nước. Kích ứng kéo dài thì đi khám.'] },
      { loai: 'h2', chu: 'Xem kết quả thế nào cho đúng' },
      { loai: 'p', chu: 'Xem khi kính đã khô hẳn, dưới nắng hoặc đèn. Đừng chỉ nhìn nước đọng giọt, vì lớp phủ kính cũng làm nước đọng thành giọt.' },
    ],
  },
  {
    slug: 'cach-pha-vien-sui-rua-kinh-o-to',
    tieu_de: 'Cách pha viên sủi rửa kính ô tô đúng tỷ lệ',
    tom_tat: 'Một viên cho 4 lít nước sạch, và cách làm khi bình của xe nhỏ hơn.',
    ngay: '2026-12-29',
    san_pham: 'vien-sui-rua-kinh',
    chuyen_muc: 'cham-soc-kinh-lai',
    loai_bai: 'knowledge',
    anh: buoc.sui[0],
    noi_dung: [
      { loai: 'p', chu: 'Một viên sủi VINALSTAR 4g pha với 4 lít nước sạch. Lọ 15 viên pha được 60 lít nước rửa kính.' },
      { loai: 'luuy', chu: 'Không được uống. Để viên sủi và nước đã pha xa tầm tay trẻ em.' },
      { loai: 'h2', chu: 'Pha thẳng vào bình của xe' },
      { loai: 'buoc', muc: ['Tắt máy, mở nắp ca-pô và tìm bình có biểu tượng kính lái với tia nước. Đừng nhầm với bình nước làm mát.', 'Thả một viên sủi vào bình.', 'Đổ 4 lít nước sạch, chờ viên tan hết rồi đậy nắp.'] },
      { loai: 'h2', chu: 'Khi bình nhỏ hơn 4 lít hoặc còn nước cũ' },
      { loai: 'p', chu: 'Pha một viên với 4 lít nước trong can sạch rồi rót vào bình xe. Cần 8 lít thì dùng hai viên. Phần dư để trong can có ghi nhãn rõ ràng.' },
      { loai: 'p', chu: 'Viên sủi sinh khí khi tan, nên chờ hết sủi bọt rồi mới vặn kín nắp can.' },
      { loai: 'h2', chu: 'Chọn nước để pha' },
      { loai: 'p', chu: 'Dùng nước sạch, ít cặn khoáng. Nước giếng chưa lọc hoặc nhiều tạp chất dễ đóng cặn trong bình và làm tắc đầu phun.' },
      { loai: 'h2', chu: 'Cất viên còn lại' },
      { loai: 'p', chu: 'Đậy kín nắp lọ ngay sau khi lấy viên. Để nơi khô ráo, thoáng mát, tránh nắng trực tiếp.' },
    ],
  },
  {
    slug: 'vien-sui-hay-kem-tay-o-kinh',
    tieu_de: 'Viên sủi rửa kính hay kem tẩy ố: khi nào dùng loại nào?',
    tom_tat: 'Bụi và vết côn trùng thì rửa. Màng dầu lâu ngày và cặn canxi thì phải chà.',
    ngay: '2026-12-29',
    san_pham: 'vien-sui-rua-kinh',
    chuyen_muc: 'cham-soc-kinh-lai',
    loai_bai: 'knowledge',
    anh: canCanh.suiBot,
    noi_dung: [
      { loai: 'p', chu: 'Hai loại làm hai việc khác nhau. Viên sủi pha thành nước rửa kính dùng hằng ngày. Kem tẩy ố dùng khi vết bẩn đã bám chặt và rửa không ra.' },
      { loai: 'h2', chu: 'Dùng viên sủi khi' },
      { loai: 'ds', muc: ['Kính bám bụi đường, bùn bắn.', 'Có vết côn trùng hoặc dầu mỡ mới bám.', 'Bình nước rửa kính của xe đã cạn.'] },
      { loai: 'h2', chu: 'Dùng kem tẩy ố khi' },
      { loai: 'ds', muc: ['Rửa sạch rồi mà đèn xe ngược chiều vẫn loang thành quầng.', 'Kính có đốm trắng do cặn canxi, lau nước không hết.', 'Gạt mưa để lại lớp mờ dù lưỡi gạt còn tốt.'] },
      { loai: 'p', chu: 'Kem VN-TOK chỉ dùng cho mặt kính bên ngoài. Khi dùng cần đeo găng tay và kính bảo hộ, làm nơi thoáng gió và rửa lại bằng nước.' },
      { loai: 'h2', chu: 'Khi cả hai đều không giúp được' },
      { loai: 'p', chu: 'Kính đã xước, rỗ hoặc nứt thì không sản phẩm làm sạch nào sửa được. Nên đưa xe tới thợ kính xem.' },
      { loai: 'luuy', chu: 'Không đổ kem tẩy ố vào bình nước rửa kính, vì kem có hạt mài và cần rửa sạch sau khi chà.' },
    ],
  },
  {
    slug: 'lich-kiem-tra-vat-tu-tam-nhin-va-khoang-lai-theo-km',
    tieu_de: 'Lịch bảo dưỡng định kỳ các vật tư tầm nhìn & không khí khoang lái',
    tom_tat: 'Checklist thực tế theo mốc 6 tháng và 10.000 km giúp chủ xe chủ động thay lọc gió, gạt mưa và kiểm tra kính lái.',
    ngay: '2026-12-30',
    san_pham: 'loc-gio-dieu-hoa',
    chuyen_muc: 'bao-duong-dinh-ky',
    loai_bai: 'knowledge',
    anh: canCanh.locThan,
    noi_dung: [
      { loai: 'p', chu: 'Bên cạnh dầu máy và lốp xe, hệ thống gạt mưa, dung dịch rửa kính và lọc gió điều hòa ảnh hưởng trực tiếp tới sự an toàn và sức khỏe người ngồi trong xe nhưng thường bị bỏ qua.' },
      { loai: 'h2', chu: 'Kiểm tra mỗi tháng (5 phút tại nhà)' },
      { loai: 'ds', muc: ['Kiểm tra mực nước rửa kính dưới nắp ca-pô; châm nước sạch pha viên sủi đúng tỷ lệ 1 viên : 4 lít.', 'Lau sạch bụi cát bám dọc mép lưỡi gạt mưa bằng khăn ẩm mềm.', 'Quan sát kính lái dưới ánh đèn buổi tối để phát hiện sớm màng dầu loang.'] },
      { loai: 'h2', chu: 'Mốc 6 tháng hoặc 8.000 – 10.000 km' },
      { loai: 'ds', muc: ['Mở hộc lọc gió điều hòa kiểm tra độ bẩn của giấy lọc F6 và mùi từ lớp than hoạt tính; thay mới nếu lọc ngả đen hoặc có mùi.', 'Kiểm tra độ mềm của mép cao su gạt mưa trước khi bước vào mùa mưa lớn.'] },
      { loai: 'h2', chu: 'Mốc 6 đến 12 tháng' },
      { loai: 'p', chu: 'Với xe đỗ ngoài trời nhiều dưới khí hậu nắng nóng, nên thay mới cặp gạt mưa định kỳ 6 – 12 tháng để duy trì lực ép đồng đều của khung thép và độ êm của lớp phủ Graphite Nano.' },
    ],
  },
  {
    slug: 'so-sanh-ky-thuat-gat-mua-than-mem-14mm-va-3-khuc-sk5',
    tieu_de: 'Phân tích kỹ thuật: Thép đàn hồi 14 mm (AeroGlide) vs Khung thép nhớ SK5 (THREE-GLIDE)',
    tom_tat: 'Hiểu đúng sự khác biệt cơ học giữa cấu trúc Flat Beam không khung xương và Hybrid 3 khúc 8 điểm ép để chọn đúng dòng gạt.',
    ngay: '2026-12-30',
    san_pham: 'gat-mua',
    chuyen_muc: 'bai-viet-ky-thuat',
    loai_bai: 'knowledge',
    anh: canCanh.aeroTay,
    noi_dung: [
      { loai: 'p', chu: 'Cả VINALSTAR AeroGlide (VN-GMTM) và THREE-GLIDE (VN-GM) đều sử dụng lưỡi cao su thiên nhiên phủ Graphite Nano và dải 7 cỡ từ 14 đến 26 inch. Điểm khác biệt cốt lõi nằm ở kết cấu khung phân bổ lực ép.' },
      { loai: 'h2', chu: 'Cấu trúc thân mềm Flat Beam (AeroGlide — VN-GMTM)' },
      { loai: 'ds', muc: ['Sử dụng thanh sống thép carbon cao bản rộng 14 mm định hình nhiệt giữ bán kính cong.', 'Cánh gió TPE liền khối chạy dọc thân gạt giúp giảm lực cản gió.', 'Đế nối đa năng kiểu nút bấm phù hợp nhiều chuẩn cần gạt xe đời mới.'] },
      { loai: 'h2', chu: 'Cấu trúc 3 khúc Hybrid (THREE-GLIDE — VN-GM)' },
      { loai: 'ds', muc: ['Sử dụng khung thép nhớ cao carbon SK5 chia lực ép qua 8 điểm tỳ cơ khí.', 'Vỏ che 3 đoạn khí động học bảo vệ khớp nối và giữ thân gạt đầm chắc.', 'Đầu nối lắp nhanh tối ưu cho các dòng xe phổ thông dùng cần móc chữ U.'] },
      { loai: 'h2', chu: 'Nguyên tắc lựa chọn đúng' },
      { loai: 'p', chu: 'Ưu tiên kiểm tra chính xác kiểu đầu nối (nút bấm hay móc chữ U) và chiều dài riêng hai bên lái – phụ. Chưa chắc thì gọi hotline 0964 277 628, đọc tên xe và đời xe để được đối chiếu đúng cỡ.' },
    ],
  },
];

export function getArticleBySlug(slug: string, list: Article[] = ARTICLES): Article | undefined {
  return list.find((a) => a.slug === slug);
}

export function getArticlesByProduct(productSlug: string, list: Article[] = ARTICLES): Article[] {
  return list.filter((a) => a.san_pham === productSlug);
}

