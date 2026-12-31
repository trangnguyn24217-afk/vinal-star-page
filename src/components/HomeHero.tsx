import { useCallback, useEffect, useRef } from 'react';
import { IMAGES } from '../data/images';
import { scrollToId } from './ToiGian';

interface HomeHeroProps {
  onNavigate: (path: string) => void;
}

const em = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Màn mở đầu Trang chủ: ba thế hệ bên chiếc xe nhà, nhìn qua một lớp kính mờ. Một đường gạt quét
 * từ phải sang trái thì thấy rõ mặt người. Chạy đúng một lần khi mở trang, bấm vào ảnh để xem lại.
 * Không có JavaScript, trình duyệt cũ hoặc khách tắt chuyển động: ảnh rõ sẵn.
 */
export function HomeHero({ onNavigate }: HomeHeroProps) {
  const khungRef = useRef<HTMLElement>(null);
  const maRef = useRef(0);

  const gat = useCallback(() => {
    const khung = khungRef.current;
    if (!khung) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof CSS === 'undefined' || !CSS.supports('mask-image', 'conic-gradient(red, blue)')) return;

    cancelAnimationFrame(maRef.current);
    const dat = (ria: number, mo: number) => {
      khung.style.setProperty('--ria', `${ria}deg`);
      khung.style.setProperty('--mo', String(mo));
    };
    const batDau = performance.now();
    const buoc = (now: number) => {
      const t = now - batDau;
      // Kính mờ dần 500 ms, dừng 450 ms, gạt một lượt 1250 ms
      if (t < 950) {
        dat(180, Math.min(1, t / 500));
      } else if (t < 2200) {
        dat(180 * (1 - em((t - 950) / 1250)), 1);
      } else {
        dat(0, 0);
        return;
      }
      maRef.current = requestAnimationFrame(buoc);
    };
    maRef.current = requestAnimationFrame(buoc);
  }, []);

  useEffect(() => {
    // Đợi ảnh tải xong rồi mới gạt, để khách không thấy kính mờ trên nền trống
    const anh = khungRef.current?.querySelector('img');
    let cho = 0;
    const chay = () => {
      cho = window.setTimeout(gat, 450);
    };
    if (!anh || anh.complete) chay();
    else anh.addEventListener('load', chay, { once: true });
    return () => {
      anh?.removeEventListener('load', chay);
      window.clearTimeout(cho);
      cancelAnimationFrame(maRef.current);
    };
  }, [gat]);

  const { ngang, doc } = IMAGES.moDau;

  return (
    <section
      ref={khungRef}
      aria-labelledby="tieu-de-trang-chu"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a, button')) return;
        gat();
      }}
      className="mo-dau surface-dark relative flex overflow-hidden bg-[#161617] text-white"
    >
      <picture>
        <source media="(max-width: 767px)" srcSet={doc.srcSet} sizes="100vw" />
        <img
          src={ngang.src}
          srcSet={ngang.srcSet}
          sizes="100vw"
          alt={ngang.alt}
          width={ngang.width}
          height={ngang.height}
          fetchPriority="high"
          className="mo-dau-anh"
        />
      </picture>
      <span aria-hidden="true" className="mo-dau-bong" />
      <span aria-hidden="true" className="kinh-mo" />
      <div className="khung relative z-[3] flex flex-col justify-end pb-7 pt-[60vw] md:pb-11 md:pt-24">
        <h1 id="tieu-de-trang-chu" className="mo-dau-chu">
          <span className="mo-dau-dan">Sống cùng với </span>
          <span className="mo-dau-ten">Vinal Star</span>
        </h1>
        <div className="mt-4 flex flex-col gap-x-12 gap-y-5 md:mt-7 md:flex-row md:items-end lg:gap-x-16">
          <p className="max-w-[31em] text-[18px] leading-[1.5] md:text-[21px]">
            <strong className="font-semibold">Chăm xe là chăm người ngồi trong xe.</strong> Gạt mưa,
            lọc gió điều hòa, kem tẩy ố và viên sủi rửa kính.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-2">
            <a
              href="/san-pham"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/san-pham');
              }}
              className="btn-primary px-7 text-[17px]"
            >
              Xem sản phẩm
            </a>
            <a
              href="#kham-xe"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('kham-xe');
              }}
              className="inline-flex min-h-[48px] items-center text-[17px] underline underline-offset-[6px] hover:decoration-2"
            >
              Khám xe
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
