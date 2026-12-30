import { ChevronRight } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import type { Product } from '../data/products';
import { getProductPath, isPlaceholderValue } from '../utils/catalogueLogic';
import { useShopeeCart } from './ShopeeCartModal';
import { ProductCutout, keepCodesTogether } from './ToiGian';

interface ProductTileProps {
  product: Product;
  onNavigate: (path: string) => void;
  headingLevel?: 'h2' | 'h3';
  /** Hiện ô chọn để so sánh thông số */
  withCompare?: boolean;
}

/** Thẻ sản phẩm: ảnh tách nền, tên, một câu mô tả, mã và hai lối đi tiếp. */
export function ProductTile({
  product,
  onNavigate,
  headingLevel = 'h3',
  withCompare = false,
}: ProductTileProps) {
  const { compareSlugs, toggleCompareProduct } = useBrandHub();
  const { openShopeeModal } = useShopeeCart();
  const path = getProductPath(product);
  const Heading = headingLevel;

  const goDetail = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="flex h-full flex-col">
      <a href={path} onClick={goDetail} className="the-anh group block">
        <ProductCutout product={product} sizes="(max-width: 768px) 100vw, 380px" showNew />
        <Heading className="mt-5 text-[21px] leading-[1.35] md:text-[23px]">{keepCodesTogether(product.ten_nhom)}</Heading>
      </a>
      <p className="mt-2 text-[16px] leading-[1.6] text-[var(--xam-chu)]">{keepCodesTogether(product.cau_ngan)}</p>
      {!isPlaceholderValue(product.ma) && (
        <p className="mt-1 text-[15px] text-[var(--xam)]">Mã {product.ma}</p>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-x-7 pt-3">
        <a href={path} onClick={goDetail} className="lien-ket">
          <span>Xem chi tiết</span>
          <ChevronRight className="mui-ten h-[1.15em] w-[1.15em]" strokeWidth={1.75} aria-hidden="true" />
        </a>
        <button
          type="button"
          className="lien-ket"
          onClick={() =>
            openShopeeModal({
              slug: product.slug,
              name: product.ten_dong,
              subtitle: product.cau_ngan,
              sku: product.ma,
              image: product.anh_tach_nen,
              position: `card_${product.slug}`,
            })
          }
        >
          Mua trên Shopee
        </button>
      </div>
      {withCompare && (
        <label className="mt-1 inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 self-start text-[15px] text-[var(--xam-chu)]">
          <input
            type="checkbox"
            checked={compareSlugs.includes(product.slug)}
            onChange={() => toggleCompareProduct(product.slug)}
            className="h-[18px] w-[18px] accent-[var(--do)]"
          />
          So sánh thông số
        </label>
      )}
    </article>
  );
}
