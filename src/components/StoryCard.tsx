import { ChevronRight } from 'lucide-react';
import type { TrangCauChuyen } from '../data/trang-cau-chuyen';
import { danhDauAnhChuyen } from '../utils/chuyenCanh';
import { Anh } from './Anh';

interface StoryCardProps {
  story: TrangCauChuyen;
  onNavigate: (path: string) => void;
  /** 'lon' có thêm câu tóm tắt; 'vua' cho hàng hai thẻ; 'nho' cho hàng ba, bốn thẻ */
  size?: 'lon' | 'vua' | 'nho';
  headingLevel?: 'h2' | 'h3';
  /** Nền phần chữ; đặt trên mảng xám thì dùng 'suong' */
  nen?: 'thep' | 'suong';
}

/** Thẻ câu chuyện: ảnh đời sống ở trên, tên chuyện nằm trên nền xám nhạt, rê chuột thì chữ chuyển đỏ. */
export function StoryCard({
  story,
  onNavigate,
  size = 'nho',
  headingLevel: Heading = 'h2',
  nen = 'thep',
}: StoryCardProps) {
  const large = size === 'lon';
  const wide = size !== 'nho';
  const path = `/cau-chuyen/${story.slug}`;
  const image = story.anh_the ?? story.anh;
  return (
    <a
      href={path}
      onClick={(e) => {
        e.preventDefault();
        // Ảnh trên thẻ nở thành ảnh đầu trang câu chuyện
        danhDauAnhChuyen(e.currentTarget.querySelector('img'));
        onNavigate(path);
      }}
      className="the-anh group block"
    >
      <span className="block aspect-[16/9] overflow-hidden bg-[var(--nen-toi)]">
        <Anh
          image={image}
          decorative
          sizes={wide ? '(max-width: 768px) 100vw, 570px' : '(max-width: 640px) 100vw, 280px'}
          className="media-zoom-hover h-full w-full object-cover"
        />
      </span>
      <span className={`mang mang-${nen} block p-5 md:p-6`}>
        <span className="block text-[15px]">{story.nhom}</span>
        <Heading
          className={`mt-1 leading-[1.4] ${wide ? 'text-[21px] md:text-[23px]' : 'text-[19px] md:text-[20px]'}`}
        >
          {story.tieu_de}
          <ChevronRight
            className="mui-ten ml-1 inline-block h-[1em] w-[1em] align-[-0.14em]"
            strokeWidth={2}
            aria-hidden="true"
          />
        </Heading>
        {large && (
          <span className="mt-3 block text-[17px] leading-[1.65] text-[var(--xam-chu)]">
            {story.tom_tat}
          </span>
        )}
      </span>
    </a>
  );
}
