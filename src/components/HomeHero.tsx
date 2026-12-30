import { useEffect, useState } from 'react';
import { IMAGES } from '../data/images';
import { Anh } from './Anh';
import { LienKet } from './LienKet';

/**
 * Lưỡi gạt chỉ quét kính một lần khi mới mở trang, quay lại trang chủ thì không chạy nữa.
 * Máy bật "giảm chuyển động" thì lớp này được ẩn trong index.css.
 */
let daQuetKinh = false;

interface HomeHeroProps {
  onNavigate: (path: string) => void;
}

/**
 * Màn mở đầu Trang chủ:
 * - Tiêu đề lớn nằm trên nền trắng, nói rõ web bán gì.
 * - Ảnh chiến dịch tràn sát mép trái màn hình, khẩu hiệu đặt thẳng trên ảnh.
 * - Cột phải: một bài nổi bật và ba lối đi nhanh.
 */
export function HomeHero({ onNavigate }: HomeHeroProps) {
  const [showSweep, setShowSweep] = useState(() => !daQuetKinh);

  useEffect(() => {
    daQuetKinh = true;
    if (!showSweep) return;
    const timer = window.setTimeout(() => setShowSweep(false), 2400);
    return () => window.clearTimeout(timer);
  }, [showSweep]);

  return (
    <section aria-labelledby="tieu-de-trang-chu" className="pb-6 pt-8 md:pb-14 md:pt-14 lg:pt-16">
      <div className="khung">
        <h1 id="tieu-de-trang-chu" className="hero-title">
          Phụ kiện ô&nbsp;tô VINALSTAR
        </h1>
      </div>

      <div className="san-khau mt-7 md:mt-10">
        <div className="san-khau-anh relative isolate aspect-[4/3] overflow-hidden bg-[#14171a] sm:aspect-[16/9]">
          <Anh
            image={IMAGES.viral.heroRainDrive}
            eager
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="anh-troi h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
          />

          {showSweep && (
            <div aria-hidden="true" className="contents">
              <div
                className="kinh-mua"
                style={{
                  backgroundImage: `url("${IMAGES.kinhMua.src}")`,
                  backgroundColor: 'rgba(143,163,173,0.72)',
                }}
              />
              <div className="luoi-gat">
                <Anh image={IMAGES.tachNen.aeroThanh} eager decorative />
              </div>
            </div>
          )}

          <p className="san-khau-chu absolute inset-x-0 bottom-0 z-10 pb-6 font-display font-bold text-white md:pb-10">
            <span className="block">Rõ tầm nhìn.</span>
            <span className="block">Êm khoang lái.</span>
          </p>
        </div>

        <div className="san-khau-ben">
          <a
            href="/cong-nghe"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/cong-nghe');
            }}
            className="the-anh group block"
          >
            <span className="block aspect-[16/9] overflow-hidden bg-[#1a1d20]">
              <Anh
                image={IMAGES.canCanh.locThan}
                eager
                decorative
                sizes="(max-width: 1024px) 100vw, 370px"
                className="media-zoom-hover h-full w-full object-cover object-center"
              />
            </span>
            <h2 className="mt-4 text-[20px] leading-[1.4] md:text-[22px]">
              Sáu nền tảng vật liệu cho tầm nhìn và không khí khoang lái
            </h2>
          </a>

          <ul className="mt-4 md:mt-5">
            {[
              { href: '/san-pham', label: 'Khám phá sản phẩm' },
              { href: '/dai-ly', label: 'Đại lý & Hợp tác B2B' },
              { href: '/lien-he', label: 'Liên hệ' },
            ].map((item) => (
              <li key={item.href}>
                <LienKet href={item.href} onNavigate={onNavigate}>
                  {item.label}
                </LienKet>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
