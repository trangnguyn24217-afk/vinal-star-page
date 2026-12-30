import { Check, ChevronRight, GitCompareArrows } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import type { Product } from '../data/products';
import { getProductPath, isPlaceholderValue } from '../utils/catalogueLogic';
import { Anh } from './Anh';
import { AddToCartShopeeButton } from './ShopeeCartModal';

/**
 * Khung ảnh sản phẩm dùng chung cho thẻ và hàng so le.
 */
export function ProductMedia({ product, sizes }: { product: Product; sizes: string }) {
  const isPhoto = product.kieu_the === 'anh' || product.kieu_the === 'anh-rong';
  const isLight = product.kieu_the === 'sang';

  return (
    <span
      className={`relative block aspect-[4/3] overflow-hidden ${
        isPhoto ? 'bg-[#181a1d]' : isLight ? 'nen-studio' : 'nen-studio-toi'
      }`}
    >
      {isPhoto ? (
        <Anh
          image={product.anh_dai_dien}
          sizes={sizes}
          className="media-zoom-hover h-full w-full object-cover object-center"
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center py-[6%]">
          <Anh
            image={product.anh_tach_nen}
            sizes={sizes}
            className={`media-zoom-hover bong-san-pham h-full w-auto object-contain ${
              product.slug === 'tay-o-kinh' ? '[rotate:14deg]' : ''
            }`}
          />
        </span>
      )}

      {product.san_pham_moi && (
        <span className="absolute left-0 top-4 bg-[var(--do)] px-3 py-1 text-[12px] font-semibold text-white">
          Mới
        </span>
      )}
    </span>
  );
}

interface ProductTileProps {
  product: Product;
  onNavigate: (path: string) => void;
  headingLevel?: 'h2' | 'h3';
}

/**
 * Thẻ sản phẩm ưu tiên hình ảnh lớn (70% diện tích thẻ) + thông tin ngắn gọn.
 */
export function ProductTile({ product, onNavigate, headingLevel = 'h3' }: ProductTileProps) {
  const { compareSlugs, toggleCompareProduct } = useBrandHub();
  const isComparing = compareSlugs.includes(product.slug);
  const path = getProductPath(product);
  const Heading = headingLevel;
  const categoryLabel = product.danh_muc_ten || 'Sản phẩm VINALSTAR';

  const handleDetail = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="group flex h-full flex-col border border-[var(--xam-nhat)] bg-[var(--trang)] transition-colors duration-[180ms] hover:border-[var(--den)]">
      <a href={path} onClick={handleDetail} className="block">
        <ProductMedia product={product} sizes="(max-width: 768px) 100vw, 550px" />
      </a>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--xam)]">
            <span>{categoryLabel}</span>
            {!isPlaceholderValue(product.ma) && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[11.5px] font-semibold text-[var(--xam-chu)]">
                  {product.ma}
                </span>
              </>
            )}
          </div>
          <Heading className="mt-1.5 text-[19px] leading-[1.3] md:text-[21px]">
            <a
              href={path}
              onClick={handleDetail}
              className="transition-colors duration-[180ms] hover:text-[var(--do)]"
            >
              {product.ten_nhom}
            </a>
          </Heading>
          <p className="mt-1.5 line-clamp-2 text-[14.5px] leading-[1.5] text-[var(--xam-chu)]">
            {product.cau_ngan}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <a
              href={path}
              onClick={handleDetail}
              className="inline-flex items-center gap-1 text-[14.5px] font-medium text-[var(--den)] underline underline-offset-4 transition-colors duration-[180ms] hover:text-[var(--do)]"
            >
              <span>Tìm hiểu về giải pháp</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => toggleCompareProduct(product.slug)}
              aria-pressed={isComparing}
              className={`inline-flex min-h-[34px] items-center gap-1.5 border px-2.5 text-[13px] font-medium transition-colors duration-[180ms] ${
                isComparing
                  ? 'border-[var(--do)] bg-[var(--do)] text-white'
                  : 'border-[var(--xam-nhat)] bg-[var(--trang)] text-[var(--xam-chu)] hover:border-[var(--den)] hover:text-[var(--den)]'
              }`}
            >
              {isComparing ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isComparing ? 'Đang so sánh' : 'So sánh'}</span>
            </button>
          </div>
        </div>

        <div className="mt-5 pt-1">
          <AddToCartShopeeButton
            item={{
              slug: product.slug,
              name: product.ten_dong,
              subtitle: product.cau_ngan,
              sku: product.ma,
              image: product.anh_tach_nen,
              position: `card_${product.slug}`,
            }}
            className="w-full sm:w-auto"
          />
        </div>
      </div>
    </article>
  );
}
