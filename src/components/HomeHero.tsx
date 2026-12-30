import { MO_DAU } from '../data/cau-chuyen';
import { IMAGES } from '../data/images';
import { Anh } from './Anh';
import { scrollToId } from './ToiGian';

/** Màn mở đầu Trang chủ: cảnh đầu tiên của câu chuyện, chưa giới thiệu sản phẩm. */
export function HomeHero() {
  return (
    <section aria-labelledby="tieu-de-trang-chu" className="mo-dau">
      <Anh image={IMAGES.viral.heroRainDrive} eager sizes="100vw" className="mo-dau-anh" />
      <div aria-hidden="true" className="mo-dau-toi" />
      <div className="khung mo-dau-chu">
        <h1 id="tieu-de-trang-chu">
          {MO_DAU.tieu_de.map((line) => (
            <span key={line} className="block">
              {line}{' '}
            </span>
          ))}
        </h1>
        <p className="mt-4 max-w-[46ch] text-[18px] leading-[1.65] md:mt-5 md:text-[20px]">
          {MO_DAU.loi_dan}
        </p>
        <a
          href="#cau-chuyen"
          onClick={(e) => {
            e.preventDefault();
            scrollToId('cau-chuyen');
          }}
          className="mt-4 inline-flex min-h-[48px] items-center border-b-2 border-white text-[18px] font-semibold md:mt-6"
        >
          {MO_DAU.moi_doc}
        </a>
      </div>
    </section>
  );
}
