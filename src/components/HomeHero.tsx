import { Pause, Play } from 'lucide-react';
import { IMAGES } from '../data/images';
import { useCanhKinh } from './kinh/dung-kinh';
import { scrollToId } from './ToiGian';

interface HomeHeroProps {
  onNavigate: (path: string) => void;
}

/**
 * Màn mở đầu Trang chủ: nhìn qua kính lái trong mưa đêm. Mưa làm nhòe đèn, gạt mưa quét qua thì
 * phố hiện rõ. Chạm vào kính là gạt thêm một lượt. Máy yếu, máy cũ thì xem ảnh tĩnh cùng cảnh.
 */
export function HomeHero({ onNavigate }: HomeHeroProps) {
  const { canvasRef, canhRef, sanSang, tamDung, doiTamDung } = useCanhKinh('mua');
  const ngang = IMAGES.kinhMuaDem;
  const doc = IMAGES.kinhMuaDemDoc;

  return (
    <section
      aria-labelledby="tieu-de-trang-chu"
      className="mo-dau surface-dark relative flex items-end overflow-hidden bg-[#0d0e10] text-white"
    >
      <picture>
        <source media="(max-width: 767px)" srcSet={doc.srcSet} sizes="100vw" />
        <img
          src={ngang.src}
          srcSet={ngang.srcSet}
          sizes="100vw"
          alt=""
          width={ngang.width}
          height={ngang.height}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        onClick={() => canhRef.current?.gat()}
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
          sanSang ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <span aria-hidden="true" className="mo-dau-bong pointer-events-none absolute inset-0" />

      <div className="khung pointer-events-none relative pb-10 pt-40 md:pb-16">
        <p className="max-w-[34ch] text-[19px] leading-[1.5] md:text-[24px]">
          Chín giờ tối, trời còn mưa. Bạn chỉ muốn nhìn rõ đường để về nhà.
        </p>
        <h1 id="tieu-de-trang-chu" className="mo-dau-chu mt-4 md:mt-5">
          Kính trong. <span className="whitespace-nowrap">Xe thoáng.</span>
        </h1>
        <div className="pointer-events-auto mt-7 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-9">
          <a
            href="#kham-xe"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('kham-xe');
            }}
            className="btn-primary px-7 text-[17px]"
          >
            Khám xe trong một phút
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

      {sanSang && (
        <button
          type="button"
          onClick={doiTamDung}
          aria-label={tamDung ? 'Chạy tiếp cảnh mưa' : 'Dừng cảnh mưa'}
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center text-white/80 transition-colors duration-[180ms] hover:text-white md:right-5 md:top-5"
        >
          {tamDung ? (
            <Play className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Pause className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      )}
    </section>
  );
}
