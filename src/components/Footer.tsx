import type { ReactNode } from 'react';
import { config } from '../config';
import { isPlaceholderValue } from '../utils/catalogueLogic';
import { buildUtmUrl, getReadyChannels } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { LienKet } from './LienKet';
import { MapsLink } from './MapsLink';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Khám xe', href: '/kham-xe' },
  { label: 'Sản phẩm & Dịch vụ', href: '/san-pham' },
  { label: 'Câu chuyện', href: '/cau-chuyen' },
  { label: 'Tự chăm xe', href: '/kien-thuc' },
  { label: 'Về VINALSTAR', href: '/gioi-thieu' },
  { label: 'Hỗ trợ và bảo hành', href: '/ho-tro' },
  { label: 'Điểm bán và đại lý', href: '/dai-ly' },
  { label: 'Liên hệ', href: '/lien-he' },
];

const LEGAL_LINKS = [
  { label: 'Chính sách bảo hành', href: '/chinh-sach/bao-hanh' },
  { label: 'Đổi trả', href: '/chinh-sach/doi-tra' },
  { label: 'Vận chuyển', href: '/chinh-sach/van-chuyen' },
  { label: 'Tiếp nhận khiếu nại', href: '/chinh-sach/khieu-nai' },
  { label: 'Chính sách bảo mật', href: '/chinh-sach/bao-mat' },
];

export function Footer({ onNavigate }: FooterProps) {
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

        <nav aria-label="Liên kết chính" className="mt-7">
          <ul className="flex flex-wrap gap-x-8 text-[16px]">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>{renderLink(link.href, link.label)}</li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 flex flex-col gap-x-10 gap-y-1 text-[15.5px] leading-[1.7] text-[#d5d7da] lg:flex-row lg:items-center">
          <p>
            <span className="font-bold text-white">{dn.ten_cong_ty}</span>, {dn.dia_chi}
          </p>
          <MapsLink position="footer" />
        </div>
        <p className="text-[15.5px] leading-[1.7] text-[#d5d7da]">
          Hotline:{' '}
          <a
            href={`tel:${config.HOTLINE_RAW}`}
            onClick={() => trackEvent('click_goi', { vi_tri: 'footer' })}
            className="inline-flex min-h-[40px] items-center font-bold tabular-nums text-white hover:underline hover:underline-offset-4"
          >
            {config.HOTLINE_DISPLAY}
          </a>
          {!isPlaceholderValue(dn.email) && (
            <>
              {' '}
              Email:{' '}
              <a href={`mailto:${dn.email}`} className="text-white hover:underline">
                {dn.email}
              </a>
            </>
          )}
          {!isPlaceholderValue(dn.ma_so_thue) && <> Mã số thuế: {dn.ma_so_thue}</>}
        </p>

        <div className="mt-8 flex flex-col gap-x-7 border-t border-white/40 py-6 text-[14.5px] text-[#c7c9cc] lg:flex-row lg:flex-wrap lg:items-center">
          <p>
            © {new Date().getFullYear()} {dn.ten_cong_ty} ({dn.ten_thuong_mai})
          </p>
          <div className="flex flex-wrap gap-x-7">
            {LEGAL_LINKS.map((link) => (
              <span key={link.href}>{renderLink(link.href, link.label)}</span>
            ))}
          </div>
          <span className="lg:ml-auto">{renderLink('/admin', 'Quản trị hệ thống')}</span>
        </div>
      </div>
    </footer>
  );
}
