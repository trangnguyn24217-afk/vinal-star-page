import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Car,
  ChevronRight,
  FileText,
  GitCompareArrows,
  Headphones,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import {
  filterCatalogProducts,
  MATERIAL_FILTERS,
  type MaterialFilterKey,
} from '../utils/productCompareLogic';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactBand } from '../components/ContactBand';
import { RevealBlock, RevealItem, RevealStagger } from '../components/MotionPrimitives';
import { ProductTile } from '../components/ProductTile';
import type { BreadcrumbItem } from '../utils/siteLogic';

interface ProductsOverviewPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

function readQueryParam(key: string): string {
  if (typeof window === 'undefined') return '';
  return new URLSearchParams(window.location.search).get(key) || '';
}

const CURATED_GROUPS = [
  { slug: 'all', label: 'Tất cả giải pháp' },
  { slug: 'he-thong-gat-mua', label: 'Hệ thống gạt mưa' },
  { slug: 'loc-khi-noi-that', label: 'Lọc khí khoang lái' },
  { slug: 'cham-soc-kinh-lai', label: 'Chăm sóc & Phục hồi kính' },
];

export function ProductsOverviewPage({ breadcrumbs, onNavigate }: ProductsOverviewPageProps) {
  const { categories, products, compareSlugs } = useBrandHub();
  const [selectedCategory, setSelectedCategory] = useState<string>(
    () => readQueryParam('danh-muc') || 'all'
  );
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialFilterKey>('all');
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
        material: selectedMaterial,
        query: searchQuery,
      }),
    [products, selectedCategory, selectedMaterial, searchQuery]
  );

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);
  const hasActiveFilter =
    selectedCategory !== 'all' || selectedMaterial !== 'all' || searchQuery.trim().length > 0;

  return (
    <div className="bg-[var(--trang)]">
      <section className="pb-16 pt-6 md:pb-24 md:pt-8">
        <div className="khung">
          <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />

          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end md:mt-12">
            <RevealBlock className="max-w-[680px]">
              <h1 className="mt-1">
                {activeCategoryObj ? activeCategoryObj.name : 'Bộ sản phẩm VINALSTAR'}
              </h1>
              <p className="mt-2 text-[16px] leading-[1.6] text-[var(--xam-chu)]">
                {activeCategoryObj
                  ? activeCategoryObj.shortDescription
                  : 'Chọn theo danh mục, so sánh nhanh thông số và tra đúng cỡ theo xe.'}
              </p>
            </RevealBlock>

            {/* Quick Vehicle Lookup CTA */}
            <div className="flex flex-wrap gap-3">
              <a
                href="/tra-cuu-xe"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/tra-cuu-xe');
                }}
                className="btn-primary px-5 text-[14.5px]"
              >
                <Car className="h-4 w-4" aria-hidden="true" />
                <span>Tra cứu theo dòng xe</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Thanh lọc đa chiều: Nhóm giải pháp + Công nghệ vật liệu + Tìm kiếm */}
          <div className="mt-10 space-y-4 border-y border-[var(--xam-nhat)] py-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Nhóm giải pháp">
                {CURATED_GROUPS.map((grp) => {
                  const active = selectedCategory === grp.slug;
                  return (
                    <button
                      key={grp.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleCategorySelect(grp.slug)}
                      className={`min-h-[40px] px-4 text-[14.5px] transition-colors duration-[180ms] ${
                        active
                          ? 'bg-[var(--den)] font-semibold text-white'
                          : 'bg-[var(--nen-nga)] font-normal text-[var(--den)] hover:bg-[#e4e6e8]'
                      }`}
                    >
                      {grp.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative sm:w-[240px]">
                  <SlidersHorizontal
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--xam)]"
                    aria-hidden="true"
                  />
                  <select
                    value={selectedMaterial}
                    onChange={(e) => setSelectedMaterial(e.target.value as MaterialFilterKey)}
                    aria-label="Lọc theo công nghệ vật liệu"
                    className="min-h-[42px] w-full border border-[#d6d9dd] bg-[var(--trang)] pl-9 pr-4 text-[14px] text-[var(--den)] outline-none transition-colors focus:border-[var(--den)]"
                  >
                    {MATERIAL_FILTERS.map((mf) => (
                      <option key={mf.key} value={mf.key}>
                        {mf.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative sm:w-[280px]">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--xam)]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tên, mã SKU (VN-GMTM, VN-TOK...)"
                    aria-label="Tìm kiếm sản phẩm VINALSTAR"
                    className="min-h-[42px] w-full border border-[#d6d9dd] bg-[var(--trang)] pl-10 pr-9 text-[14px] text-[var(--den)] outline-none transition-colors duration-[180ms] focus:border-[var(--den)]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Xóa từ khóa"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--xam)] hover:text-[var(--den)]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-[13.5px] text-[var(--xam-chu)]">
              <div className="flex flex-wrap items-center gap-4">
                <span>
                  Hiển thị <strong className="text-[var(--den)]">{filteredProducts.length}</strong>{' '}
                  / {products.length} sản phẩm
                </span>
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      handleCategorySelect('all');
                      setSelectedMaterial('all');
                      setSearchQuery('');
                    }}
                    className="font-semibold text-[var(--do)] underline underline-offset-4 hover:text-[var(--do-dam)]"
                  >
                    Đặt lại bộ lọc
                  </button>
                )}
              </div>

              <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--xam-chu)]">
                <GitCompareArrows className="h-4 w-4 text-[var(--do)]" aria-hidden="true" />
                <span>
                  Chọn nút <strong>So sánh</strong> trên 2–4 sản phẩm để đối chiếu thông số song song
                  {compareSlugs.length > 0 ? ` (đã chọn ${compareSlugs.length})` : ''}
                </span>
              </span>
            </div>
          </div>

          {/* Danh sách sản phẩm */}
          {filteredProducts.length > 0 ? (
            <RevealStagger
              key={`${selectedCategory}-${selectedMaterial}`}
              className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProducts.map((product) => (
                <RevealItem key={product.slug}>
                  <ProductTile product={product} onNavigate={onNavigate} headingLevel="h2" />
                </RevealItem>
              ))}
            </RevealStagger>
          ) : (
            <div className="mt-10 border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-8 md:p-12">
              <h2 className="text-[22px]">Không tìm thấy sản phẩm khớp điều kiện lọc</h2>
              <p className="mt-2 text-[15.5px] text-[var(--xam-chu)]">
                Bạn có thể đặt lại bộ lọc danh mục / vật liệu để xem trọn bộ sản phẩm VINALSTAR.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleCategorySelect('all');
                  setSelectedMaterial('all');
                  setSearchQuery('');
                }}
                className="btn-primary mt-5 px-6 text-[14.5px]"
              >
                Xem tất cả giải pháp
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Khối Dịch vụ & Hỗ trợ khách hàng đi kèm sản phẩm */}
      <section
        aria-labelledby="dich-vu-di-kem"
        className="border-t border-[#e6e8eb] bg-[var(--nen-nga)] py-12 md:py-16"
      >
        <div className="khung">
          <RevealStagger className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <RevealItem className="flex flex-col justify-between border border-[var(--xam-nhat)] bg-[var(--trang)] p-6">
              <div>
                <Headphones className="h-5 w-5 text-[var(--do)]" strokeWidth={1.75} aria-hidden="true" />
                <h2 id="dich-vu-di-kem" className="mt-3 text-[19px]">
                  Tra đúng cỡ theo đời xe
                </h2>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[var(--xam-chu)]">
                  Cỡ gạt mưa 14"–26" và mã lọc gió chuẩn theo từng dòng xe.
                </p>
              </div>
              <a
                href="/tra-cuu-xe"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/tra-cuu-xe');
                }}
                className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--do)] hover:underline"
              >
                <span>Mở Tra cứu xe</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </RevealItem>

            <RevealItem className="flex flex-col justify-between border border-[var(--xam-nhat)] bg-[var(--trang)] p-6">
              <div>
                <FileText className="h-5 w-5 text-[var(--do)]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-3 text-[19px]">Hướng dẫn tự lắp nhanh</h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[var(--xam-chu)]">
                  Hình ảnh trực quan từng bước giúp tự thay tại nhà trong vài phút.
                </p>
              </div>
              <a
                href="/kien-thuc"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/kien-thuc');
                }}
                className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--do)] hover:underline"
              >
                <span>Xem hướng dẫn</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </RevealItem>

            <RevealItem className="flex flex-col justify-between border border-[var(--xam-nhat)] bg-[var(--trang)] p-6">
              <div>
                <ShieldCheck className="h-5 w-5 text-[var(--do)]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-3 text-[19px]">Bảo hành &amp; Đổi trả</h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[var(--xam-chu)]">
                  Hỗ trợ kỹ thuật trực tiếp và đổi trả minh bạch từ VINAL AUTO.
                </p>
              </div>
              <a
                href="/ho-tro"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/ho-tro');
                }}
                className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--do)] hover:underline"
              >
                <span>Đến Hỗ trợ</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      <ContactBand
        title="Cần tra đúng kích thước gạt mưa hoặc lọc gió theo xe?"
        description="Gọi Hotline kỹ thuật 0964 277 628 đọc tên xe và đời xe để được tư vấn đúng quy cách sản phẩm."
        position="trang_san_pham"
        onNavigate={onNavigate}
      />
    </div>
  );
}
