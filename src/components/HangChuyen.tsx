import type { ImageEntry } from '../data/images';
import { danhDauAnhChuyen } from '../utils/chuyenCanh';
import { Anh } from './Anh';

/** Một hàng trong danh sách: nhóm bên trái, tên bài ở giữa, ảnh nhỏ bên phải. */
export function HangChuyen({
  href,
  nhom,
  tieuDe,
  anh,
  onNavigate,
}: {
  href: string;
  nhom: string;
  tieuDe: string;
  anh: ImageEntry;
  onNavigate: (path: string) => void;
}) {
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        danhDauAnhChuyen(e.currentTarget.querySelector('img'));
        onNavigate(href);
      }}
      className="hang-chuyen group"
    >
      <span className="hidden text-[16px] text-[var(--xam-chu)] md:block">{nhom}</span>
      <h3 className="text-[21px] leading-[1.3] underline decoration-transparent decoration-1 underline-offset-[6px] transition-colors duration-[180ms] group-hover:decoration-current md:text-[30px] md:tracking-[-0.02em]">
        {tieuDe}
      </h3>
      <span className="nen-studio block aspect-[4/3] overflow-hidden">
        <Anh
          image={anh}
          decorative
          sizes="176px"
          className={`h-full w-full ${anh.fit === 'contain' ? 'object-contain p-2' : 'object-cover'}`}
        />
      </span>
    </a>
  );
}
