import type { ReactNode } from 'react';
import { GIAI_PHAP } from '../data/giai-phap';
import type { Product } from '../data/products';
import { getStoryPathByProduct } from '../data/trang-cau-chuyen';
import { getProductPath } from '../utils/catalogueLogic';
import { Anh } from './Anh';
import { LienKet } from './LienKet';
import { AddToCartShopeeButton } from './ShopeeCartModal';
import { keepCodesTogether } from './ToiGian';

interface SolutionRowProps {
  product: Product;
  /** Ảnh nằm bên phải */
  imageRight: boolean;
  position: string;
  onNavigate: (path: string) => void;
  headingLevel?: 'h2' | 'h3';
  children?: ReactNode;
}

/** Một hàng giải pháp: ảnh một nửa, chữ một nửa, đổi bên xen kẽ. */
export function SolutionRow({
  product,
  imageRight,
  position,
  onNavigate,
  headingLevel: Heading = 'h3',
  children,
}: SolutionRowProps) {
  const solution = GIAI_PHAP[product.slug];
  const image = solution?.anh ?? product.anh_dai_dien;
  const path = getProductPath(product);
  const storyPath = getStoryPathByProduct(product.slug);

  return (
    <article className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
      <a
        href={path}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(path);
        }}
        tabIndex={-1}
        aria-hidden="true"
        className={`nen-studio group block aspect-[16/9] self-start overflow-hidden ${imageRight ? 'md:order-2' : ''}`}
      >
        <Anh
          image={image}
          decorative
          sizes="(max-width: 768px) 100vw, 568px"
          className={`media-zoom-hover h-full w-full ${
            image.fit === 'contain' ? 'object-contain p-4 mix-blend-multiply' : 'object-cover'
          }`}
        />
      </a>
      <div>
        <Heading className="text-[26px] leading-[1.35] md:text-[32px]">
          {keepCodesTogether(product.ten_nhom)}
        </Heading>
        <p className="mt-4 text-[17px] leading-[1.65] md:mt-6">
          {solution?.chu ?? product.mo_ta_ngan}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-8">
          <LienKet href={path} onNavigate={onNavigate} className="gach-chan">
            Tìm hiểu về giải pháp
          </LienKet>
          {storyPath && (
            <LienKet href={storyPath} onNavigate={onNavigate} className="gach-chan">
              Đọc câu chuyện
            </LienKet>
          )}
        </div>
        <AddToCartShopeeButton
          className="mt-4"
          item={{
            slug: product.slug,
            name: product.ten_dong,
            subtitle: product.cau_ngan,
            sku: product.ma,
            image: product.anh_tach_nen,
            position: `${position}_${product.slug}`,
          }}
        />
        {children}
      </div>
    </article>
  );
}
