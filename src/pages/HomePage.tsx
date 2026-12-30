import { Phone } from 'lucide-react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import { KNOWLEDGE_CATEGORIES, type Article } from '../data/articles';
import { IMAGES, type ImageEntry } from '../data/images';
import { getMainChat } from '../utils/contactLinks';
import { buildUtmUrl, getReadyChannels } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from '../components/Anh';
import { CustomerReviews } from '../components/CustomerReviews';
import { HomeHero } from '../components/HomeHero';
import { LienKet } from '../components/LienKet';
import {
  MaskImageReveal,
  RevealBlock,
  RevealItem,
  RevealStagger,
} from '../components/MotionPrimitives';
import { ProductScene } from '../components/ProductScene';
import { AddToCartShopeeButton } from '../components/ShopeeCartModal';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

interface ProductRowItem {
  slug: string;
  title: string;
  story: string;
  specsLine: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Ảnh nhỏ hiện trong hộp đặt mua Shopee */
  preview: ImageEntry;
  scene: { background?: ImageEntry; cutout?: ImageEntry; cutoutClassName?: string };
}

/** Các hàng sản phẩm trên trang chủ. Thứ tự ở đây là thứ tự hiện trên web. */
const PRODUCT_ROWS: ProductRowItem[] = [
  {
    slug: 'gat-mua-aeroglide',
    title: 'Gạt mưa AeroGlide',
    story:
      'Giữa cơn mưa chiều bất chợt làm nhòa ánh đèn phố, một đường gạt êm ru là đủ để bạn giữ trọn sự bình tĩnh sau vô-lăng. AeroGlide phủ Graphite Nano ôm sát mặt kính, lặng lẽ mở ra tầm nhìn trong veo cho cả gia đình.',
    specsLine: 'Graphite Nano, thép 14 mm, 7 cỡ từ 14 đến 26 inch',
    secondaryLabel: 'Bản 3 khúc THREE-GLIDE',
    secondaryHref: '/san-pham/gat-mua-three-glide',
    preview: IMAGES.tachNen.aeroTren,
    scene: {
      background: IMAGES.kinhMua,
      cutout: IMAGES.tachNen.aeroTren,
      cutoutClassName: 'h-[118%] rotate-[24deg]',
    },
  },
  {
    slug: 'loc-gio-dieu-hoa',
    title: 'Lọc gió điều hòa F6',
    story:
      'Khoang xe là không gian nhỏ nơi người thương của bạn hít thở suốt mỗi chặng đường phố đông bụi mịn. Hai lớp giấy F6 và than hoạt tính tổ ong âm thầm giữ lại khói bụi, mùi ẩm mốc để từng nhịp thở trong xe luôn nhẹ nhõm.',
    specsLine: '2 lớp F6, than hoạt tính 800, hơn 30 cỡ xe',
    preview: IMAGES.tachNen.locHaiMat,
    scene: { cutout: IMAGES.tachNen.locHaiMat, cutoutClassName: 'h-[82%]' },
  },
  {
    slug: 'tay-o-kinh',
    title: 'Tẩy ố kính VN-TOK',
    story:
      'Những buổi lái xe đêm gặp ánh đèn pha ngược chiều chói lòa thường bắt nguồn từ lớp màng dầu âm thầm bám trên mặt kính. Chỉ vài phút nhẹ tay cùng VN-TOK chứa Cerium Dioxide, mặt kính lại trong trẻo như mới để bạn an tâm về nhà.',
    specsLine: 'Cerium Dioxide, 100g, liền đế chà mút',
    preview: IMAGES.tachNen.tokTach,
    scene: {
      background: IMAGES.buoc.tok[0],
      cutout: IMAGES.tachNen.tokTach,
      cutoutClassName: 'h-[80%]',
    },
  },
  {
    slug: 'vien-sui-rua-kinh',
    title: 'Viên sủi rửa kính',
    story:
      'Không còn cảnh chất đầy cốp xe những can nước rửa kính cồng kềnh mỗi chuyến đi xa. Chỉ một lọ nhỏ 15 viên sủi gọn trong hộc đồ, thả 1 viên vào 4 lít nước sạch là bạn luôn sẵn sàng đón những cung đường nắng bụi.',
    specsLine: '15 viên/lọ, pha 60 lít, gọn trong cốp xe',
    preview: IMAGES.tachNen.suiTach,
    scene: { background: IMAGES.categories['vien-sui-rua-kinh'] },
  },
];

/**
 * 5 bài hướng dẫn hiện trên trang chủ: 2 bài đầu dùng thẻ lớn, 3 bài sau thẻ nhỏ.
 * Bài nào bị xóa trong trang quản trị thì web tự lấy bài khác thế chỗ.
 */
const FEATURED_ARTICLES = [
  'gat-mua-keu-rit-de-lai-vet',
  'mang-dau-va-can-canxi-tren-kinh-o-to',
  'bao-lau-thay-loc-gio-dieu-hoa',
  'cach-pha-vien-sui-rua-kinh-o-to',
  'cach-chon-kich-thuoc-gat-mua',
];

function pickFeaturedArticles(articles: Article[]): Article[] {
  const featured = FEATURED_ARTICLES.map((slug) => articles.find((a) => a.slug === slug)).filter(
    (a): a is Article => Boolean(a)
  );
  const others = articles.filter((a) => !FEATURED_ARTICLES.includes(a.slug));
  return [...featured, ...others].slice(0, 5);
}

/** '2026-12-29' -> '29/12/2026' */
function formatDate(iso: string): string {
  return iso.split('-').reverse().join('/');
}

/** Giữ mã sản phẩm như VN-TOK trên cùng một dòng, không bị ngắt ở dấu gạch nối. */
function keepCodesTogether(text: string) {
  return text.split(/(VN-[A-Z]+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );
}

interface SectionHeaderProps {
  id: string;
  title: string;
  linkLabel: string;
  linkHref: string;
  onNavigate: (path: string) => void;
}

function SectionHeader({ id, title, linkLabel, linkHref, onNavigate }: SectionHeaderProps) {
  return (
    <RevealBlock className="flex flex-col justify-between gap-3 md:flex-row md:items-end md:gap-8">
      <h2 id={id} className="max-w-[18em]">
        {title}
      </h2>
      <LienKet href={linkHref} onNavigate={onNavigate} className="shrink-0">
        {linkLabel}
      </LienKet>
    </RevealBlock>
  );
}

interface ArticlePanelProps {
  article: Article;
  large: boolean;
  onNavigate: (path: string) => void;
}

function ArticlePanel({ article, large, onNavigate }: ArticlePanelProps) {
  const path = `/kien-thuc/${article.slug}`;
  const category = KNOWLEDGE_CATEGORIES.find((c) => c.key === article.chuyen_muc)?.label;

  return (
    <a
      href={path}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(path);
      }}
      className="the-anh group flex h-full flex-col bg-[var(--nen-nga)]"
    >
      <span className="block overflow-hidden bg-[var(--anh-nen)]">
        <Anh
          image={article.anh}
          decorative
          sizes={large ? '(max-width: 768px) 100vw, 570px' : '(max-width: 768px) 100vw, 370px'}
          className="media-zoom-hover aspect-[16/9] w-full object-cover"
        />
      </span>
      <span className="block p-5 md:p-6">
        {category && (
          <span className="mb-1 block text-[14px] text-[var(--xam-chu)]">{category}</span>
        )}
        <h3 className={large ? 'text-[20px] md:text-[22px]' : 'text-[18px] md:text-[19px]'}>
          {article.tieu_de}
        </h3>
      </span>
    </a>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { knowledgeArticles, newsArticles } = useBrandHub();
  const articles = pickFeaturedArticles(knowledgeArticles);
  const news = newsArticles.slice(0, 3);
  const channels = getReadyChannels().filter((c) => c.loai === 'online');
  const chat = getMainChat();

  return (
    <div className="bg-[var(--trang)]">
      <HomeHero onNavigate={onNavigate} />

      {/* SẢN PHẨM: mỗi hàng một dòng sản phẩm, ảnh và chữ đổi bên xen kẽ */}
      <section id="giai-phap" aria-labelledby="kham-pha-giai-phap" className="nhip-rong">
        <div className="khung">
          <SectionHeader
            id="kham-pha-giai-phap"
            title="Bộ giải pháp chăm xe VINALSTAR"
            linkLabel="Xem tất cả danh mục"
            linkHref="/san-pham"
            onNavigate={onNavigate}
          />

          <div className="mt-10 space-y-16 md:mt-14 md:space-y-24">
            {PRODUCT_ROWS.map((item, index) => {
              const detailHref = `/san-pham/${item.slug}`;
              return (
                <article
                  key={item.slug}
                  className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10 lg:gap-14"
                >
                  <MaskImageReveal className={index % 2 === 1 ? 'md:order-2' : ''}>
                    <a
                      href={detailHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(detailHref);
                      }}
                      className="group block"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <ProductScene {...item.scene} />
                    </a>
                  </MaskImageReveal>

                  <RevealBlock delay={0.1}>
                    <h3 className="text-[26px] leading-[1.25] md:text-[32px]">{item.title}</h3>
                    <p className="mt-3 text-[17px] leading-[1.7] text-[var(--xam-chu)] md:mt-4">
                      {item.story}
                    </p>
                    <p className="mt-3 text-[16px] font-semibold leading-[1.6]">{item.specsLine}</p>
                    <div className="mt-3 flex flex-wrap gap-x-8">
                      <LienKet href={detailHref} onNavigate={onNavigate}>
                        Tìm hiểu {item.title}
                      </LienKet>
                      {item.secondaryLabel && item.secondaryHref && (
                        <LienKet href={item.secondaryHref} onNavigate={onNavigate}>
                          {item.secondaryLabel}
                        </LienKet>
                      )}
                    </div>
                    <AddToCartShopeeButton
                      className="mt-4"
                      item={{
                        slug: item.slug,
                        name: item.title,
                        subtitle: item.specsLine,
                        image: item.preview,
                        position: `home_${item.slug}`,
                      }}
                    />
                  </RevealBlock>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CustomerReviews />

      {/* KIẾN THỨC: 2 thẻ lớn và 3 thẻ nhỏ */}
      {articles.length > 0 && (
        <section aria-labelledby="kien-thuc-cham-xe" className="nhip-rong">
          <div className="khung">
            <SectionHeader
              id="kien-thuc-cham-xe"
              title="Mẹo nhanh chăm xe"
              linkLabel="Tất cả hướng dẫn"
              linkHref="/kien-thuc"
              onNavigate={onNavigate}
            />
            <RevealStagger className="mt-8 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-6 md:gap-8">
              {articles.map((article, index) => (
                <RevealItem
                  key={article.slug}
                  className={index < 2 ? 'md:col-span-3' : 'md:col-span-2'}
                >
                  <ArticlePanel article={article} large={index < 2} onNavigate={onNavigate} />
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>
      )}

      {/* TIN TỨC: ảnh nhỏ bên trái, ngày và tiêu đề bên phải */}
      {news.length > 0 && (
        <section aria-labelledby="tin-tuc-moi" className="nhip-rong">
          <div className="khung">
            <SectionHeader
              id="tin-tuc-moi"
              title="Tin tức VINALSTAR"
              linkLabel="Tất cả tin tức"
              linkHref="/tin-tuc"
              onNavigate={onNavigate}
            />
            <RevealStagger
              className={`mt-8 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-2 ${
                news.length === 3 ? 'lg:grid-cols-3' : ''
              }`}
            >
              {news.map((story) => {
                const path = `/tin-tuc/${story.slug}`;
                return (
                  <RevealItem key={story.slug}>
                    <a
                      href={path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(path);
                      }}
                      className="the-anh group grid grid-cols-[112px_minmax(0,1fr)] gap-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6"
                    >
                      <span className="nen-studio block aspect-square overflow-hidden">
                        <Anh
                          image={story.anh}
                          decorative
                          sizes="180px"
                          className={`media-zoom-hover h-full w-full ${
                            story.anh.fit === 'contain' ? 'object-contain p-3' : 'object-cover'
                          }`}
                        />
                      </span>
                      <span className="block">
                        <span className="block text-[15px] text-[var(--xam-chu)]">
                          {story.chuyen_muc || 'Tin tức'}, {formatDate(story.ngay)}
                        </span>
                        <h3 className="mt-1.5 text-[18px] md:text-[20px]">
                          {keepCodesTogether(story.tieu_de)}
                        </h3>
                      </span>
                    </a>
                  </RevealItem>
                );
              })}
            </RevealStagger>
          </div>
        </section>
      )}

      {/* LIÊN HỆ: dải nền xám chia đôi */}
      <section aria-labelledby="lien-he-trang-chu" className="nhip-rong !pb-0">
        <div className="khung">
          <div className="grid grid-cols-1 gap-10 bg-[var(--nen-nga)] p-6 md:grid-cols-2 md:gap-14 md:p-12">
            <div>
              <h2 id="lien-he-trang-chu">Liên hệ với VINALSTAR</h2>
              <p className="mt-3 text-[17px] text-[var(--xam-chu)]">
                {config.DOANH_NGHIEP.dia_chi}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-8">
                {channels.map((channel) => (
                  <LienKet
                    key={channel.id}
                    href={buildUtmUrl(channel.url, 'trang_chu')}
                    onClick={() =>
                      trackEvent('click_kenh_phan_phoi', { vi_tri: 'trang_chu', kenh: channel.ten })
                    }
                  >
                    {channel.ten}
                  </LienKet>
                ))}
              </div>
            </div>
            <div>
              <h2>Gửi tin nhắn cho chúng tôi</h2>
              <div className="mt-3 flex flex-col items-start">
                <LienKet href="/lien-he" onNavigate={onNavigate}>
                  Gửi yêu cầu tư vấn
                </LienKet>
                {chat && (
                  <LienKet
                    href={chat.url}
                    onClick={() =>
                      trackEvent('click_nhan_tin', { vi_tri: 'trang_chu', kenh: chat.ten })
                    }
                  >
                    Nhắn {chat.ten}
                  </LienKet>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HAI KHỐI MÀU CUỐI TRANG: khách lẻ gọi hotline, gara và cửa hàng đăng ký đại lý */}
      <section aria-label="Gọi tư vấn và đăng ký đại lý" className="pb-20 pt-8 md:pb-28">
        <RevealStagger className="khung grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8">
          <RevealItem>
            <a
              href={`tel:${config.HOTLINE_RAW}`}
              onClick={() => trackEvent('click_goi', { vi_tri: 'trang_chu' })}
              className="surface-red group flex h-full min-h-[220px] flex-col bg-[var(--do)] p-6 text-white transition-colors duration-[180ms] hover:bg-[var(--do-dam)] md:min-h-[290px] md:p-8"
            >
              <span className="font-display text-[26px] font-bold leading-[1.3] md:text-[32px]">
                Chọn đúng cỡ cho xe bạn?
              </span>
              <span className="mt-2 text-[17px]">Gọi hotline, đọc tên xe để được tư vấn.</span>
              <span className="mt-auto inline-flex items-center gap-3 pt-8 text-[26px] font-semibold tabular-nums md:text-[32px]">
                <Phone className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                {config.HOTLINE_DISPLAY}
              </span>
            </a>
          </RevealItem>
          <RevealItem>
            <div className="surface-dark flex h-full min-h-[220px] flex-col bg-[var(--nen-toi)] p-6 text-white md:min-h-[290px] md:p-8">
              <h2 className="text-[26px] leading-[1.3] md:text-[32px]">
                Trở thành đại lý VINALSTAR
              </h2>
              <p className="mt-2 text-[17px]">Dành cho gara, cửa hàng phụ kiện và nhà phân phối.</p>
              <LienKet
                href="/dai-ly"
                onNavigate={onNavigate}
                className="mt-auto !text-white hover:underline hover:underline-offset-8"
              >
                Đăng ký hợp tác
              </LienKet>
            </div>
          </RevealItem>
        </RevealStagger>
      </section>
    </div>
  );
}
