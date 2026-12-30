import { ChevronRight } from 'lucide-react';
import type { TrangCauChuyen } from '../data/trang-cau-chuyen';
import { Anh } from './Anh';

interface StoryCardProps {
  story: TrangCauChuyen;
  onNavigate: (path: string) => void;
  /** Thẻ lớn ở hàng đầu có thêm câu tóm tắt */
  large?: boolean;
}

/** Thẻ câu chuyện: ảnh đời sống ở trên, tên chuyện nằm trên mảng màu riêng của chuyện đó. */
export function StoryCard({ story, onNavigate, large = false }: StoryCardProps) {
  const path = `/cau-chuyen/${story.slug}`;
  const image = story.anh_the ?? story.anh;
  return (
    <a
      href={path}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(path);
      }}
      className="the-anh group flex h-full flex-col"
    >
      <span className="block aspect-[16/9] overflow-hidden bg-[var(--nen-toi)]">
        <Anh
          image={image}
          decorative
          sizes={large ? '(max-width: 768px) 100vw, 570px' : '(max-width: 640px) 100vw, 280px'}
          className="media-zoom-hover h-full w-full object-cover"
        />
      </span>
      <span
        className={`mang mang-${story.mang} block flex-1 ${large ? 'p-6 md:p-8' : 'p-5 md:p-6'}`}
      >
        <span className="block text-[15px] text-[var(--xam-chu)]">{story.nhom}</span>
        <h2 className={`mt-1 ${large ? 'text-[24px] md:text-[28px]' : 'text-[20px]'}`}>
          {story.tieu_de}
          <ChevronRight
            className="mui-ten ml-1 inline-block h-[1em] w-[1em] align-[-0.14em]"
            strokeWidth={2}
            aria-hidden="true"
          />
        </h2>
        {large && (
          <span className="mt-3 block text-[17px] leading-[1.65] text-[var(--xam-chu)]">
            {story.tom_tat}
          </span>
        )}
      </span>
    </a>
  );
}
