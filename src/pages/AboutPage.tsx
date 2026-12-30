import { MapPin, Package, Ruler, Wind } from 'lucide-react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import { IMAGES } from '../data/images';
import { hasRealImage, isPlaceholderValue } from '../utils/catalogueLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from '../components/Anh';
import { ContactBand } from '../components/ContactBand';
import { DigitalStorySection } from '../components/DigitalStorySection';
import { LienKet } from '../components/LienKet';
import { MaskImageReveal } from '../components/MotionPrimitives';
import {
  DownloadLink,
  InfoRow,
  JumpLinks,
  PageIntro,
  ProductStrip,
  SpecRows,
} from '../components/ToiGian';

interface AboutPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

const BRAND_VALUES = [
  {
    title: 'Chính xác quy cách kỹ thuật',
    body: 'Đủ 7 cỡ gạt mưa (350–650 mm) và hơn 30 quy cách lọc gió điều hòa D×R×C theo từng dòng xe, đời xe để lắp vừa khít như nguyên bản.',
  },
  {
    title: 'Minh bạch vật liệu và giới hạn',
    body: 'Công bố đúng thành phần cốt lõi (Graphite Nano, thép 14 mm, SK5, lọc F6, than hoạt tính Iodine 800, Cerium Dioxide), đồng thời nêu rõ bề mặt không nên áp dụng.',
  },
  {
    title: 'Hợp với khí hậu Việt Nam',
    body: 'Thiết kế hướng tới điều kiện mưa rào lớn, nắng nóng kéo dài, độ ẩm cao và mật độ bụi mịn đô thị tại Việt Nam.',
  },
  {
    title: 'Đồng hành cùng chủ xe và gara',
    body: 'Cung cấp tài liệu hướng dẫn tự thao tác, chính sách hậu mãi rõ ràng và chương trình hỗ trợ đối tác đại lý toàn quốc.',
  },
];

/** Số liệu lấy từ danh mục sản phẩm và địa chỉ công ty đang có trên web. */
const FACTS = [
  { icon: Package, value: '6 sản phẩm', label: 'trong 4 dòng hàng' },
  { icon: Ruler, value: '7 cỡ gạt mưa', label: 'từ 14 đến 26 inch' },
  { icon: Wind, value: 'Hơn 30 cỡ', label: 'lọc gió điều hòa' },
  { icon: MapPin, value: 'Hà Nội', label: 'trụ sở và kho phân phối' },
];

export function AboutPage({ breadcrumbs, onNavigate }: AboutPageProps) {
  const { mediaAssets } = useBrandHub();
  const dn = config.DOANH_NGHIEP;
  const real = (v: string) => !isPlaceholderValue(v);

  const profile = [
    { nhan: 'Tên pháp nhân', gia_tri: dn.ten_cong_ty },
    { nhan: 'Tên thương mại', gia_tri: dn.ten_thuong_mai },
    { nhan: 'Thương hiệu sản phẩm', gia_tri: dn.ten_thuong_hieu },
    { nhan: 'Năm thành lập', gia_tri: dn.nam_thanh_lap },
    { nhan: 'Mã số thuế', gia_tri: dn.ma_so_thue },
    { nhan: 'Địa chỉ trụ sở', gia_tri: dn.dia_chi },
    { nhan: 'Hotline tư vấn', gia_tri: config.HOTLINE_DISPLAY },
    { nhan: 'Email', gia_tri: dn.email },
    { nhan: 'Chứng nhận', gia_tri: dn.chung_nhan_chi_tiet },
    { nhan: 'Hệ thống phân phối', gia_tri: dn.he_thong_phan_phoi_mo_ta },
  ].filter((r) => real(r.gia_tri));

  const commitments = dn.cam_ket_chat_luong.filter((i) => real(i.noi_dung));

  const capacityImages = [IMAGES.company.kho, IMAGES.company.sanXuat, IMAGES.company.kiemDinh];
  const capacity = dn.nang_luc
    .map((c, i) => ({ ...c, anh: capacityImages[i] }))
    .filter((c) => real(c.noi_dung) || (c.anh && hasRealImage(c.anh)));

  const direction = [
    {
      title: 'Sứ mệnh',
      body: real(dn.su_menh)
        ? dn.su_menh
        : 'Cung cấp phụ kiện chăm sóc tầm nhìn và không khí khoang lái đúng quy cách, minh bạch vật liệu, giúp chủ xe và xưởng dịch vụ tại Việt Nam bảo dưỡng xe an toàn, chủ động và tiết kiệm.',
    },
    {
      title: 'Tầm nhìn',
      body: real(dn.tam_nhin)
        ? dn.tam_nhin
        : 'Trở thành thương hiệu phụ kiện tiêu hao và chăm sóc ô tô chuẩn kỹ thuật đáng tin cậy hàng đầu tại Việt Nam, kết nối chặt chẽ giữa dữ liệu tương thích xe, nền tảng vật liệu thực chứng và mạng lưới đại lý chuyên nghiệp.',
    },
    {
      title: 'Triết lý kỹ thuật',
      body: 'Mọi sản phẩm đều phải bắt đầu từ độ khớp cơ khí chính xác, thông số vật liệu công khai và hướng dẫn an toàn trung thực: không phóng đại công dụng, không bịa đặt chứng nhận.',
    },
  ];

  const sections = [
    { id: 'ho-so', label: 'Thông tin và số liệu' },
    { id: 'su-menh-tam-nhin', label: 'Sứ mệnh và tầm nhìn' },
    { id: 'gia-tri-cot-loi', label: 'Giá trị cốt lõi' },
    { id: 'dong-san-pham', label: 'Sản phẩm' },
    { id: 'media-center', label: 'Logo và ảnh' },
  ];

  return (
    <div className="bg-[var(--trang)]">
      <PageIntro
        kicker="Kính trong. Xe thoáng."
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Bắt đầu từ những chi tiết thầm lặng giữ bình yên cho mỗi chuyến đi"
        description="Trên một chiếc ô tô, có những bộ phận nhỏ đến mức người cầm lái gần như quên mất trong những ngày nắng đẹp, nhưng lại là điểm tựa an toàn đầu tiên khi cơn mưa rào đổ xuống hay khi xe đi qua những tuyến phố bụi mù."
      />

      <div className="thanh-dinh">
        <div className="khung">
          <JumpLinks label="Các phần trong trang giới thiệu" items={sections} />
        </div>
      </div>

      <MaskImageReveal>
        <Anh
          image={
            hasRealImage(IMAGES.company.toanCanh)
              ? IMAGES.company.toanCanh
              : IMAGES.categories['gat-mua']
          }
          eager
          sizes="100vw"
          className="aspect-[4/3] w-full object-cover sm:aspect-[21/9]"
        />
      </MaskImageReveal>

      <div>
        <InfoRow mang="suong" id="ho-so" title="Đơn vị đứng sau thương hiệu">
          <p className="mb-8 max-w-[68ch] text-[17px] leading-[1.7]">
            {real(dn.cau_chuyen_cong_ty)
              ? dn.cau_chuyen_cong_ty
              : `${dn.gioi_thieu_ngan} Đặt trụ sở tại Hà Nội, ${dn.ten_cong_ty} trực tiếp kiểm soát danh mục quy cách, tài liệu kỹ thuật và cung cấp sản phẩm chính hãng VINALSTAR tới người dùng và hệ thống đối tác trên toàn quốc.`}
          </p>
          <ul className="mb-10 grid grid-cols-2 gap-4 md:gap-8 lg:grid-cols-4">
            {FACTS.map((fact) => (
              <li key={fact.label} className="mang mang-thep p-5 md:p-7">
                <fact.icon
                  className="h-9 w-9 md:h-11 md:w-11"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <p className="mt-6 text-[20px] font-bold leading-[1.35] md:mt-9 md:text-[22px]">
                  {fact.value}
                </p>
                <p className="mt-1 text-[16px] leading-[1.5]">{fact.label}</p>
              </li>
            ))}
          </ul>
          <SpecRows rows={profile.map((r) => ({ label: r.nhan, value: r.gia_tri }))} />
          {real(dn.cau_cam_ket) && (
            <p className="mt-6 text-[18px] font-semibold leading-[1.6]">{dn.cau_cam_ket}</p>
          )}
        </InfoRow>

        <InfoRow mang="do" id="su-menh-tam-nhin" title="Sứ mệnh và tầm nhìn">
          <TextBlocks items={direction} oneColumn />
        </InfoRow>

        <InfoRow mang="suong" id="gia-tri-cot-loi" title="Bốn giá trị cốt lõi">
          <TextBlocks items={BRAND_VALUES} />
        </InfoRow>

        {commitments.length > 0 && (
          <InfoRow mang="thep" title="Cam kết chất lượng">
            <TextBlocks items={commitments.map((c) => ({ title: c.tieu_de, body: c.noi_dung }))} />
          </InfoRow>
        )}
      </div>

      {dn.video_gioi_thieu_url && (
        <section className="mang mang-than nhip">
          <div className="khung">
            <video
              src={dn.video_gioi_thieu_url}
              controls
              playsInline
              className="aspect-video w-full bg-[var(--nen-toi)] object-cover"
            />
          </div>
        </section>
      )}

      {capacity.length > 0 && (
        <section aria-labelledby="nang-luc" className="mang mang-chi nhip">
          <div className="khung">
            <h2 id="nang-luc">Kho hàng và năng lực</h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {capacity.map((c) => (
                <div key={c.id}>
                  {c.anh && hasRealImage(c.anh) && (
                    <Anh image={c.anh} className="mb-5 aspect-[4/3] w-full object-cover" />
                  )}
                  <h3>{c.tieu_de}</h3>
                  {real(c.noi_dung) && (
                    <p className="mt-2 text-[17px] leading-[1.7] text-[var(--xam-chu)]">
                      {c.noi_dung}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="dong-san-pham" className="mang mang-thep nhip">
        <div className="khung">
          <h2 id="dong-san-pham" className="mb-9">
            Sản phẩm {dn.ten_thuong_hieu}
          </h2>
          <ProductStrip onNavigate={onNavigate} />
        </div>
      </section>

      <DigitalStorySection />

      <div>
        <InfoRow mang="suong" id="media-center" title="Logo và ảnh cho đối tác">
          <p className="mb-6 max-w-[62ch] text-[17px] leading-[1.7] text-[var(--xam-chu)]">
            Logo, ảnh sản phẩm tách nền và tài liệu kỹ thuật cho báo chí, gara và đại lý.
          </p>
          <ul className="divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
            {mediaAssets.map((asset) => (
              <li
                key={asset.id}
                className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-5 py-4 sm:grid-cols-[88px_minmax(0,1fr)_auto]"
              >
                <span className="nen-studio flex aspect-square items-center justify-center overflow-hidden p-2">
                  {asset.format === 'PDF' ? (
                    <span className="text-[15px] font-semibold text-[var(--xam-chu)]">PDF</span>
                  ) : (
                    <img
                      src={asset.url}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-contain p-1"
                    />
                  )}
                </span>
                <span>
                  <span className="block text-[17px] font-semibold leading-[1.45]">
                    {asset.title}
                  </span>
                  <span className="mt-0.5 block text-[15px] text-[var(--xam-chu)]">
                    {asset.format}, {asset.dimensions}
                  </span>
                </span>
                <span className="col-start-2 sm:col-start-3">
                  <DownloadLink
                    href={asset.url}
                    onClick={() =>
                      trackEvent('download_document', {
                        tai_lieu: asset.id,
                        dinh_dang: asset.format,
                      })
                    }
                  >
                    Tải về
                  </DownloadLink>
                </span>
              </li>
            ))}
          </ul>
          <LienKet href="/dai-ly" onNavigate={onNavigate} className="mt-5">
            Đăng ký làm đại lý
          </LienKet>
        </InfoRow>
      </div>

      <ContactBand
        title={`Trao đổi trực tiếp cùng ${dn.ten_thuong_mai}`}
        description="Gọi hotline để được tư vấn chọn sản phẩm theo dòng xe hoặc đăng ký hợp tác đại lý."
        position="trang_gioi_thieu"
        onNavigate={onNavigate}
      />
    </div>
  );
}

function TextBlocks({
  items,
  oneColumn = false,
}: {
  items: { title: string; body: string }[];
  oneColumn?: boolean;
}) {
  return (
    <div
      className={`grid max-w-[76ch] grid-cols-1 gap-x-10 gap-y-8 ${oneColumn ? '' : 'md:grid-cols-2'}`}
    >
      {items.map((item) => (
        <div key={item.title}>
          <h3 className="text-[19px]">{item.title}</h3>
          <p className="mt-1.5 text-[17px] leading-[1.7] text-[var(--xam-chu)]">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
