import { Mail, MapPin, Phone } from 'lucide-react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import { IMAGES } from '../data/images';
import { isPlaceholderValue } from '../utils/catalogueLogic';
import { MapsLink } from './MapsLink';
import { trackEvent } from '../utils/tracking';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { products } = useBrandHub();
  const dn = config.DOANH_NGHIEP;

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="surface-dark border-t border-white/10 bg-[#202124] text-[#F4F4F2] [--den:#F4F4F2] [--do:#ef5362] [--xam-chu:#A8AAAD]">
      <div className="khung py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: VINALSTAR Corporate Identity */}
          <div className="lg:col-span-4">
            <span className="inline-block bg-[#FFFFFF] px-3.5 py-2.5">
              <img
                src={IMAGES.brand.logo.src}
                alt={IMAGES.brand.logo.alt}
                width={IMAGES.brand.logo.width}
                height={IMAGES.brand.logo.height}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto object-contain"
              />
            </span>
            <p className="mt-5 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[#ef5362]">
              VINALSTAR AUTOMOTIVE BRAND HUB
            </p>
            <p className="mt-1.5 text-[20px] font-bold text-white">{dn.ten_cong_ty}</p>
            <p className="mt-2.5 max-w-[360px] text-[14.5px] leading-[1.65] text-[#c7c9cc]">
              Đơn vị nhập khẩu và phân phối chính hãng hệ sinh thái phụ kiện & giải pháp chăm sóc ô
              tô thương hiệu VINALSTAR tại Việt Nam ({dn.ten_thuong_mai}).
            </p>

            <div className="mt-5 space-y-2.5 text-[14.5px] text-[#c7c9cc]">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C8202F]" aria-hidden="true" />
                <a
                  href={`tel:${config.HOTLINE_RAW}`}
                  onClick={() => trackEvent('click_goi', { vi_tri: 'footer' })}
                  className="font-bold tabular-nums text-white transition-colors duration-[180ms] hover:text-[#ef5362]"
                >
                  {config.HOTLINE_DISPLAY}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8202F]" aria-hidden="true" />
                <span className="max-w-[40ch]">
                  <span className="block">{dn.dia_chi}</span>
                  <MapsLink position="footer" />
                </span>
              </div>
              {!isPlaceholderValue(dn.email) && (
                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C8202F]" aria-hidden="true" />
                  <a
                    href={`mailto:${dn.email}`}
                    className="transition-colors duration-[180ms] hover:text-white"
                  >
                    {dn.email}
                  </a>
                </div>
              )}
              {!isPlaceholderValue(dn.ma_so_thue) && <p>Mã số thuế: {dn.ma_so_thue}</p>}
            </div>
          </div>

          {/* Col 2: Brand Hub Pillars */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-white">
              Thương hiệu
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {[
                { label: 'Về VINALSTAR', href: '/gioi-thieu' },
                { label: 'Công nghệ 6 vật liệu', href: '/cong-nghe' },
                { label: 'Tra cứu theo xe', href: '/tra-cuu-xe' },
                { label: 'Đại lý & Hợp tác B2B', href: '/dai-ly' },
                { label: 'Trung tâm Kiến thức', href: '/kien-thuc' },
                { label: 'Tin tức & Câu chuyện', href: '/tin-tuc' },
                { label: 'Chiến dịch Mùa mưa', href: '/chien-dich/an-toan-tam-nhin-mua-mua' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLink(e, link.href)}
                    className="text-[#c7c9cc] transition-colors duration-[180ms] hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Product Ecosystem */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-white">
              Hệ sinh thái Sản phẩm
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              <li>
                <a
                  href="/san-pham"
                  onClick={(e) => handleLink(e, '/san-pham')}
                  className="font-semibold text-white transition-colors duration-[180ms] hover:text-[#ef5362]"
                >
                  Tất cả danh mục & So sánh sản phẩm →
                </a>
              </li>
              {products.slice(0, 6).map((product) => (
                <li key={product.slug}>
                  <a
                    href={`/san-pham/${product.slug}`}
                    onClick={(e) => handleLink(e, `/san-pham/${product.slug}`)}
                    className="flex items-center justify-between gap-2 text-[#c7c9cc] transition-colors duration-[180ms] hover:text-white"
                  >
                    <span>{product.ten_nhom}</span>
                    {!isPlaceholderValue(product.ma) && (
                      <span className="font-mono text-[12px] text-[#A8AAAD]">{product.ma}</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Support & Policies */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-white">
              Hỗ trợ & Chính sách
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {[
                { label: 'Trung tâm Hỗ trợ', href: '/ho-tro' },
                { label: 'Liên hệ kỹ thuật', href: '/lien-he' },
                { label: 'Chính sách bảo hành', href: '/chinh-sach/bao-hanh' },
                { label: 'Chính sách đổi trả', href: '/chinh-sach/doi-tra' },
                { label: 'Chính sách vận chuyển', href: '/chinh-sach/van-chuyen' },
                { label: 'Tiếp nhận khiếu nại', href: '/chinh-sach/khieu-nai' },
                { label: 'Chính sách bảo mật', href: '/chinh-sach/bao-mat' },
              ].map((pol) => (
                <li key={pol.href}>
                  <a
                    href={pol.href}
                    onClick={(e) => handleLink(e, pol.href)}
                    className="text-[#c7c9cc] transition-colors duration-[180ms] hover:text-white"
                  >
                    {pol.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="khung">
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/15 py-6 text-[13.5px] text-[#A8AAAD] sm:flex-row">
          <p>
            © {new Date().getFullYear()} VINALSTAR • Vận hành bởi {dn.ten_cong_ty} ({dn.ten_thuong_mai}).
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono">Hotline: {config.HOTLINE_DISPLAY}</span>
            <a
              href="/admin"
              onClick={(e) => handleLink(e, '/admin')}
              className="font-mono text-[12.5px] text-[#A8AAAD] underline underline-offset-4 transition-colors hover:text-white"
            >
              Quản trị hệ thống
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
