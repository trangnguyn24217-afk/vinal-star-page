import type { Product } from '../data/products';
import { getProductPath } from '../utils/catalogueLogic';
import { LienKet } from './LienKet';
import { RevealItem, RevealStagger } from './MotionPrimitives';
import { ProductMedia } from './ProductTile';
import { AddToCartShopeeButton } from './ShopeeCartModal';

interface ProductRowProps {
  product: Product;
  /** Đảo ảnh sang phải trên màn hình lớn để các hàng so le nhau */
  reverse?: boolean;
  position: string;
  onNavigate: (path: string) => void;
}

/** Hàng sản phẩm: nửa ảnh, nửa chữ, có link chi tiết và nút sang trang riêng. */
export function ProductRow({ product, reverse = false, position, onNavigate }: ProductRowProps) {
  const path = getProductPath(product);

  return (
    <RevealStagger className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-8">
      <RevealItem className={reverse ? 'md:order-2' : ''}>
        <a
          href={path}
          tabIndex={-1}
          aria-hidden="true"
          onClick={(e) => {
            e.preventDefault();
            onNavigate(path);
          }}
          className="group block"
        >
          <ProductMedia product={product} sizes="(max-width: 768px) 100vw, 550px" />
        </a>
      </RevealItem>
      <RevealItem>
        <h2 className="text-[26px] leading-[1.25] md:text-[32px]">{product.ten_nhom}</h2>
        <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.6] md:mt-6">{product.cau_ngan}</p>
        <LienKet href={path} onNavigate={onNavigate} className="mt-4 underline underline-offset-4">
          Tìm hiểu về giải pháp
        </LienKet>
        <div className="mt-6">
          <AddToCartShopeeButton
            item={{
              slug: product.slug,
              name: product.ten_dong,
              subtitle: product.cau_ngan,
              sku: product.ma,
              image: product.anh_tach_nen,
              position,
            }}
          />
        </div>
      </RevealItem>
    </RevealStagger>
  );
}
