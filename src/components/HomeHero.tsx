import { ChevronRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { Anh } from './Anh';
import { LienKet } from './LienKet';
import { SubBar } from './ToiGian';

interface HomeHeroProps {
  onNavigate: (path: string) => void;
}

/**
 * Màn mở đầu Trang chủ: khẩu hiệu lớn, ảnh tràn sát mép trái với lời dẫn đặt thẳng trên ảnh,
 * cột phải là một chuyện nổi bật và ba lối đi nhanh.
 */
export function HomeHero({ onNavigate }: HomeHeroProps) {
  const go = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section aria-labelledby="tieu-de-trang-chu" className="pb-6 md:pb-10">
      <SubBar onNavigate={onNavigate} />
      <div className="khung pt-8 md:pt-[72px]">
        <h1 id="tieu-de-trang-chu">
          <a
            href="/cau-chuyen"
            onClick={go('/cau-chuyen')}
            className="group text-[var(--do)] transition-colors duration-[180ms] hover:text-[var(--do-dam)]"
          >
            Kính trong.{' '}
            <span className="whitespace-nowrap">
              Xe thoáng.
              <ChevronRight
                className="ml-1 inline-block h-[0.85em] w-[0.85em] align-[-0.06em] transition-transform duration-[180ms] group-hover:translate-x-1"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
          </a>
        </h1>
      </div>

      <div className="luoi-tran mt-8 md:mt-12">
        <a
          href="/cau-chuyen"
          onClick={go('/cau-chuyen')}
          className="o-tran anh-mo-dau group relative block overflow-hidden bg-[#0d0e10]"
        >
          <Anh
            image={IMAGES.viral.heroRainDrive}
            eager
            decorative
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="media-zoom-hover h-full w-full object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-full bg-gradient-to-t from-black/75 via-black/20 to-transparent"
          />
          <span className="chu-tren-anh font-display absolute bottom-0 left-0 font-bold text-white">
            <span className="chu-nho block">Chín giờ tối, trời còn mưa.</span>
            <span className="chu-lon block">Về nhà thôi.</span>
          </span>
        </a>

        <div className="o-ben">
          <a href="/cong-nghe" onClick={go('/cong-nghe')} className="the-anh group block">
            <span className="block aspect-[16/9] overflow-hidden bg-[var(--nen-toi)]">
              <Anh
                image={IMAGES.viral.aiCompanionCockpit}
                eager
                decorative
                sizes="(max-width: 1024px) 100vw, 360px"
                className="media-zoom-hover h-full w-full object-cover"
              />
            </span>
            <h2 className="mt-4 text-[20px] leading-[1.5]">
              Sáu vật liệu cho tầm nhìn và không khí khoang lái
              <ChevronRight
                className="mui-ten ml-1 inline-block h-[1em] w-[1em] align-[-0.12em]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </h2>
          </a>
          <ul className="mt-5">
            {[
              { href: '/san-pham', label: 'Khám phá các giải pháp của chúng tôi' },
              { href: '/dai-ly', label: 'Điểm bán và đại lý' },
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
