import { useBrandHub } from '../context/BrandHubContext';
import { MOT_NGAY } from '../data/cau-chuyen';
import type { Article } from '../data/articles';
import { Anh } from '../components/Anh';
import { ArticleCard } from '../components/ArticleCard';
import { ContactBand } from '../components/ContactBand';
import { CustomerReviews } from '../components/CustomerReviews';
import { HomeHero } from '../components/HomeHero';
import { LienKet } from '../components/LienKet';
import {
  RevealBlock,
  RevealItem,
  RevealStagger,
} from '../components/MotionPrimitives';
import { StoryChapter } from '../components/StoryChapter';
import { ProductStrip, keepCodesTogether } from '../components/ToiGian';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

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
      <HomeHero />

      {/* CÂU CHUYỆN: bốn chương theo thứ tự thời gian. Sản phẩm chỉ xuất hiện ở cuối mỗi chương. */}
      <section id="cau-chuyen" aria-label="Một ngày sau vô-lăng" className="cho-neo nhip-rong">
        <ol className="khung space-y-20 md:space-y-32">
          {MOT_NGAY.map((chapter, index) => (
            <StoryChapter
              key={chapter.slug}
              chapter={chapter}
              imageRight={index % 2 === 1}
              onNavigate={onNavigate}
            />
          ))}
        </ol>
      </section>

      {/* SẢN PHẨM: chỉ hiện sau khi câu chuyện đã kể xong */}
      <section aria-labelledby="san-pham-trong-chuyen" className="nhip-rong">
        <div className="khung">
          <div className="border-t border-[var(--xam-nhat)] pt-12 md:pt-16">
            <SectionHeader
              id="san-pham-trong-chuyen"
              title="Những món nhỏ cho ngày mai dễ chịu hơn"
              linkLabel="Xem tất cả sản phẩm"
              linkHref="/san-pham"
              onNavigate={onNavigate}
            />
          </div>
          <div className="mt-8 md:mt-10">
            <ProductStrip onNavigate={onNavigate} />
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
