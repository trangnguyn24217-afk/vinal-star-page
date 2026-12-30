import { GIAI_PHAP } from '../data/giai-phap';
import { mauSanPham } from '../data/mau-san-pham';
import type { Product } from '../data/products';
import { getProductPath } from '../utils/catalogueLogic';
import { Anh } from './Anh';
import { keepCodesTogether } from './ToiGian';

/** Mảng màu lớn cho một sản phẩm: tên, việc nó làm, con số dễ nhớ và chính món hàng. */
export function OSanPham({
  product,
  onNavigate,
}: {
  product: Product;
  onNavigate: (path: string) => void;
}) {
  const giai = GIAI_PHAP[product.slug];
  const path = getProductPath(product);
  return (
    <a
      href={path}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(path);
      }}
      style={{ backgroundColor: mauSanPham(product.slug) }}
      className="o-san-pham group relative flex flex-col overflow-hidden text-[#161617]"
    >
      <span className="relative z-[1] flex items-start justify-between gap-6 px-5 pt-6 md:px-10 md:pt-9">
        <h3 className="text-[27px] leading-[1.15] tracking-[-0.02em] md:text-[36px]">
          {keepCodesTogether(product.ten_nhom)}
        </h3>
        <span className="shrink-0 text-right">
          <span className="block whitespace-nowrap text-[27px] font-semibold leading-[1.15] tracking-[-0.02em] tabular-nums md:text-[36px]">
            {giai.so}
          </span>
          <span className="ml-auto mt-1 block max-w-[19ch] text-balance text-[15px] leading-[1.35] md:text-[16px]">
            {giai.so_nghia}
          </span>
        </span>
      </span>
      <Anh
        image={giai.anh}
        decorative
        sizes="(max-width: 768px) 100vw, 50vw"
        className="absolute inset-x-0 bottom-0 h-[78%] w-full object-cover object-bottom"
      />
      <span className="relative z-[1] mt-auto flex min-h-[44px] items-center self-end px-5 pb-4 text-[17px] underline decoration-1 underline-offset-[6px] group-hover:decoration-2 md:px-10 md:pb-7">
        Xem thông số
      </span>
    </a>
  );
}
