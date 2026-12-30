import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import { KNOWLEDGE_CATEGORIES, type KnowledgeCategoryKey } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { ContactBand } from '../components/ContactBand';
import { LienKet } from '../components/LienKet';
import { RevealItem, RevealStagger } from '../components/MotionPrimitives';
import { PageIntro, TextTabs } from '../components/ToiGian';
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
  /** Chỉ hiện chuyên mục đang có bài. */
  const tabs = KNOWLEDGE_CATEGORIES.filter(
    (cat) =>
      cat.key === 'all' ||
      combinedEntries.some(
        (a) => (a.chuyen_muc || (a.loai_bai === 'news' ? 'tin-tuc-cau-chuyen' : '')) === cat.key
      )
  );

  return (
    <div className="bg-[var(--trang)]">
      <PageIntro
        mang="chi"
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Kiến thức chăm xe"
        description="Hướng dẫn chọn, thay và bảo dưỡng gạt mưa, lọc gió điều hòa, kính lái, viết ngắn gọn để tự làm được tại nhà."
      >
        {activeCampaign && (
          <LienKet
            href={`/chien-dich/${activeCampaign.slug}`}
            onNavigate={onNavigate}
            className="mt-4"
          >
            {activeCampaign.title}
          </LienKet>
        )}
      </PageIntro>

      <section
        className="mang mang-suong pb-20 pt-10 md:pb-28 md:pt-14"
        aria-label="Danh sách bài viết"
      >
        <div className="khung">
          <div className="relative mb-4 max-w-[520px]">
            <Search
              className="pointer-events-none absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--xam)]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm bài viết, ví dụ: gạt mưa kêu rít"
              aria-label="Tìm bài viết hướng dẫn"
              className="min-h-[53px] w-full border-b border-[var(--xam-nhat)] bg-transparent pl-8 text-[17px] outline-none transition-colors duration-[180ms] focus:border-[var(--den)]"
            />
          </div>
          <TextTabs
            label="Chuyên mục kiến thức"
            items={tabs.map((c) => ({ key: c.key, label: c.label }))}
            value={selectedCategory}
            onChange={(key) => setSelectedCategory(key as KnowledgeCategoryKey)}
          />

          {filteredArticles.length > 0 ? (
            <RevealStagger
              key={selectedCategory}
              className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-14 lg:grid-cols-3"
            >
              {filteredArticles.map((a) => (
                <RevealItem key={a.slug}>
                  <ArticleCard article={a} onNavigate={onNavigate} headingLevel="h2" />
                </RevealItem>
              ))}
            </RevealStagger>
          ) : (
            <div className="mt-14">
              <h2 className="text-[24px]">Không có bài viết khớp với tìm kiếm</h2>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setQuery('');
                }}
                className="btn-primary mt-5 px-6 text-[16px]"
              >
                Xem tất cả bài viết
              </button>
            </div>
          )}
        </div>
      </section>

      <ContactBand
        title="Chưa chắc xe mình cần sản phẩm nào?"
        description="Gọi hotline, đọc tên xe và đời xe để được hướng dẫn đúng cỡ."
        position="trang_kien_thuc"
        onNavigate={onNavigate}
      />
    </div>
  );
}
