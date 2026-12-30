import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import { KNOWLEDGE_CATEGORIES, type KnowledgeCategoryKey } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactBand } from '../components/ContactBand';
import { RevealBlock, RevealItem, RevealStagger } from '../components/MotionPrimitives';
import type { BreadcrumbItem } from '../utils/siteLogic';

interface ArticlesPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export function ArticlesPage({ breadcrumbs, onNavigate }: ArticlesPageProps) {
  const { knowledgeArticles, newsArticles, campaigns } = useBrandHub();
  const [selectedCategory, setSelectedCategory] = useState<KnowledgeCategoryKey>('all');
  const [query, setQuery] = useState<string>('');

  const combinedEntries = useMemo(() => {
    const taggedNews = newsArticles.map((n) => ({
      ...n,
      chuyen_muc: n.chuyen_muc || 'tin-tuc-cau-chuyen',
      loai_bai: 'news' as const,
    }));
    const seen = new Set<string>();
    const all = [...knowledgeArticles, ...taggedNews].filter((item) => {
      if (seen.has(item.slug)) return false;
      seen.add(item.slug);
      return true;
    });
    return all;
  }, [knowledgeArticles, newsArticles]);

  const filteredArticles = useMemo(() => {
    return combinedEntries.filter((a) => {
      if (selectedCategory !== 'all') {
        const itemCat = a.chuyen_muc || (a.loai_bai === 'news' ? 'tin-tuc-cau-chuyen' : '');
        if (itemCat !== selectedCategory) return false;
      }
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        a.tieu_de.toLowerCase().includes(q) ||
        a.tom_tat.toLowerCase().includes(q) ||
        a.san_pham.toLowerCase().includes(q)
      );
    });
  }, [combinedEntries, selectedCategory, query]);

  const activeCampaign = campaigns.find((c) => c.active);

  return (
    <div className="bg-[var(--trang)]">
      <section className="pb-[clamp(48px,5.5vw,84px)] pt-6 md:pt-8">
        <div className="khung">
          <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />

          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end md:mt-12">
            <RevealBlock className="max-w-[820px]">
              <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--do)]">
                VINALSTAR KNOWLEDGE CENTER (7 CHUYÊN MỤC)
              </p>
              <h1 className="mt-2">Trung tâm Kiến thức & Kỹ thuật Ô tô</h1>
              <p className="mt-4 text-[17px] leading-[1.68] text-[var(--xam-chu)] md:text-[18px]">
                Hệ thống tài liệu bảo dưỡng định kỳ, hướng dẫn gạt mưa, lọc gió điều hòa, chăm sóc
                kính lái, hướng dẫn tự thao tác, bài viết kỹ thuật vật liệu và tin tức thương hiệu.
              </p>
            </RevealBlock>

            {activeCampaign && (
              <a
                href={`/chien-dich/${activeCampaign.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/chien-dich/${activeCampaign.slug}`);
                }}
                className="btn-outline shrink-0 px-5 text-[14px]"
              >
                <BookOpen className="h-4 w-4 text-[var(--do)]" aria-hidden="true" />
                <span>Chiến dịch Tầm nhìn Mùa mưa</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Search & 7-Category Knowledge Taxonomy Filter */}
          <div className="mt-8 border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-4 md:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--xam)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm hướng dẫn (ví dụ: gạt mưa kêu rít, thép SK5, lọc gió 10.000 km, cặn canxi...)"
                  aria-label="Tìm bài viết hướng dẫn kỹ thuật"
                  className="min-h-[44px] w-full border border-[var(--xam-input)] bg-[var(--trang)] pl-10 pr-10 text-[15px] outline-none focus:border-[var(--do)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Xóa từ khóa"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--xam)] hover:text-[var(--den)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <span className="shrink-0 font-mono text-[12.5px] font-semibold text-[var(--xam-chu)]">
                {filteredArticles.length} bài viết
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Chuyên mục kiến thức">
              {KNOWLEDGE_CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`min-h-[38px] px-3.5 text-[13.5px] font-semibold transition-colors duration-[180ms] ${
                    selectedCategory === cat.key
                      ? 'bg-[var(--do)] text-white'
                      : 'border border-[var(--xam-nhat)] bg-[var(--trang)] text-[var(--den)] hover:border-[var(--den)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <RevealStagger
              key={selectedCategory}
              className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredArticles.map((a) => (
                <RevealItem key={a.slug}>
                  <ArticleCard article={a} onNavigate={onNavigate} headingLevel="h2" />
                </RevealItem>
              ))}
            </RevealStagger>
          ) : (
            <div className="mt-10 border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-8">
              <h2 className="text-[20px]">Không tìm thấy bài viết khớp từ khóa</h2>
              <p className="mt-2 text-[15px] text-[var(--xam-chu)]">
                Bạn có thể đặt lại bộ lọc để xem toàn bộ 7 chuyên mục hướng dẫn kỹ thuật VINALSTAR.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setQuery('');
                }}
                className="btn-primary mt-4 px-5 text-[14px]"
              >
                Xem tất cả bài viết
              </button>
            </div>
          )}
        </div>
      </section>

      <ContactBand
        title="Chưa chắc xe mình cần mã sản phẩm nào?"
        description="Tra cứu ngay trên công cụ Tra cứu xe hoặc gọi Hotline kỹ thuật 0964 277 628 để được hướng dẫn đúng quy cách."
        position="trang_kien_thuc"
        onNavigate={onNavigate}
      />
    </div>
  );
}
