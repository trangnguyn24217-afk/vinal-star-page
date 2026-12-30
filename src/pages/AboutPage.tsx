import { ArrowRight, Building2, Compass, Download, FileText, ShieldCheck, Target } from 'lucide-react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import { IMAGES } from '../data/images';
import { hasRealImage, isPlaceholderValue } from '../utils/catalogueLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from '../components/Anh';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactBand } from '../components/ContactBand';
import { DigitalStorySection } from '../components/DigitalStorySection';
import {
  MaskImageReveal,
  RevealBlock,
  RevealItem,
  RevealStagger,
  SectionHeading,
} from '../components/MotionPrimitives';
import { ProductTile } from '../components/ProductTile';

interface AboutPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

const BRAND_VALUES = [
  {
    code: '01',
    title: 'Chính xác quy cách kỹ thuật',
    body: 'Chuẩn hóa đầy đủ 7 cỡ gạt mưa (350–650 mm) và hơn 30 quy cách lọc gió điều hòa D×R×C theo từng dòng xe, đời xe để lắp đặt vừa khít nguyên bản.',
  },
  {
    code: '02',
    title: 'Minh bạch vật liệu & giới hạn',
    body: 'Công bố đúng thành phần cốt lõi — Graphite Nano, thép 14 mm, SK5, lọc F6, than hoạt tính Iodine 800, Cerium Dioxide — đồng thời nêu rõ giới hạn bề mặt không nên áp dụng.',
  },
  {
    code: '03',
    title: 'Tối ưu cho khí hậu Việt Nam',
    body: 'Thiết kế hướng tới điều kiện mưa rào lớn, nắng nóng kéo dài, độ ẩm cao và mật độ bụi mịn đô thị tại Việt Nam.',
  },
  {
    code: '04',
    title: 'Đồng hành chủ xe & gara',
    body: 'Cung cấp công cụ tra cứu xe, tài liệu hướng dẫn tự thao tác, chính sách hậu mãi rõ ràng và chương trình hỗ trợ đối tác đại lý toàn quốc.',
  },
];

const BRAND_COLOR_TOKENS = [
  { name: 'Graphite Black', hex: '#202124', role: 'Nền kỹ thuật, chữ chính, hệ cấu trúc' },
  { name: 'VINALSTAR Red', hex: '#C8202F', role: 'Điểm nhấn thương hiệu & CTA trọng tâm' },
  { name: 'Metallic Silver', hex: '#A8AAAD', role: 'Nhãn kỹ thuật, đường kẻ cơ khí' },
  { name: 'Pure White', hex: '#FFFFFF', role: 'Không gian đọc sạch, bố cục thoáng' },
];

export function AboutPage({ breadcrumbs, onNavigate }: AboutPageProps) {
  const { products, mediaAssets } = useBrandHub();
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

  return (
    <div className="bg-[var(--trang)]">
      {/* 1. Mở đầu câu chuyện thương hiệu */}
      <section className="pb-14 pt-6 md:pb-20 md:pt-8">
        <div className="khung">
          <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />
          <RevealBlock className="mt-8 max-w-[920px] md:mt-12">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--do)]">
              BRAND STORY & CORPORATE PROFILE
            </p>
            <h1 className="mt-3">
              Bắt đầu từ những chi tiết thầm lặng giữ bình yên cho mỗi chuyến đi.
            </h1>
            <p className="mt-6 max-w-[68ch] text-[18px] leading-[1.75] text-[var(--xam-chu)]">
              Trên một chiếc ô tô, có những bộ phận nhỏ đến mức người cầm lái gần như quên mất sự
              tồn tại của chúng trong những ngày nắng đẹp — nhưng lại trở thành điểm tựa an toàn đầu
              tiên ngay khi cơn mưa rào đổ xuống hay khi xe đi qua những tuyến phố bụi mù.
            </p>

            {/* Quick jump anchors */}
            <nav aria-label="Điều hướng nhanh trang giới thiệu" className="mt-7 flex flex-wrap gap-2">
              {[
                { href: '#su-menh-tam-nhin', label: 'Sứ mệnh & Tầm nhìn' },
                { href: '#gia-tri-cot-loi', label: 'Giá trị thương hiệu' },
                { href: '#ho-so', label: 'Hồ sơ doanh nghiệp' },
                { href: '#media-center', label: 'Brand Media Center' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[38px] items-center border border-[var(--xam-nhat)] bg-[var(--nen-nga)] px-4 text-[13.5px] font-semibold text-[var(--den)] transition-colors hover:border-[var(--den)] hover:bg-[var(--trang)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </RevealBlock>
        </div>

        <div className="khung mt-10 md:mt-14">
          <MaskImageReveal>
            {hasRealImage(IMAGES.company.toanCanh) ? (
              <Anh
                image={IMAGES.company.toanCanh}
                eager
                className="aspect-[21/9] w-full object-cover"
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="aspect-[16/10] overflow-hidden bg-[#1a1d20] md:col-span-8">
                  <Anh
                    image={IMAGES.categories['gat-mua']}
                    eager
                    sizes="(max-width: 768px) 100vw, 780px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[16/10] overflow-hidden bg-[#181a1c] md:col-span-4 md:aspect-auto">
                  <Anh
                    image={IMAGES.canCanh.locThan}
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}
          </MaskImageReveal>
        </div>
      </section>

      {/* 2. Sứ mệnh, Tầm nhìn & Triết lý thương hiệu */}
      <section id="su-menh-tam-nhin" aria-labelledby="tieu-de-su-menh" className="surface-dark nhip bg-[#202124] text-[#F4F4F2]">
        <div className="khung">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#ef5362]">
            MISSION, VISION & PHILOSOPHY
          </p>
          <SectionHeading
            id="tieu-de-su-menh"
            title="Sứ mệnh, tầm nhìn và triết lý phát triển VINALSTAR"
            className="text-white"
          />

          <RevealStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <RevealItem className="border border-white/15 bg-[#26282C] p-7">
              <Target className="h-6 w-6 text-[#ef5362]" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-4 text-[21px] text-white">Sứ mệnh</h3>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-[#D0D3D6]">
                {real(dn.su_menh)
                  ? dn.su_menh
                  : 'Cung cấp hệ sinh thái phụ kiện chăm sóc tầm nhìn và không khí khoang lái đúng quy cách, minh bạch vật liệu, giúp chủ xe và xưởng dịch vụ tại Việt Nam bảo dưỡng xe an toàn, chủ động và tiết kiệm.'}
              </p>
            </RevealItem>

            <RevealItem className="border border-white/15 bg-[#26282C] p-7">
              <Compass className="h-6 w-6 text-[#ef5362]" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-4 text-[21px] text-white">Tầm nhìn</h3>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-[#D0D3D6]">
                {real(dn.tam_nhin)
                  ? dn.tam_nhin
                  : 'Trở thành thương hiệu phụ kiện tiêu hao và chăm sóc ô tô chuẩn kỹ thuật đáng tin cậy hàng đầu tại Việt Nam, kết nối chặt chẽ giữa dữ liệu tương thích xe, nền tảng vật liệu thực chứng và mạng lưới đại lý chuyên nghiệp.'}
              </p>
            </RevealItem>

            <RevealItem className="border border-white/15 bg-[#26282C] p-7">
              <ShieldCheck className="h-6 w-6 text-[#ef5362]" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-4 text-[21px] text-white">Triết lý kỹ thuật</h3>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-[#D0D3D6]">
                Mọi sản phẩm phụ tùng tiêu hao đều phải bắt đầu từ độ khớp cơ khí chính xác, thông số
                vật liệu công khai và hướng dẫn an toàn trung thực — không phóng đại công dụng, không
                bịa đặt chứng nhận.
              </p>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      {/* 3. Bốn giá trị cốt lõi */}
      <section id="gia-tri-cot-loi" aria-labelledby="triet-ly" className="nhip bg-[var(--nen-nga)]">
        <div className="khung">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
            BRAND VALUES
          </p>
          <SectionHeading id="triet-ly" title="Bốn giá trị định hình cách VINALSTAR làm nghề" />
          <RevealStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {BRAND_VALUES.map((item) => (
              <RevealItem
                key={item.code}
                className="border border-[var(--xam-nhat)] border-t-2 border-t-[var(--den)] bg-[var(--trang)] p-6 md:p-7"
              >
                <span className="font-mono text-[12px] font-bold text-[var(--do)]">{item.code}</span>
                <h3 className="mt-2.5 text-[19px] leading-[1.35]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[var(--xam-chu)]">{item.body}</p>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* 4. Hồ sơ pháp nhân & Thông tin doanh nghiệp */}
      <section id="ho-so" aria-labelledby="ho-so-title" className="nhip">
        <div className="khung grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <RevealBlock className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              <span>CORPORATE INFORMATION</span>
            </div>
            <h2 id="ho-so-title" className="mt-2">
              Đơn vị đứng sau thương hiệu
            </h2>
            {real(dn.cau_chuyen_cong_ty) ? (
              <p className="mt-5 text-[16.5px] leading-[1.75] text-[var(--xam-chu)]">
                {dn.cau_chuyen_cong_ty}
              </p>
            ) : (
              <p className="mt-5 text-[16.5px] leading-[1.75] text-[var(--xam-chu)]">
                {dn.gioi_thieu_ngan} Đặt trụ sở tại Hà Nội, {dn.ten_cong_ty} trực tiếp kiểm soát
                danh mục quy cách, tài liệu kỹ thuật và cung cấp sản phẩm chính hãng VINALSTAR tới
                người dùng và hệ thống đối tác trên toàn quốc.
              </p>
            )}
            {real(dn.cau_cam_ket) && (
              <p className="mt-5 text-[18px] font-semibold leading-[1.6]">{dn.cau_cam_ket}</p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/cong-nghe"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/cong-nghe');
                }}
                className="btn-primary px-6 text-[15px]"
              >
                <span>Khám phá 6 công nghệ vật liệu</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/dai-ly"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/dai-ly');
                }}
                className="btn-outline px-6 text-[15px]"
              >
                <span>Hệ thống đại lý & B2B</span>
              </a>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-7">
            <dl className="divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
              {profile.map((row) => (
                <div
                  key={row.nhan}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-6 md:py-5"
                >
                  <dt className="text-[15px] text-[var(--xam-chu)]">{row.nhan}</dt>
                  <dd className="text-[16px] font-semibold leading-[1.6] text-[var(--den)]">
                    {row.gia_tri}
                  </dd>
                </div>
              ))}
            </dl>
          </RevealBlock>
        </div>
      </section>

      {/* Hệ sinh thái số AI & App VINALSTAR */}
      <DigitalStorySection onNavigate={onNavigate} />

      {/* 5. Brand Media Center (Trung tâm Tư liệu Thương hiệu) */}
      <section
        id="media-center"
        aria-labelledby="tieu-de-media-center"
        className="nhip border-y border-[var(--xam-nhat)] bg-[var(--nen-nga)]"
      >
        <div className="khung">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[760px]">
              <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--do)]">
                BRAND MEDIA CENTER
              </p>
              <SectionHeading
                id="tieu-de-media-center"
                title="Trung tâm Tư liệu & Bộ nhận diện VINALSTAR"
              />
              <p className="mt-3 text-[16px] leading-[1.68] text-[var(--xam-chu)]">
                Tài nguyên hình ảnh studio chính thức, biểu trưng thương hiệu, quy chuẩn màu sắc và
                tài liệu kỹ thuật PDF dành cho báo chí, đối tác gara và đại lý phân phối VINALSTAR.
              </p>
            </div>
            <a
              href="/dai-ly#dang-ky-dai-ly"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/dai-ly');
              }}
              className="btn-outline shrink-0 px-5 text-[14.5px]"
            >
              <span>Đăng ký nhận bộ POSM đại lý</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Hệ màu nhận diện chuẩn */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_COLOR_TOKENS.map((swatch) => (
              <div
                key={swatch.hex}
                className="border border-[var(--xam-nhat)] bg-[var(--trang)] p-4"
              >
                <div
                  className="h-14 w-full border border-black/10"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <p className="text-[15px] font-bold text-[var(--den)]">{swatch.name}</p>
                  <code className="font-mono text-[12.5px] font-semibold text-[var(--xam-chu)]">
                    {swatch.hex}
                  </code>
                </div>
                <p className="mt-1 text-[13.5px] leading-[1.5] text-[var(--xam-chu)]">
                  {swatch.role}
                </p>
              </div>
            ))}
          </div>

          {/* Danh sách tệp tư liệu & ảnh studio tải về */}
          <RevealStagger className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mediaAssets.map((asset) => (
              <RevealItem
                key={asset.id}
                className="flex flex-col justify-between border border-[var(--xam-nhat)] bg-[var(--trang)]"
              >
                <div className="nen-studio flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-[var(--xam-nhat)] p-5">
                  {asset.format !== 'PDF' ? (
                    <img
                      src={asset.url}
                      alt={asset.title}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-[var(--xam-chu)]">
                      <FileText className="h-10 w-10 text-[var(--do)]" strokeWidth={1.5} />
                      <span className="font-mono text-[12px] font-bold uppercase tracking-[0.1em]">
                        {asset.format}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[var(--xam)]">
                      <span>{asset.category}</span>
                      <span>{asset.format}</span>
                    </div>
                    <h3 className="mt-2 text-[17.5px] font-bold leading-[1.35]">{asset.title}</h3>
                    <p className="mt-1 font-mono text-[12px] text-[var(--xam)]">{asset.dimensions}</p>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[var(--xam-chu)]">
                      {asset.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[var(--xam-nhat)]">
                    <a
                      href={asset.url}
                      download
                      onClick={() =>
                        trackEvent('download_document', {
                          tai_lieu: asset.id,
                          dinh_dang: asset.format,
                        })
                      }
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--den)] transition-colors hover:text-[var(--do)]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Tải tài nguyên ({asset.format})</span>
                    </a>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {dn.video_gioi_thieu_url && (
        <section className="nhip">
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

      {commitments.length > 0 && (
        <section aria-labelledby="cam-ket" className="nhip">
          <div className="khung">
            <SectionHeading id="cam-ket" title="Cam kết chất lượng" />
            <RevealStagger className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {commitments.map((i) => (
                <RevealItem key={i.tieu_de}>
                  <h3 className="text-[21px]">{i.tieu_de}</h3>
                  <p className="mt-3 text-[15.5px] leading-[1.7] text-[var(--xam-chu)]">
                    {i.noi_dung}
                  </p>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>
      )}

      {capacity.length > 0 && (
        <section aria-labelledby="nang-luc" className="nhip">
          <div className="khung">
            <SectionHeading id="nang-luc" title="Kho hàng và năng lực" />
            <RevealStagger className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {capacity.map((c) => (
                <RevealItem key={c.id}>
                  {c.anh && hasRealImage(c.anh) && (
                    <Anh image={c.anh} className="mb-5 aspect-[4/3] w-full object-cover" />
                  )}
                  <h3>{c.tieu_de}</h3>
                  {real(c.noi_dung) && (
                    <p className="mt-2 text-[16px] leading-[1.7] text-[var(--xam-chu)]">
                      {c.noi_dung}
                    </p>
                  )}
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>
      )}

      <section aria-labelledby="dong-san-pham" className="nhip">
        <div className="khung">
          <SectionHeading id="dong-san-pham" title={`Các dòng sản phẩm ${dn.ten_thuong_hieu}`} />
          <RevealStagger className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <RevealItem key={p.slug}>
                <ProductTile product={p} onNavigate={onNavigate} />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <ContactBand
        title={`Trao đổi trực tiếp cùng ${dn.ten_thuong_mai}`}
        description="Gọi Hotline để được tư vấn chọn đúng sản phẩm theo dòng xe, đăng ký hợp tác đại lý hoặc đặt mua trên gian hàng Shopee chính hãng."
        position="trang_gioi_thieu"
        onNavigate={onNavigate}
      />
    </div>
  );
}
