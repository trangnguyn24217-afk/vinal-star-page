import { IMAGES } from '../data/images';
import { Anh } from './Anh';
import { MaskImageReveal } from './MotionPrimitives';

const STORY_DOMAINS = [
  {
    title: 'Chọn đúng chuẩn đời xe',
    line: 'AI tư vấn đối chiếu hàng nghìn đời xe trong vài giây để lắp vào là vừa khít ngay.',
  },
  {
    title: 'Nhớ hộ lịch chăm xe',
    line: 'VINALSTAR App lưu bảo hành điện tử và khẽ nhắc bạn trước 10.000 km hay mùa mưa về.',
  },
  {
    title: 'Tối ưu cho đường Việt Nam',
    line: 'Dữ liệu nắng gắt, bụi mịn giúp tinh chỉnh lưỡi gạt êm và lớp lọc sâu hơn.',
  },
  {
    title: 'Kết nối kho và gara toàn quốc',
    line: 'Điều phối đủ cỡ gạt, mã lọc chính hãng để hàng luôn kịp trước cơn mưa.',
  },
];

/** Giới thiệu AI và ứng dụng VINALSTAR: một ảnh lớn và bốn ý ngắn. */
export function DigitalStorySection() {
  return (
    <section
      id="hanh-trinh-so-vinalstar"
      aria-labelledby="tieu-de-hanh-trinh-so"
      className="mang mang-than py-14 md:py-20"
    >
      <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
        <MaskImageReveal className="lg:col-span-6">
          <Anh
            image={IMAGES.viral.aiCompanionCockpit}
            sizes="(max-width: 1024px) 100vw, 560px"
            className="aspect-[4/3] w-full object-cover"
          />
        </MaskImageReveal>
        <div className="lg:col-span-6">
          <h2 id="tieu-de-hanh-trinh-so">AI và ứng dụng cùng chăm chiếc xe của bạn</h2>
          <dl className="mt-6 divide-y divide-[var(--xam-nhat)] border-t border-[var(--xam-nhat)]">
            {STORY_DOMAINS.map((item) => (
              <div key={item.title} className="py-4">
                <dt className="text-[18px] font-semibold">{item.title}</dt>
                <dd className="mt-1 text-[17px] leading-[1.65] text-[var(--xam-chu)]">
                  {item.line}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
