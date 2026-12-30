import { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { Anh } from '../components/Anh';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactBand } from '../components/ContactBand';
import { RevealBlock, RevealItem, RevealStagger } from '../components/MotionPrimitives';

interface NewsPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export function NewsPage({ breadcrumbs, onNavigate }: NewsPageProps) {
  const { newsArticles } = useBrandHub();
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const tags = Array.from(
    new Set(newsArticles.map((a) => a.chuyen_muc || 'Tin thương hiệu'))
  );

  const filtered =
    selectedTag === 'all'
      ? newsArticles
      : newsArticles.filter((a) => (a.chuyen_muc || 'Tin thương hiệu') === selectedTag);

  const [leadStory, ...otherStories] = filtered;

  return (
    <div className="bg-[var(--trang)]">
      <section className="pb-[clamp(48px,5.5vw,84px)] pt-6 md:pt-8">
        <div className="khung">
          <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />

          <RevealBlock className="mt-8 max-w-[900px] md:mt-12">
            <p className="eyebrow-light uppercase tracking-[0.1em]">NEWS & BRAND STORIES</p>
            <h1 className="mt-2">Tin tức & Câu chuyện VINALSTAR</h1>
            <p className="mt-5 text-[17px] leading-[1.65] text-[var(--xam-chu)] md:text-[18px]">
              Thông báo chính thức về dòng sản phẩm mới, chuẩn hóa dữ liệu kỹ thuật và cẩm nang sử
              dụng an toàn từ thương hiệu phụ kiện ô tô VINALSTAR.
            </p>
          </RevealBlock>

          {/* Category Tag Filter */}
          <div className="mt-8 flex flex-wrap gap-2 border-b border-[var(--xam-nhat)] pb-6">
            <button
              type="button"
              onClick={() => setSelectedTag('all')}
              className={`min-h-[40px] px-4 text-[14px] font-semibold transition-colors duration-[180ms] ${
                selectedTag === 'all'
                  ? 'bg-[var(--den)] text-[var(--trang)]'
                  : 'bg-[var(--nen-nga)] text-[var(--den)] hover:bg-[var(--xam-nhat)]'
              }`}
            >
              Tất cả ({newsArticles.length})
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`min-h-[40px] px-4 text-[14px] font-semibold transition-colors duration-[180ms] ${
                  selectedTag === tag
                    ? 'bg-[var(--do)] text-[var(--trang)]'
                    : 'bg-[var(--nen-nga)] text-[var(--den)] hover:bg-[var(--xam-nhat)]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Featured Lead Story */}
          {leadStory && (
            <RevealBlock className="mt-10">
              <a
                href={`/tin-tuc/${leadStory.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/tin-tuc/${leadStory.slug}`);
                }}
                className="the-anh group grid grid-cols-1 border border-[var(--xam-nhat)] bg-[var(--nen-nga)] lg:grid-cols-12"
              >
                <div className="nen-studio relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
                  <Anh
                    image={leadStory.anh}
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className={`media-zoom-hover h-full w-full ${
                      leadStory.anh.fit === 'contain'
                        ? 'bong-san-pham object-contain p-8'
                        : 'object-cover'
                    }`}
                  />
                </div>
                <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-3 text-[13px]">
                      <span className="bg-[var(--do)] px-2.5 py-0.5 font-semibold text-white">
                        {leadStory.chuyen_muc || 'Tin thương hiệu'}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[var(--xam-chu)]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {leadStory.ngay}
                      </span>
                    </div>
                    <h2 className="mt-4 text-[24px] leading-[1.3] md:text-[28px]">
                      {leadStory.tieu_de}
                    </h2>
                    <p className="mt-4 text-[16px] leading-[1.65] text-[var(--xam-chu)]">
                      {leadStory.tom_tat}
                    </p>
                  </div>

                  <span className="btn-arrow-trigger mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--do)]">
                    <span>Đọc bài công bố</span>
                    <ArrowRight className="mui-ten h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </RevealBlock>
          )}

          {/* Secondary News Grid */}
          {otherStories.length > 0 && (
            <RevealStagger className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {otherStories.map((story) => (
                <RevealItem key={story.slug}>
                  <a
                    href={`/tin-tuc/${story.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/tin-tuc/${story.slug}`);
                    }}
                    className="the-anh group flex h-full flex-col border border-[var(--xam-nhat)] bg-[var(--trang)]"
                  >
                    <div className="nen-studio relative aspect-[16/9] overflow-hidden">
                      <Anh
                        image={story.anh}
                        sizes="(max-width: 768px) 100vw, 560px"
                        className={`media-zoom-hover h-full w-full ${
                          story.anh.fit === 'contain'
                            ? 'bong-san-pham object-contain p-6'
                            : 'object-cover'
                        }`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                      <div>
                        <div className="flex items-center gap-3 text-[13px]">
                          <span className="font-semibold uppercase tracking-[0.06em] text-[var(--do)]">
                            {story.chuyen_muc || 'Tin tức'}
                          </span>
                          <span className="font-mono text-[var(--xam)]">{story.ngay}</span>
                        </div>
                        <h3 className="mt-3 text-[21px] leading-[1.35]">{story.tieu_de}</h3>
                        <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[var(--xam-chu)]">
                          {story.tom_tat}
                        </p>
                      </div>
                      <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--do)]">
                        <span>Xem chi tiết</span>
                        <ArrowRight className="mui-ten h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </RevealItem>
              ))}
            </RevealStagger>
          )}
        </div>
      </section>

      <ContactBand
        title="Cần tư vấn sản phẩm chính hãng VINALSTAR?"
        description="Gọi Hotline để được giải đáp trực tiếp hoặc đặt mua nhanh trên gian hàng Shopee chính hãng."
        position="trang_tin_tuc"
        onNavigate={onNavigate}
      />
    </div>
  );
}
