import { ChevronRight } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import { config } from '../config';
import type { Article } from '../data/articles';
import { IMAGES } from '../data/images';
import { TRANG_CAU_CHUYEN } from '../data/trang-cau-chuyen';
import { Anh } from '../components/Anh';
import { ColorTile } from '../components/ColorTile';
import { CustomerReviews } from '../components/CustomerReviews';
import { HomeHero } from '../components/HomeHero';
import { LienKet } from '../components/LienKet';
import { SolutionRow } from '../components/SolutionRow';
import { StoryCard } from '../components/StoryCard';
import { keepCodesTogether } from '../components/ToiGian';
import { buildUtmUrl, getReadyChannels } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

/** Bốn giải pháp trên trang chủ, theo thứ tự hiện trên web. */
const HOME_SOLUTIONS = ['gat-mua-aeroglide', 'loc-gio-dieu-hoa', 'tay-o-kinh', 'vien-sui-rua-kinh'];

/** Năm câu chuyện: hai chuyện đầu dùng thẻ lớn. */
const HOME_STORIES = [
  'mot-buoi-sang-o-gara',
  'quang-sang-tren-kinh-luc-chin-gio-toi',
  'mui-la-tren-xe-moi-sang',
  'con-mua-luc-nam-gio-chieu',
  'bam-phun-nuoc-ma-khong-ra-giot-nao',
];

interface NewsItem {
  article: Article;
  tag: string;
  path: string;
}

/** Ba mục mới nhất: ưu tiên tin tức, thiếu thì thêm bài hướng dẫn cho đủ hàng. */
function pickLatest(news: Article[], guides: Article[]): NewsItem[] {
  const newsItems = news.map((article) => ({
    article,
    tag: 'Tin tức',
    path: `/tin-tuc/${article.slug}`,
  }));
  const newsSlugs = new Set(news.map((n) => n.slug));
  const guideItems = guides
    .filter((g) => !newsSlugs.has(g.slug))
    .map((article) => ({ article, tag: 'Hướng dẫn', path: `/kien-thuc/${article.slug}` }));
  return [...newsItems, ...guideItems].slice(0, 3);
}

/** '2026-12-29' -> '29/12/2026' */
function formatDate(iso: string): string {
  return iso.split('-').reverse().join('/');
}

/** Hàng đầu tiên: câu chuyện chung về phụ tùng và thiết bị ô tô, trước khi nói tới từng sản phẩm. */
function PartsStoryRow({ onNavigate }: HomePageProps) {
  const path = '/cau-chuyen/mot-buoi-sang-o-gara';
  return (
    <article className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
      <a
        href={path}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(path);
        }}
        tabIndex={-1}
        aria-hidden="true"
        className="group block aspect-[16/9] self-start overflow-hidden md:order-2"
      >
        <Anh
          image={IMAGES.viral.nhomSanPham}
          decorative
          sizes="(max-width: 768px) 100vw, 568px"
          className="media-zoom-hover h-full w-full object-cover"
        />
      </a>
      <div>
        <h3 className="text-[26px] leading-[1.35] md:text-[32px]">
          Phụ tùng và Thiết bị Ô&nbsp;tô
        </h3>
        <p className="mt-4 text-[17px] leading-[1.65] md:mt-6">
          Sáng thứ Bảy, bạn đưa xe tới gara vì một tiếng rít trên kính lái. Người thợ vuốt lưỡi gạt
          đã cứng, rút ra tấm lọc gió đen bụi, soi đèn vào lớp màng dầu trên kính, rồi bấm phun nước
          mà vòi im. Bốn món đều nhỏ, và đều bị quên từ lâu. VINALSTAR bắt đầu từ chính những món
          nhỏ ấy, để chủ xe tự thay được tại nhà và gara có đúng cỡ cho từng dòng xe.
        </p>
        <div className="mt-3">
          <LienKet href={path} onNavigate={onNavigate} className="gach-chan">
            Đọc trọn câu chuyện
          </LienKet>
        </div>
        <a
          href="/san-pham"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/san-pham');
          }}
          className="btn-primary mt-4 px-6 text-[16px]"
        >
          Xem tất cả sản phẩm
          <ChevronRight className="btn-arrow h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { products, knowledgeArticles, newsArticles } = useBrandHub();
  const solutions = HOME_SOLUTIONS.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const stories = HOME_STORIES.map((slug) => TRANG_CAU_CHUYEN.find((s) => s.slug === slug)!);
  const latest = pickLatest(newsArticles, knowledgeArticles);
  const channels = getReadyChannels().filter((c) => c.loai === 'online');

  return (
    <div className="bg-[var(--trang)]">
      <HomeHero onNavigate={onNavigate} />

      {/* GIẢI PHÁP: ảnh một nửa, chữ một nửa, đổi bên xen kẽ */}
      <section aria-labelledby="giai-phap-trang-chu" className="nhip">
        <div className="khung">
          <h2 id="giai-phap-trang-chu">Khám phá các giải pháp của chúng tôi</h2>
          <div className="mt-6 space-y-14 md:mt-8 md:space-y-[100px]">
            <PartsStoryRow onNavigate={onNavigate} />
            {solutions.map((product, i) => (
              <SolutionRow
                key={product.slug}
                product={product}
                imageRight={i % 2 === 1}
                position="home"
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CÂU CHUYỆN: hai thẻ lớn, ba thẻ nhỏ */}
      <section aria-labelledby="cau-chuyen-trang-chu" className="nhip">
        <div className="khung">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:items-end md:gap-8">
            <h2 id="cau-chuyen-trang-chu" className="md:col-span-2">
              Khám phá tất cả các câu chuyện của chúng tôi
            </h2>
            <LienKet href="/cau-chuyen" onNavigate={onNavigate}>
              Tìm hiểu tất cả các câu chuyện
            </LienKet>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-6 md:items-start md:gap-x-8 md:gap-y-12">
            {stories.map((story, i) => (
              <div key={story.slug} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
                <StoryCard
                  story={story}
                  onNavigate={onNavigate}
                  size={i < 2 ? 'vua' : 'nho'}
                  headingLevel="h3"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CustomerReviews />

      {/* TIN TỨC */}
      {latest.length > 0 && (
        <section aria-labelledby="tin-tuc-moi" className="nhip">
          <div className="khung">
            <h2 id="tin-tuc-moi">Tin tức và hướng dẫn mới</h2>
            <div className="mt-6 grid grid-cols-1 gap-10 md:mt-8 md:grid-cols-3 md:gap-8">
              {latest.map(({ article, tag, path }) => (
                <a
                  key={path}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(path);
                  }}
                  className="the-anh group block"
                >
                  <span className="nen-studio block aspect-[16/9] overflow-hidden">
                    <Anh
                      image={article.anh}
                      decorative
                      sizes="(max-width: 768px) 100vw, 370px"
                      className={`media-zoom-hover h-full w-full ${
                        article.anh.fit === 'contain' ? 'object-contain p-4' : 'object-cover'
                      }`}
                    />
                  </span>
                  <span className="mt-4 flex items-center justify-between gap-4 text-[15px]">
                    <span className="bg-[var(--nen-toi)] px-1.5 py-0.5 text-[13px] font-semibold text-white">
                      {tag}
                    </span>
                    <span className="tabular-nums">{formatDate(article.ngay)}</span>
                  </span>
                  <h3 className="mt-3 text-[20px] leading-[1.45]">
                    {keepCodesTogether(article.tieu_de)}
                  </h3>
                </a>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-x-10">
              <LienKet href="/tin-tuc" onNavigate={onNavigate}>
                Khám phá tất cả tin tức
              </LienKet>
              <LienKet href="/kien-thuc" onNavigate={onNavigate}>
                Kiến thức chăm xe
              </LienKet>
            </div>
          </div>
        </section>
      )}

      {/* LIÊN HỆ: khung xám và hai ô màu */}
      <section aria-label="Liên hệ và hợp tác" className="nhip !pb-20 md:!pb-[120px]">
        <div className="khung">
          <div className="mang mang-thep grid grid-cols-1 gap-9 px-6 py-9 md:grid-cols-2 md:px-20 md:py-16">
            <div>
              <h2 className="text-[24px]">Liên hệ với VINALSTAR</h2>
              <p className="mt-4 text-[17px] leading-[1.65]">
                {config.DOANH_NGHIEP.ten_cong_ty}, {config.DOANH_NGHIEP.dia_chi}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-7">
                {channels.map((c) => (
                  <LienKet
                    key={c.id}
                    href={buildUtmUrl(c.url, 'trang_chu')}
                    onClick={() =>
                      trackEvent('click_kenh_phan_phoi', { vi_tri: 'trang_chu', kenh: c.ten })
                    }
                  >
                    {c.ten}
                  </LienKet>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-[24px]">Gửi tin nhắn cho chúng tôi</h2>
              <p className="mt-4 text-[17px] leading-[1.65]">
                Cho biết tên xe và đời xe, bộ phận kỹ thuật sẽ tư vấn đúng cỡ.
              </p>
              <LienKet href="/lien-he" onNavigate={onNavigate} className="mt-3">
                Đến trang biểu mẫu
              </LienKet>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:mt-[100px] md:grid-cols-2 md:gap-8">
            <ColorTile
              mang="do"
              title={
                <>
                  Chưa chắc xe dùng cỡ nào?
                  <br />
                  Gọi ngay.
                </>
              }
              label={<span className="tabular-nums">{config.HOTLINE_DISPLAY}</span>}
              href={`tel:${config.HOTLINE_RAW}`}
              onClick={() => trackEvent('click_goi', { vi_tri: 'trang_chu' })}
            />
            <ColorTile
              mang="dam"
              title="Trở thành đại lý của VINALSTAR."
              label="Dành cho gara, cửa hàng và nhà phân phối"
              href="/dai-ly"
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
