import type { CauChuyen } from '../data/cau-chuyen';
import { Anh } from './Anh';
import { LienKet } from './LienKet';
import { MaskImageReveal } from './MotionPrimitives';

/** Câu chuyện sản phẩm: tình huống trên xe, vì sao xảy ra, sản phẩm giải quyết thế nào. */
export function ProductStory({
  story,
  fullPath,
  onNavigate,
}: {
  story: CauChuyen;
  fullPath?: string;
  onNavigate: (path: string) => void;
}) {
  return (
    <section
      id="cau-chuyen"
      aria-labelledby="tieu-de-cau-chuyen"
      className="cho-neo mang mang-thep nhip"
    >
      <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <MaskImageReveal className="lg:sticky lg:top-[148px]">
            <Anh
              image={story.anh}
              decorative
              sizes="(max-width: 1024px) 100vw, 480px"
              className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
            />
          </MaskImageReveal>
        </div>

        <div className="max-w-[62ch] lg:col-span-7">
          <h2 id="tieu-de-cau-chuyen">{story.tieu_de}</h2>
          <p className="mt-5 text-[19px] leading-[1.65] md:text-[21px]">{story.tinh_huong}</p>

          <h3 className="mt-10 text-[20px]">Vì sao lại như vậy</h3>
          <p className="mt-2 text-[17px] leading-[1.75] text-[var(--xam-chu)]">{story.van_de}</p>

          <h3 className="mt-8 text-[20px]">Cách giải quyết</h3>
          <p className="mt-2 text-[17px] leading-[1.75] text-[var(--xam-chu)]">{story.giai_phap}</p>

          <p className="mt-10 border-t border-[var(--xam-nhat)] pt-7 text-[19px] font-semibold leading-[1.6] md:text-[21px]">
            {story.ket}
          </p>
          {story.luu_y && (
            <p className="mt-4 text-[16px] leading-[1.7] text-[var(--xam-chu)]">
              <span className="font-semibold text-[var(--den)]">Lưu ý:</span> {story.luu_y}
            </p>
          )}
          {fullPath && (
            <LienKet href={fullPath} onNavigate={onNavigate} className="mt-4">
              Đọc trọn câu chuyện
            </LienKet>
          )}
        </div>
      </div>
    </section>
  );
}
