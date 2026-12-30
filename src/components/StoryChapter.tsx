import type { Chuong } from '../data/cau-chuyen';
import { getStoryPathByProduct } from '../data/trang-cau-chuyen';
import { Anh } from './Anh';
import { LienKet } from './LienKet';
import { MaskImageReveal } from './MotionPrimitives';
import { cutoutFit } from './ToiGian';

interface StoryChapterProps {
  chapter: Chuong;
  imageRight: boolean;
  onNavigate: (path: string) => void;
}

/** Một chương trong ngày: chuyện xảy ra, vì sao, món đồ giải quyết, rồi câu kết. */
export function StoryChapter({ chapter, imageRight, onNavigate }: StoryChapterProps) {
  const { san_pham: product } = chapter;
  const storyPath = getStoryPathByProduct(chapter.slug);
  return (
    <li className={`mang mang-${chapter.mang} pb-16 lg:py-24`}>
      <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-7 ${imageRight ? 'lg:order-2' : ''}`}>
          <MaskImageReveal className="vuot-mep-dien-thoai lg:sticky lg:top-[112px]">
            <Anh
              image={chapter.anh}
              decorative
              sizes="(max-width: 1024px) 100vw, 740px"
              className={`aspect-[4/3] w-full object-cover lg:aspect-[8/7] ${chapter.vi_tri_anh ?? ''}`}
            />
          </MaskImageReveal>
        </div>

        <div className="max-w-[60ch] lg:col-span-5 lg:self-center">
          <p className="text-[18px] font-semibold text-[var(--do)]">{chapter.gio}</p>
          <h2 className="mt-1.5">{chapter.tieu_de}</h2>
          {chapter.ke.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-[18px] leading-[1.75]">
              {paragraph}
            </p>
          ))}

          <div className="mt-8 grid grid-cols-[84px_minmax(0,1fr)] gap-5 border-t border-[var(--xam-nhat)] pt-7">
            <span
              className="nen-studio block aspect-square self-start overflow-hidden"
              aria-hidden="true"
            >
              <Anh
                image={product.anh}
                decorative
                sizes="84px"
                className={`h-full w-full ${cutoutFit(product.anh.src)}`}
              />
            </span>
            <div>
              <h3 className="text-[18px]">{product.ten}</h3>
              <p className="mt-1 text-[16px] leading-[1.65] text-[var(--xam-chu)]">
                {product.loi_giai}
              </p>
              <LienKet href={`/san-pham/${chapter.slug}`} onNavigate={onNavigate} className="mt-1">
                Xem sản phẩm
              </LienKet>
            </div>
          </div>

          <p className="mt-7 text-[19px] font-semibold leading-[1.6] md:text-[20px]">
            {chapter.ket}
          </p>
          {storyPath && (
            <LienKet href={storyPath} onNavigate={onNavigate} className="mt-2">
              Đọc trọn câu chuyện
            </LienKet>
          )}
        </div>
      </div>
    </li>
  );
}
