import type { ReactNode } from 'react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import { isPlaceholderValue } from '../utils/catalogueLogic';
import { buildUtmUrl, getReadyChannels } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { LienKet } from './LienKet';
import { MapsLink } from './MapsLink';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const BRAND_LINKS = [
  { label: 'Về VINALSTAR', href: '/gioi-thieu' },
  { label: 'Câu chuyện', href: '/cau-chuyen' },
  { label: 'Công nghệ vật liệu', href: '/cong-nghe' },
  { label: 'Điểm bán và đại lý', href: '/dai-ly' },
  { label: 'Kiến thức chăm xe', href: '/kien-thuc' },
  { label: 'Tin tức', href: '/tin-tuc' },
];

const SUPPORT_LINKS = [
  { label: 'Hỗ trợ và bảo hành', href: '/ho-tro' },
  { label: 'Liên hệ', href: '/lien-he' },
  { label: 'Chính sách bảo hành', href: '/chinh-sach/bao-hanh' },
  { label: 'Chính sách đổi trả', href: '/chinh-sach/doi-tra' },
  { label: 'Chính sách vận chuyển', href: '/chinh-sach/van-chuyen' },
  { label: 'Tiếp nhận khiếu nại', href: '/chinh-sach/khieu-nai' },
];

export function Footer({ onNavigate }: FooterProps) {
  const { products } = useBrandHub();
  const dn = config.DOANH_NGHIEP;
  const channels = getReadyChannels().filter((c) => c.loai === 'online');

  const renderLink = (href: string, children: ReactNode) => (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(href);
      }}
      className="inline-flex min-h-[44px] items-center py-2 leading-[1.4] text-[#d5d7da] lg:min-h-[38px] lg:py-1.5 transition-colors duration-[180ms] hover:text-white hover:underline hover:underline-offset-4"
    >
      {children}
    </a>
  );

  const productLinks = products
    .slice(0, 6)
    .map((p) => ({ label: p.ten_nhom, href: `/san-pham/${p.slug}` }));

  return (
    <footer className="chan-trang relative surface-dark bg-[var(--nen-toi)] text-[var(--nen-nga)] [--den:#f3f3f4] [--do:#f3f3f4] [--do-dam:#ffffff] [--xam-chu:#c7c9cc]">
      <div className="khung pt-12 md:pt-16">
        {/* Khẩu hiệu bên trái, kênh chính thức bên phải */}
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <p className="text-[24px] leading-[1.35] text-white">{dn.dinh_vi_ngan}</p>
          <div className="flex flex-wrap gap-x-8">
            {channels.map((channel) => (
              <LienKet
                key={channel.id}
                href={buildUtmUrl(channel.url, 'footer')}
                onClick={() =>
                  trackEvent('click_kenh_phan_phoi', { vi_tri: 'footer', kenh: channel.ten })
                }
              >
                {channel.ten}
              </LienKet>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 text-[16px] md:mt-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="col-span-2 max-w-[520px] leading-[1.7] text-[#d5d7da] lg:col-span-4">
            <p className="font-bold text-white">{dn.ten_cong_ty}</p>
            <p className="mt-1.5 max-w-[42ch]">{dn.dia_chi}</p>
            <MapsLink position="footer" />
            <p className="mt-2">
              Hotline:{' '}
              <a
                href={`tel:${config.HOTLINE_RAW}`}
                onClick={() => trackEvent('click_goi', { vi_tri: 'footer' })}
                className="font-bold tabular-nums text-white hover:underline hover:underline-offset-4"
              >
                {config.HOTLINE_DISPLAY}
              </a>
            </p>
            {!isPlaceholderValue(dn.email) && (
              <p>
                Email:{' '}
                <a href={`mailto:${dn.email}`} className="text-white hover:underline">
                  {dn.email}
                </a>
              </p>
            )}
            {!isPlaceholderValue(dn.ma_so_thue) && <p>Mã số thuế: {dn.ma_so_thue}</p>}
          </div>

          {[
            { title: 'Sản phẩm & Dịch vụ', links: productLinks, className: 'lg:col-span-3' },
            { title: 'Thương hiệu', links: BRAND_LINKS, className: 'lg:col-span-3' },
            { title: 'Hỗ trợ', links: SUPPORT_LINKS, className: 'lg:col-span-2' },
          ].map((group) => (
            <nav key={group.title} aria-label={group.title} className={group.className}>
              <p className="font-bold text-white">{group.title}</p>
              <ul className="mt-1.5 text-[15.5px]">
                {group.links.map((link) => (
                  <li key={link.href}>{renderLink(link.href, link.label)}</li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-x-8 gap-y-1 border-t border-white/30 py-7 text-[14.5px] text-[#c7c9cc] md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {dn.ten_cong_ty} ({dn.ten_thuong_mai})
          </p>
          {renderLink('/chinh-sach/bao-mat', 'Chính sách bảo mật')}
          <span className="md:ml-auto">{renderLink('/admin', 'Quản trị hệ thống')}</span>
        </div>
      </div>
    </footer>
  );
}
