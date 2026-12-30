import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import { filterCatalogProducts } from '../utils/productCompareLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { ContactBand } from '../components/ContactBand';
import { SolutionRow } from '../components/SolutionRow';
import { PageIntro, TextTabs } from '../components/ToiGian';

interface ProductsOverviewPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

function readQueryParam(key: string): string {
  if (typeof window === 'undefined') return '';
  return new URLSearchParams(window.location.search).get(key) || '';
}

const CURATED_GROUPS = [
  { slug: 'all', label: 'Tất cả' },
  { slug: 'he-thong-gat-mua', label: 'Gạt mưa' },
  { slug: 'loc-khi-noi-that', label: 'Lọc gió điều hòa' },
  { slug: 'cham-soc-kinh-lai', label: 'Chăm sóc kính' },
];

export function ProductsOverviewPage({ breadcrumbs, onNavigate }: ProductsOverviewPageProps) {
  const { categories, products, compareSlugs, toggleCompareProduct } = useBrandHub();
  const [selectedCategory, setSelectedCategory] = useState<string>(
    () => readQueryParam('danh-muc') || 'all'
  );
  const [searchQuery, setSearchQuery] = useState<string>(() => readQueryParam('q'));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncFromUrl = () => {
      setSelectedCategory(readQueryParam('danh-muc') || 'all');
      setSearchQuery(readQueryParam('q'));
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const handleCategorySelect = (catSlug: string) => {
    setSelectedCategory(catSlug);
    if (typeof window !== 'undefined') {
      const url = catSlug === 'all' ? '/san-pham' : `/san-pham?danh-muc=${catSlug}`;
      window.history.replaceState({}, '', url);
    }
  };

  const filteredProducts = useMemo(
    () =>
      filterCatalogProducts(products, {
        categorySlug: selectedCategory,
        material: 'all',
        query: searchQuery,
      }),
    [products, selectedCategory, searchQuery]
  );

  const activeCategory = categories.find((c) => c.slug === selectedCategory);

  const reset = () => {
    handleCategorySelect('all');
    setSearchQuery('');
  };

  return (
    <div className="bg-[var(--trang)]">
      <PageIntro
        kicker="VINALSTAR"
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title={activeCategory ? activeCategory.name : 'Sản phẩm & Dịch vụ'}
        description={
          activeCategory
            ? activeCategory.shortDescription
            : 'Gạt mưa, lọc gió điều hòa, tẩy ố kính và viên sủi rửa kính. Chọn từng sản phẩm để xem thông số, cấu tạo và cách dùng.'
        }
      />

      <section className="mang mang-suong pb-12 md:pb-16" aria-label="Danh sách sản phẩm">
        <div className="khung">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="min-w-0 flex-1">
              <TextTabs
                label="Nhóm sản phẩm"
                items={CURATED_GROUPS.map((g) => ({ key: g.slug, label: g.label }))}
                value={selectedCategory}
                onChange={handleCategorySelect}
              />
            </div>
            <div className="relative lg:w-[300px]">
              <Search
                className="pointer-events-none absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--xam)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo tên hoặc mã"
                aria-label="Tìm sản phẩm theo tên hoặc mã"
                className="min-h-[53px] w-full border-b border-[var(--xam-nhat)] bg-transparent pl-8 text-[16px] outline-none transition-colors duration-[180ms] focus:border-[var(--den)]"
              />
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div
              key={selectedCategory}
              className="mt-12 space-y-14 md:mt-[72px] md:space-y-[100px]"
            >
              {filteredProducts.map((product, i) => (
                <SolutionRow
                  key={product.slug}
                  product={product}
                  imageRight={i % 2 === 1}
                  position="trang_san_pham"
                  onNavigate={onNavigate}
                  headingLevel="h2"
                >
                  <label className="mt-2 flex min-h-[44px] w-fit cursor-pointer items-center gap-2.5 text-[16px] text-[var(--xam-chu)]">
                    <input
                      type="checkbox"
                      checked={compareSlugs.includes(product.slug)}
                      onChange={() => toggleCompareProduct(product.slug)}
                      className="h-[18px] w-[18px] accent-[var(--do)]"
                    />
                    So sánh thông số
                  </label>
                </SolutionRow>
              ))}
            </div>
          ) : (
            <div className="mt-14">
              <h2 className="text-[24px]">Không có sản phẩm khớp với tìm kiếm</h2>
              <p className="mt-2 text-[17px] text-[var(--xam-chu)]">
                Thử tên khác hoặc xem lại toàn bộ sản phẩm.
              </p>
              <button type="button" onClick={reset} className="btn-primary mt-5 px-6 text-[16px]">
                Xem tất cả sản phẩm
              </button>
            </div>
          )}
        </div>
      </section>

      <ContactBand
        title="Chưa chắc xe mình dùng cỡ nào?"
        description="Gọi hotline, đọc tên xe và đời xe để được tư vấn đúng cỡ gạt mưa hoặc mã lọc gió."
        position="trang_san_pham"
        onNavigate={onNavigate}
      />
    </div>
  );
}
