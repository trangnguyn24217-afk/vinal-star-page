import { useState } from 'react';
import { ArrowRight, GitCompareArrows, Trash2, X } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import { buildComparisonMatrix } from '../utils/productCompareLogic';
import { getProductPath } from '../utils/catalogueLogic';
import { trackEvent } from '../utils/tracking';
import { ProductCutout } from './ToiGian';
import { AddToCartShopeeButton } from './ShopeeCartModal';

interface ProductCompareBarProps {
  onNavigate: (path: string) => void;
}

/**
 * Thanh so sánh sản phẩm nổi ở cuối màn hình + Bảng đối chiếu thông số kỹ thuật song song.
 */
export function ProductCompareBar({ onNavigate }: ProductCompareBarProps) {
  const { products, compareSlugs, toggleCompareProduct, clearCompare } = useBrandHub();
  const [modalOpen, setModalOpen] = useState(false);

  const selectedProducts = compareSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (selectedProducts.length === 0) return null;

  const matrix = buildComparisonMatrix(selectedProducts);

  const handleOpenModal = () => {
    setModalOpen(true);
    trackEvent('product_compare', {
      so_luong: selectedProducts.length,
      slugs: selectedProducts.map((p) => p.slug).join(','),
    });
  };

  return (
    <>
      <div
        role="region"
        aria-label="Thanh so sánh sản phẩm VINALSTAR"
        className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[var(--do)] bg-[#202124] text-white shadow-2xl"
      >
        <div className="khung flex flex-col gap-3 py-3.5 md:flex-row md:items-center md:justify-between md:pr-20">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 text-[15px] font-bold text-[#ef5362]">
              <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
              <span>So sánh ({selectedProducts.length}/4)</span>
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {selectedProducts.map((p) => (
                <span
                  key={p.slug}
                  className="inline-flex items-center gap-2 border border-white/20 bg-white/10 px-2.5 py-1 text-[15px] font-medium text-white"
                >
                  <span className="max-w-[160px] truncate">{p.ten_nhom}</span>
                  <button
                    type="button"
                    onClick={() => toggleCompareProduct(p.slug)}
                    aria-label={`Bỏ ${p.ten_nhom} khỏi so sánh`}
                    className="text-white/70 transition-colors hover:text-[#ef5362]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-white/25 px-3.5 text-[15px] font-medium text-white/85 transition-colors hover:border-white hover:text-white"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Xóa tất cả</span>
            </button>
            <button
              type="button"
              onClick={handleOpenModal}
              disabled={selectedProducts.length < 2}
              className="inline-flex min-h-[40px] items-center gap-2 bg-[var(--do)] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--do-dam)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>
                {selectedProducts.length < 2
                  ? 'Chọn thêm 1 sản phẩm để so sánh'
                  : `So sánh ${selectedProducts.length} sản phẩm`}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal bảng so sánh song song */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 md:p-8"
        >
          <div className="flex max-h-[90vh] w-full max-w-[1200px] flex-col border border-[var(--xam-nhat)] bg-[var(--trang)] text-[var(--den)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--xam-nhat)] px-6 py-4">
              <div>
                <h2 id="compare-modal-title" className="mt-0.5 text-[22px] font-bold">
                  So sánh thông số sản phẩm ({selectedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Đóng bảng so sánh"
                className="inline-flex h-10 w-10 items-center justify-center border border-[var(--xam-nhat)] text-[var(--den)] transition-colors hover:bg-[var(--den)] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-[var(--den)] align-top">
                      <th className="w-[210px] py-4 pr-4 text-[15px] font-bold text-[var(--xam-chu)]">
                        Tiêu chí
                      </th>
                      {selectedProducts.map((p) => (
                        <th key={p.slug} className="min-w-[220px] border-l border-[var(--xam-nhat)] px-4 pb-5 pt-2">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[15px] font-bold text-[var(--do)]">
                              {p.ma}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleCompareProduct(p.slug)}
                              aria-label={`Xóa ${p.ten_nhom}`}
                              className="text-[var(--xam)] hover:text-[var(--do)]"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-2 w-[120px]">
                            <ProductCutout product={p} sizes="120px" />
                          </div>
                          <a
                            href={getProductPath(p)}
                            onClick={(e) => {
                              e.preventDefault();
                              setModalOpen(false);
                              onNavigate(getProductPath(p));
                            }}
                            className="mt-3 block text-[16px] font-bold text-[var(--den)] hover:text-[var(--do)]"
                          >
                            {p.ten_dong}
                          </a>
                          <div className="mt-3">
                            <AddToCartShopeeButton
                              item={{
                                slug: p.slug,
                                name: p.ten_dong,
                                subtitle: p.cau_ngan,
                                sku: p.ma,
                                image: p.anh_tach_nen,
                                position: `compare_${p.slug}`,
                              }}
                              className="w-full justify-center text-[15px]"
                            />
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--xam-nhat)]">
                    {matrix.map((row) => (
                      <tr key={row.label} className="align-top">
                        <th
                          scope="row"
                          className="bg-[var(--nen-nga)] px-3 py-3.5 text-[14px] font-semibold text-[var(--den)]"
                        >
                          {row.label}
                        </th>
                        {row.values.map((val, idx) => (
                          <td
                            key={`${row.label}-${idx}`}
                            className="border-l border-[var(--xam-nhat)] px-4 py-3.5 text-[14px] leading-[1.6] text-[var(--xam-chu)]"
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--xam-nhat)] bg-[var(--nen-nga)] px-6 py-3.5">
              <p className="text-[15px] text-[var(--xam-chu)]">
                Cần chọn đúng cỡ theo xe? Gửi tên xe và đời xe để được tư vấn.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="/lien-he"
                  onClick={(e) => {
                    e.preventDefault();
                    setModalOpen(false);
                    onNavigate('/lien-he');
                  }}
                  className="btn-outline px-4 text-[14px]"
                >
                  Hỏi đúng cỡ
                </a>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-primary px-5 text-[14px]"
                >
                  Đóng bảng so sánh
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
