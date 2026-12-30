import { useCallback, useEffect, useRef } from 'react';
import { IMAGES } from '../data/images';
import { scrollToId } from './ToiGian';

interface HomeHeroProps {
  onNavigate: (path: string) => void;
}

/** Góc của lưỡi gạt trong ảnh so với phương thẳng đứng, và góc quét xa nhất về bên trái. */
const GOC_NGHI = 34;
const GOC_XA = -66;

const em = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Màn mở đầu Trang chủ: dòng chữ nằm sau một lớp kính mờ, chiếc AeroGlide thật quét qua một lượt
 * thì chữ rõ lại. Chạy đúng một lần khi mở trang; khách bấm vào mảng đỏ để gạt thêm.
 * Không có JavaScript, trình duyệt cũ hoặc khách tắt chuyển động: chữ rõ sẵn, cần gạt đứng yên.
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
    const dat = (goc: number, xa: number, mo: number) => {
      khung.style.setProperty('--quay', `${goc - GOC_NGHI}deg`);
      khung.style.setProperty('--ria', `${xa + 90}deg`);
      khung.style.setProperty('--mo', String(mo));
    };
    const batDau = performance.now();
    const buoc = (now: number) => {
      const t = now - batDau;
      // Kính mờ dần 500 ms, chờ 350 ms, gạt sang trái 850 ms, về chỗ 900 ms
      if (t < 850) {
        dat(GOC_NGHI, GOC_NGHI, Math.min(1, t / 500));
      } else if (t < 1700) {
        const goc = GOC_NGHI + (GOC_XA - GOC_NGHI) * em((t - 850) / 850);
        dat(goc, goc, 1);
      } else if (t < 2600) {
        const p = (t - 1700) / 900;
        dat(GOC_XA + (GOC_NGHI - GOC_XA) * em(p), GOC_XA, Math.max(0, 1 - p * 2.5));
      } else {
        dat(GOC_NGHI, GOC_XA, 0);
        return;
      }
      maRef.current = requestAnimationFrame(buoc);
    };
    maRef.current = requestAnimationFrame(buoc);
  }, []);

  useEffect(() => {
    const cho = window.setTimeout(gat, 500);
    return () => {
      window.clearTimeout(cho);
      cancelAnimationFrame(maRef.current);
    };
  }, [gat]);

  const anh = IMAGES.mau.gatTach;

  return (
    <section
      ref={khungRef}
      aria-labelledby="tieu-de-trang-chu"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a, button')) return;
        gat();
      }}
      className="mo-dau surface-red relative flex overflow-hidden bg-[#b8161b] text-white"
    >
      <div className="khung relative flex flex-col pb-8 md:justify-between pt-9 md:pb-12 md:pt-12">
        <h1 id="tieu-de-trang-chu" className="mo-dau-chu">
          Kính trong.
          <br />
          Xe thoáng.
        </h1>
        <div className="relative z-[3] mt-6 max-w-[400px] md:mt-auto">
          <p className="text-[18px] leading-[1.5] md:text-[20px]">
            Gạt mưa, lọc gió điều hòa, kem tẩy ố và viên sủi rửa kính cho xe của bạn.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href="/san-pham"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/san-pham');
              }}
              className="btn-primary px-7 text-[17px] [--nut:#ffffff] [--nut-dam:#e6e7e8] [--nut-chu:#161617]"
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
      <span aria-hidden="true" className="kinh-mo" />
      <picture>
        <source media="(max-width: 767px)" srcSet={IMAGES.mau.gatTachDoc.src} />
        <img
          src={anh.src}
          alt=""
          width={anh.width}
          height={anh.height}
          fetchPriority="high"
          className="can-gat"
        />
      </picture>
    </section>
  );
}
