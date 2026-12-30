import { Car, ChevronRight, GitCompareArrows, MapPin, ShieldCheck } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import { IMAGES, type ImageEntry } from '../data/images';
import { Anh } from '../components/Anh';
import { ArticleCard } from '../components/ArticleCard';
import { ContactBand } from '../components/ContactBand';
import { CustomerReviews } from '../components/CustomerReviews';
import { DigitalStorySection } from '../components/DigitalStorySection';
import { HomeHero } from '../components/HomeHero';
import {
  MaskImageReveal,
  RevealBlock,
  RevealItem,
  RevealStagger,
} from '../components/MotionPrimitives';
import { AddToCartShopeeButton } from '../components/ShopeeCartModal';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

interface VisualProductShowcase {
  id: string;
  productSlug: string;
  title: string;
  story: string;
  specsLine: string;
  detailHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  image: ImageEntry;
  cutoutPreview: ImageEntry;
}

const LOOKBOOK_FRAMES: { label: string; href: string; image: ImageEntry }[] = [
  {
    label: 'Gạt sạch mưa đêm',
    href: '/san-pham/gat-mua-three-glide',
    image: IMAGES.categories['gat-mua'],
  },
  {
    label: 'Than hoạt tính tổ ong',
    href: '/san-pham/loc-gio-dieu-hoa',
    image: IMAGES.canCanh.locThan,
  },
  {
    label: 'Kính trong quang học',
    href: '/san-pham/tay-o-kinh',
    image: IMAGES.products.tayOKinh.gallery[2],
  },
  {
    label: 'Tan nhanh trong 4 lít nước',
    href: '/san-pham/vien-sui-rua-kinh',
    image: IMAGES.canCanh.suiTan,
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const { knowledgeArticles, newsArticles } = useBrandHub();

  const showcaseProducts: VisualProductShowcase[] = [
    {
      id: 'he-thong-gat-mua',
      productSlug: 'gat-mua-aeroglide',
      title: 'Gạt mưa AeroGlide',
      story:
        'Giữa cơn mưa chiều bất chợt làm nhòa ánh đèn phố, một đường gạt êm ru là đủ để bạn giữ trọn sự bình tĩnh sau vô-lăng. AeroGlide phủ Graphite Nano ôm sát mặt kính, lặng lẽ mở ra tầm nhìn trong veo cho cả gia đình.',
      specsLine: 'Graphite Nano · Thép 14 mm · 7 cỡ 14"–26"',
      detailHref: '/san-pham/gat-mua-aeroglide',
      secondaryLabel: 'Bản 3 khúc THREE-GLIDE',
      secondaryHref: '/san-pham/gat-mua-three-glide',
      image: IMAGES.viral.wiperAeroGlide,
      cutoutPreview: IMAGES.tachNen.aeroTren,
    },
    {
      id: 'loc-khi-khoang-lai',
      productSlug: 'loc-gio-dieu-hoa',
      title: 'Lọc gió điều hòa F6',
      story:
        'Khoang xe là không gian nhỏ nơi người thương của bạn hít thở suốt mỗi chặng đường phố đông bụi mịn. Hai lớp giấy F6 và than hoạt tính tổ ong âm thầm giữ lại khói bụi, mùi ẩm mốc để từng nhịp thở trong xe luôn nhẹ nhõm.',
      specsLine: '2 lớp F6 · Than hoạt tính 800 · 30+ cỡ xe',
      detailHref: '/san-pham/loc-gio-dieu-hoa',
      image: IMAGES.viral.cabinFilterF6,
      cutoutPreview: IMAGES.tachNen.locHaiMat,
    },
    {
      id: 'phuc-hoi-kinh-lai',
      productSlug: 'tay-o-kinh',
      title: 'Tẩy ố kính VN-TOK',
      story:
        'Những buổi lái xe đêm gặp ánh đèn pha ngược chiều chói lòa thường bắt nguồn từ lớp màng dầu âm thầm bám trên mặt kính. Chỉ vài phút nhẹ tay cùng VN-TOK chứa Cerium Dioxide, mặt kính lại trong trẻo như mới để bạn an tâm về nhà.',
      specsLine: 'Cerium Dioxide · 100g · Liền đế chà mút',
      detailHref: '/san-pham/tay-o-kinh',
      image: IMAGES.viral.glassPolishVnTok,
      cutoutPreview: IMAGES.tachNen.tokTach,
    },
    {
      id: 'nuoc-rua-kinh-dinh-ky',
      productSlug: 'vien-sui-rua-kinh',
      title: 'Viên sủi rửa kính',
      story:
        'Không còn cảnh chất đầy cốp xe những can nước rửa kính cồng kềnh mỗi chuyến đi xa. Chỉ một lọ nhỏ 15 viên sủi gọn trong hộc đồ, thả 1 viên vào 4 lít nước sạch là bạn luôn sẵn sàng đón những cung đường nắng bụi.',
      specsLine: '15 viên/lọ · Pha 60 lít · Gọn trong cốp xe',
      detailHref: '/san-pham/vien-sui-rua-kinh',
      image: IMAGES.viral.effervescentTablet,
      cutoutPreview: IMAGES.tachNen.suiTach,
    },
  ];

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="bg-[var(--trang)]">
      {/* PHẦN 1: CHIẾN DỊCH HÌNH ẢNH MỞ ĐẦU + DẢI 4 SẢN PHẨM */}
      <HomeHero onNavigate={onNavigate} />

      {/* THANH TIỆN ÍCH NHANH TỐI GIẢN */}
      <section aria-label="Tiện ích tra cứu nhanh VINALSTAR" className="border-y border-[var(--xam-nhat)] bg-[var(--trang)]">
        <div className="khung">
          <div className="grid grid-cols-2 divide-x divide-y divide-[var(--xam-nhat)] lg:grid-cols-4 lg:divide-y-0">
            {[
              { href: '/tra-cuu-xe', icon: Car, title: 'Tra cứu theo xe' },
              { href: '/dai-ly', icon: MapPin, title: 'Đại lý & B2B' },
              { href: '/san-pham', icon: GitCompareArrows, title: 'So sánh sản phẩm' },
              { href: '/ho-tro', icon: ShieldCheck, title: 'Bảo hành & Hỗ trợ' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className="group flex min-w-0 items-center justify-between gap-2 px-3 py-3.5 transition-colors duration-[180ms] hover:bg-[var(--nen-nga)] sm:px-6 sm:py-4"
                >
                  <span className="flex min-w-0 items-center gap-2 text-[13.5px] font-semibold text-[var(--den)] group-hover:text-[var(--do)] sm:gap-2.5 sm:text-[15.5px]">
                    <Icon
                      className="h-4 w-4 shrink-0 text-[var(--do)]"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="truncate sm:whitespace-nowrap">{item.title}</span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-[var(--xam)] transition-transform duration-[180ms] group-hover:translate-x-0.5 group-hover:text-[var(--do)]"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* PHẦN 2: BỘ SƯU TẬP HÌNH ẢNH SẢN PHẨM CHỦ LỰC — ÍT CHỮ, TỐI ĐA THỊ GIÁC */}
      <section
        id="giai-phap"
        aria-labelledby="kham-pha-giai-phap"
        className="bg-[var(--trang)] py-14 md:py-20"
      >
        <div className="khung">
          <RevealBlock className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="kham-pha-giai-phap"
                className="text-[clamp(26px,3.2vw,40px)] font-bold leading-[1.18] tracking-[-0.015em] text-[var(--den)]"
              >
                Bộ giải pháp chăm xe VINALSTAR
              </h2>
            </div>
            <a
              href="/san-pham"
              onClick={(e) => handleNav(e, '/san-pham')}
              className="inline-flex items-center gap-1 text-[15px] font-semibold text-[var(--do)] underline underline-offset-4 hover:text-[var(--do-dam)] whitespace-nowrap"
            >
              <span>Xem tất cả danh mục</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </RevealBlock>

          {/* Lưới 2x2 ảnh chiến dịch cỡ lớn */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:mt-10 md:grid-cols-2 lg:gap-10">
            {showcaseProducts.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col border border-[var(--xam-nhat)] bg-[var(--trang)] transition-colors duration-[180ms] hover:border-[var(--den)]"
              >
                <MaskImageReveal>
                  <a
                    href={item.detailHref}
                    onClick={(e) => handleNav(e, item.detailHref)}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-[#181a1d]"
                  >
                    <Anh
                      image={item.image}
                      sizes="(max-width: 768px) 100vw, 660px"
                      className="media-zoom-hover h-full w-full object-cover object-center"
                    />
                  </a>
                </MaskImageReveal>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="text-[12.5px] font-medium text-[var(--xam)]">{item.specsLine}</p>
                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <h3 className="text-[22px] font-bold leading-[1.25] text-[var(--den)] sm:text-[24px]">
                        <a
                          href={item.detailHref}
                          onClick={(e) => handleNav(e, item.detailHref)}
                          className="transition-colors duration-[180ms] hover:text-[var(--do)]"
                        >
                          {item.title}
                        </a>
                      </h3>
                      <a
                        href={item.detailHref}
                        onClick={(e) => handleNav(e, item.detailHref)}
                        className="inline-flex shrink-0 items-center gap-0.5 text-[14px] font-semibold text-[var(--den)] hover:text-[var(--do)] whitespace-nowrap"
                      >
                        <span>Chi tiết</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                    <p className="mt-2.5 text-[15px] leading-[1.68] text-[var(--xam-chu)]">
                      {item.story}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--xam-nhat)] pt-4">
                    <AddToCartShopeeButton
                      item={{
                        slug: item.productSlug,
                        name: item.title,
                        subtitle: item.specsLine,
                        image: item.cutoutPreview,
                        position: `home_${item.id}`,
                      }}
                    />

                    {item.secondaryLabel && item.secondaryHref && (
                      <a
                        href={item.secondaryHref}
                        onClick={(e) => handleNav(e, item.secondaryHref!)}
                        className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--xam-chu)] underline underline-offset-4 hover:text-[var(--do)]"
                      >
                        <span>{item.secondaryLabel}</span>
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Dải Lookbook cận cảnh vật liệu & trải nghiệm thực tế */}
          <div className="mt-10 md:mt-14">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[14px] font-semibold text-[var(--xam-chu)]">
                Cận cảnh vật liệu &amp; thực tế sử dụng
              </p>
              <a
                href="/cong-nghe"
                onClick={(e) => handleNav(e, '/cong-nghe')}
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--den)] hover:text-[var(--do)]"
              >
                <span>6 công nghệ vật liệu</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {LOOKBOOK_FRAMES.map((frame) => (
                <a
                  key={frame.label}
                  href={frame.href}
                  onClick={(e) => handleNav(e, frame.href)}
                  className="group relative block aspect-[4/3] overflow-hidden bg-[#1a1d20]"
                >
                  <Anh
                    image={frame.image}
                    sizes="(max-width: 768px) 50vw, 330px"
                    className="media-zoom-hover h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                  />
                  <span className="absolute inset-x-0 bottom-0 p-3 text-[13.5px] font-semibold text-white sm:p-4 sm:text-[14.5px]">
                    {frame.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PHẦN 3: HỆ SINH THÁI SỐ AI & APP VINALSTAR — GỌN CHỮ, GIÀU HÌNH ẢNH */}
      <DigitalStorySection onNavigate={onNavigate} />

      <CustomerReviews />

      {/* PHẦN 4: HÌNH ẢNH HƯỚNG DẪN CHĂM XE NHANH */}
      <section
        aria-labelledby="kien-thuc-cham-xe"
        className="border-t border-[var(--xam-nhat)] bg-[var(--nen-nga)] py-14 md:py-20"
      >
        <div className="khung">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2
              id="kien-thuc-cham-xe"
              className="text-[clamp(24px,2.8vw,34px)] font-bold leading-[1.22] text-[var(--den)]"
            >
              Mẹo nhanh chăm xe
            </h2>
            <div className="flex flex-wrap gap-5">
              <a
                href="/kien-thuc"
                onClick={(e) => handleNav(e, '/kien-thuc')}
                className="inline-flex items-center gap-1 text-[14.5px] font-semibold text-[var(--do)] underline underline-offset-4"
              >
                <span>Tất cả hướng dẫn</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/tin-tuc"
                onClick={(e) => handleNav(e, '/tin-tuc')}
                className="inline-flex items-center gap-1 text-[14.5px] font-semibold text-[var(--den)] underline underline-offset-4 hover:text-[var(--do)]"
              >
                <span>Tin tức ({newsArticles.length})</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <RevealStagger className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {knowledgeArticles.slice(0, 4).map((a) => (
              <RevealItem key={a.slug}>
                <ArticleCard article={a} onNavigate={onNavigate} compact />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* PHẦN 5: TƯ VẤN NHANH & MUA CHÍNH HÃNG */}
      <ContactBand
        title="Chọn đúng cỡ cho xe bạn?"
        description="Gọi Hotline đọc tên xe — nhận tư vấn và đặt hàng chính hãng ngay."
        position="trang_chu"
        onNavigate={onNavigate}
      />
    </div>
  );
}
