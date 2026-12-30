import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { Anh } from './Anh';

/** Hiệu ứng lưỡi gạt làm trong mặt kính mưa chỉ chạy nhẹ một lần duy nhất khi mới mở trang. */
let daQuetKinh = false;

interface HomeHeroProps {
  onNavigate: (path: string) => void;
}

const HERO_PRODUCT_STRIP = [
  {
    href: '/san-pham/gat-mua-aeroglide',
    label: 'Gạt mưa AeroGlide',
    meta: 'Graphite Nano',
    image: IMAGES.viral.wiperAeroGlide,
  },
  {
    href: '/san-pham/loc-gio-dieu-hoa',
    label: 'Lọc gió F6',
    meta: 'Than hoạt tính 800',
    image: IMAGES.viral.cabinFilterF6,
  },
  {
    href: '/san-pham/tay-o-kinh',
    label: 'Tẩy ố kính VN-TOK',
    meta: 'Cerium Dioxide',
    image: IMAGES.viral.glassPolishVnTok,
  },
  {
    href: '/san-pham/vien-sui-rua-kinh',
    label: 'Viên sủi rửa kính',
    meta: '1 lọ · 60 lít',
    image: IMAGES.viral.effervescentTablet,
  },
];

/**
 * Màn mở đầu Trang chủ theo phong cách chiến dịch thị giác hiện đại:
 * - Ảnh chiến dịch toàn chiều rộng (ít chữ, tập trung tối đa vào hình ảnh).
 * - Dải 4 thẻ ảnh sản phẩm nổi bật ngay bên dưới giúp khách thấy trọn hệ sản phẩm từ giây đầu tiên.
 */
export function HomeHero({ onNavigate }: HomeHeroProps) {
  const prefersReduced = useReducedMotion();
  const [showSweep, setShowSweep] = useState(() => !daQuetKinh);

  useEffect(() => {
    daQuetKinh = true;
    if (!showSweep) return;
    const timer = window.setTimeout(() => setShowSweep(false), 2400);
    return () => window.clearTimeout(timer);
  }, [showSweep]);

  const scrollToSolutions = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('giai-phap');
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      return;
    }
    onNavigate('/san-pham');
  };

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      aria-label="Chiến dịch hình ảnh VINALSTAR"
      className="bg-[var(--trang)] pb-8 pt-4 md:pb-12 md:pt-6"
    >
      <div className="khung">
        {/* Khung ảnh chiến dịch chính toàn chiều rộng */}
        <div className="relative isolate aspect-[16/10] w-full overflow-hidden bg-[#14171a] sm:aspect-[16/8] lg:aspect-[21/9]">
          <Anh
            image={IMAGES.viral.heroRainDrive}
            eager
            sizes="(max-width: 1024px) 100vw, 1360px"
            className="h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
          />

          {showSweep && !prefersReduced && (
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

          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end gap-5 p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-12">
            <div>
              <p className="text-[clamp(16px,2vw,24px)] font-medium tracking-[-0.01em] text-white/90">
                Rõ tầm nhìn. Êm khoang lái.
              </p>
              <h1 className="mt-1 font-display text-[clamp(40px,6.2vw,84px)] font-bold leading-[0.96] tracking-[-0.025em] text-white">
                VINALSTAR
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#giai-phap"
                onClick={scrollToSolutions}
                className="btn-primary px-6 text-[15px] whitespace-nowrap"
              >
                <span>Xem bộ sản phẩm</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/tra-cuu-xe"
                onClick={(e) => handleNav(e, '/tra-cuu-xe')}
                className="inline-flex min-h-[48px] items-center gap-1.5 border border-white/35 bg-black/30 px-5 text-[14.5px] font-semibold text-white backdrop-blur-xs transition-colors duration-[180ms] hover:border-white hover:bg-black/55 whitespace-nowrap"
              >
                <span>Tra cứu theo xe</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Dải 4 hình ảnh sản phẩm nổi bật ngay dưới màn mở đầu */}
        <div className="mt-4 grid grid-cols-2 gap-3 md:mt-5 md:grid-cols-4 md:gap-4">
          {HERO_PRODUCT_STRIP.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="group relative block aspect-[4/3] overflow-hidden bg-[#181a1d]"
            >
              <Anh
                image={item.image}
                eager
                sizes="(max-width: 768px) 50vw, 330px"
                className="media-zoom-hover h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity duration-[180ms] group-hover:from-black/90"
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                <p className="text-[11.5px] font-medium text-white/75">{item.meta}</p>
                <p className="mt-0.5 flex items-center justify-between gap-2 text-[14.5px] font-bold text-white sm:text-[16px]">
                  <span className="truncate">{item.label}</span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-[#ef5362] transition-transform duration-[180ms] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
