import { IMAGES } from '../data/images';
import { Anh } from './Anh';
import { scrollToId } from './ToiGian';

interface HomeHeroProps {
  onNavigate: (path: string) => void;
}

/** Màn mở đầu Trang chủ: một cảnh trên đường tràn hết màn hình, lời dẫn và hai lối đi. */
export function HomeHero({ onNavigate }: HomeHeroProps) {
  return (
    <section
      aria-labelledby="tieu-de-trang-chu"
      className="mo-dau surface-dark relative flex items-end overflow-hidden bg-[#0d0e10] text-white"
    >
      <Anh
        image={IMAGES.viral.heroRainDrive}
        eager
        decorative
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span aria-hidden="true" className="mo-dau-bong absolute inset-0" />

      <div className="khung relative pb-10 pt-40 md:pb-16">
        <p className="max-w-[34ch] text-[19px] leading-[1.5] md:text-[24px]">
          Chín giờ tối, trời còn mưa. Bạn chỉ muốn nhìn rõ đường để về nhà.
        </p>
        <h1 id="tieu-de-trang-chu" className="mo-dau-chu mt-4 md:mt-5">
          Kính trong. <span className="whitespace-nowrap">Xe thoáng.</span>
        </h1>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row md:mt-9">
          <a
            href="#chuyen-gi"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('chuyen-gi');
            }}
            className="btn-primary px-7 text-[17px]"
          >
            Xe tôi đang gặp chuyện
          </a>
          <a
            href="/san-pham"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/san-pham');
            }}
            className="btn-outline px-7 text-[17px] [--do:#ffffff] [--tren-do:#1c1c1e]"
          >
            Xem sản phẩm
          </a>
        </div>
      </div>
    </section>
  );
}
