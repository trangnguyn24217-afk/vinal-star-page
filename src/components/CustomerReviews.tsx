import { config } from '../config';
import { RevealItem, RevealStagger, SectionHeading } from './MotionPrimitives';

/** Đánh giá thật của khách, lấy từ config.DANH_GIA_KHACH. Chưa có đánh giá nào thì tự ẩn. */
export function CustomerReviews({ productSlug }: { productSlug?: string }) {
  const reviews = config.DANH_GIA_KHACH.filter(
    (r) => r.noi_dung.trim() && (!productSlug || r.san_pham === productSlug)
  ).slice(0, 6);
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="danh-gia" className="mang mang-dam nhip">
      <div className="khung">
        <SectionHeading id="danh-gia" title="Khách đã dùng nói gì" />
        <RevealStagger className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <RevealItem key={r.noi_dung}>
              <figure>
                <blockquote className="text-[18px] leading-[1.7]">“{r.noi_dung}”</blockquote>
                <figcaption className="mt-4 text-[15px] text-[var(--xam-chu)]">
                  {r.nguoi}, đánh giá trên {r.nguon}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
