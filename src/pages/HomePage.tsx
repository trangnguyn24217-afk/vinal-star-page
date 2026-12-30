import { useBrandHub } from '../context/BrandHubContext';
import type { Article } from '../data/articles';
import { IMAGES, type ImageEntry } from '../data/images';
import { Anh } from '../components/Anh';
import { ArticleCard } from '../components/ArticleCard';
import { ContactBand } from '../components/ContactBand';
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
import { ProductStrip, keepCodesTogether } from '../components/ToiGian';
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
      'Giữa cơn mưa chiều bất chợt, một đường gạt êm là đủ để bạn bình tĩnh sau vô-lăng. Lưỡi phủ Graphite Nano ôm sát mặt kính và hạn chế tiếng rít.',
    specsLine: 'Graphite Nano, thép 14 mm, 7 cỡ từ 14 đến 26 inch',
    secondaryLabel: 'Xem thêm bản 3 khúc THREE-GLIDE',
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
      'Khoang xe là nơi cả nhà hít thở suốt chặng đường phố bụi. Giấy lọc F6 giữ bụi mịn, than hoạt tính tổ ong giảm mùi ẩm mốc và khói xe.',
    specsLine: 'Giấy lọc F6, than hoạt tính Iodine 800, hơn 30 cỡ xe',
    preview: IMAGES.tachNen.locHaiMat,
    scene: { cutout: IMAGES.tachNen.locHaiMat, cutoutClassName: 'h-[82%]' },
  },
  {
    slug: 'tay-o-kinh',
    title: 'Tẩy ố kính VN-TOK',
    story:
      'Đèn pha chói lòa ban đêm thường do lớp màng dầu bám trên kính. Kem VN-TOK chứa Cerium Dioxide làm sạch màng dầu, vết ố và cặn canxi ở mặt kính ngoài.',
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
      'Không cần chở theo can nước cồng kềnh. Thả 1 viên vào 4 lít nước sạch là có nước rửa kính, cả lọ nằm gọn trong hộc xe.',
    specsLine: 'Lọ 15 viên, pha được 60 lít',
    preview: IMAGES.tachNen.suiTach,
    scene: { background: IMAGES.categories['vien-sui-rua-kinh'] },
  },
];

/** 3 bài hướng dẫn hiện trên trang chủ. Bài nào bị xóa trong trang quản trị thì web tự lấy bài khác thế chỗ. */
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
  return [...featured, ...others].slice(0, 3);
}

/** '2026-12-29' -> '29/12/2026' */
function formatDate(iso: string): string {
  return iso.split('-').reverse().join('/');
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

export function HomePage({ onNavigate }: HomePageProps) {
  const { knowledgeArticles, newsArticles } = useBrandHub();
  const articles = pickFeaturedArticles(knowledgeArticles);
  const news = newsArticles.slice(0, 3);

  return (
    <div className="bg-[var(--trang)]">
      <HomeHero onNavigate={onNavigate} />

      {/* SẢN PHẨM: dải ảnh toàn bộ sản phẩm, sau đó mỗi hàng một dòng sản phẩm, ảnh và chữ đổi bên xen kẽ */}
      <section id="giai-phap" aria-labelledby="kham-pha-giai-phap" className="nhip-rong">
        <div className="khung">
          <SectionHeader
            id="kham-pha-giai-phap"
            title="Sản phẩm"
            linkLabel="Xem tất cả sản phẩm"
            linkHref="/san-pham"
            onNavigate={onNavigate}
          />
          <div className="mt-8 md:mt-10">
            <ProductStrip onNavigate={onNavigate} />
          </div>

          <div className="mt-20 space-y-20 md:mt-28 md:space-y-28">
            {PRODUCT_ROWS.map((item, index) => {
              const detailHref = `/san-pham/${item.slug}`;
              return (
                <article
                  key={item.slug}
                  className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center md:gap-12 lg:gap-20"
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
                    <p className="mt-3 text-[17px] font-semibold leading-[1.6]">{item.specsLine}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2">
                      <AddToCartShopeeButton
                        item={{
                          slug: item.slug,
                          name: item.title,
                          subtitle: item.specsLine,
                          image: item.preview,
                          position: `home_${item.slug}`,
                        }}
                      />
                      <LienKet href={detailHref} onNavigate={onNavigate}>
                        Xem chi tiết
                      </LienKet>
                    </div>
                    {item.secondaryLabel && item.secondaryHref && (
                      <LienKet href={item.secondaryHref} onNavigate={onNavigate} className="mt-2">
                        {item.secondaryLabel}
                      </LienKet>
                    )}
                  </RevealBlock>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CustomerReviews />

      {/* KIẾN THỨC */}
      {articles.length > 0 && (
        <section aria-labelledby="kien-thuc-cham-xe" className="nhip-rong">
          <div className="khung">
            <SectionHeader
              id="kien-thuc-cham-xe"
              title="Kiến thức chăm xe"
              linkLabel="Xem tất cả bài viết"
              linkHref="/kien-thuc"
              onNavigate={onNavigate}
            />
            <RevealStagger className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 md:mt-12 md:grid-cols-3">
              {articles.map((article) => (
                <RevealItem key={article.slug}>
                  <ArticleCard article={article} onNavigate={onNavigate} />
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
              linkLabel="Xem tất cả tin"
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
                      className="the-anh group grid grid-cols-[96px_minmax(0,1fr)] gap-4 min-[375px]:grid-cols-[112px_minmax(0,1fr)] min-[375px]:gap-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6"
                    >
                      <span className="nen-studio block aspect-square self-start overflow-hidden">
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

      {/* ĐẠI LÝ */}
      <section aria-labelledby="dai-ly-trang-chu" className="nhip-rong !pb-20 md:!pb-28">
        <div className="khung">
          <div className="flex flex-col justify-between gap-5 border-t border-[var(--xam-nhat)] pt-10 md:flex-row md:items-center md:pt-14">
            <div>
              <h2 id="dai-ly-trang-chu">Trở thành đại lý VINALSTAR</h2>
              <p className="mt-2 text-[17px] text-[var(--xam-chu)]">
                Dành cho gara, cửa hàng phụ kiện và nhà phân phối.
              </p>
            </div>
            <a
              href="/dai-ly"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/dai-ly');
              }}
              className="btn-outline shrink-0 px-7 text-[17px]"
            >
              Đăng ký hợp tác
            </a>
          </div>
        </div>
      </section>

      <ContactBand
        title="Chọn đúng cỡ cho xe của bạn"
        description="Gọi hotline, đọc tên xe và đời xe để được tư vấn đúng cỡ gạt mưa và mã lọc gió."
        position="trang_chu"
        onNavigate={onNavigate}
      />
    </div>
  );
}
