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

/** Một hàng sản phẩm: cảnh trên xe, tên sản phẩm, con số dễ nhớ, cách giải quyết, rồi tới nút mua. */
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
    <article className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-10 lg:gap-16">
      <a
        href={path}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(path);
        }}
        tabIndex={-1}
        aria-hidden="true"
        className={`nen-studio group block aspect-[4/3] overflow-hidden md:col-span-6 lg:col-span-7 ${
          imageRight ? 'md:order-2' : ''
        }`}
      >
        <Anh
          image={image}
          decorative
          sizes="(max-width: 768px) 100vw, 660px"
          className={`media-zoom-hover h-full w-full ${
            image.fit === 'contain' ? 'object-contain p-4 mix-blend-multiply' : 'object-cover'
          }`}
        />
      </a>
      <div className="md:col-span-6 lg:col-span-5">
        {solution && (
          <p className="text-[19px] leading-[1.6] md:text-[21px]">{solution.canh}</p>
        )}
        <Heading className="mt-5 text-[24px] leading-[1.35] md:text-[28px]">
          {keepCodesTogether(product.ten_nhom)}
        </Heading>
        {solution && (
          <p className="mt-3 flex flex-wrap items-baseline gap-x-3">
            <span className="whitespace-nowrap text-[34px] font-bold leading-[1.2] text-[var(--do)] md:text-[42px]">
              {solution.so}
            </span>
            <span className="text-[16px] leading-[1.5]">{solution.so_nghia}</span>
          </p>
        )}
        <p className="mt-3 text-[17px] leading-[1.65] text-[var(--xam-chu)]">
          {keepCodesTogether(solution?.chu ?? product.mo_ta_ngan)}
        </p>
        <AddToCartShopeeButton
          className="mt-5"
          item={{
            slug: product.slug,
            name: product.ten_dong,
            subtitle: product.cau_ngan,
            sku: product.ma,
            image: product.anh_tach_nen,
            position: `${position}_${product.slug}`,
          }}
        />
        <div className="mt-2 flex flex-wrap gap-x-7">
          <LienKet href={path} onNavigate={onNavigate}>
            Xem thông số
          </LienKet>
          {storyPath && (
            <LienKet href={storyPath} onNavigate={onNavigate}>
              Đọc câu chuyện
            </LienKet>
          )}
        </div>
        {children}
      </div>
    </article>
  );
}
