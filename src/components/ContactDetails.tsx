import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { config } from '../config';
import { isPlaceholderValue } from '../utils/catalogueLogic';
import { getMessengerUrl, getZaloUrl } from '../utils/contactLinks';
import { MapsLink } from './MapsLink';
import { trackEvent } from '../utils/tracking';

/** Thông tin liên hệ thật của công ty. Mục chưa điền trong config.js tự ẩn. */
export function ContactDetails({ position }: { position: string }) {
  const dn = config.DOANH_NGHIEP;
  const chats = [
    { ten: 'Zalo', url: getZaloUrl() },
    { ten: 'Messenger', url: getMessengerUrl() },
  ].filter((c) => c.url);

  const rows: { icon: LucideIcon; nhan: string; noi_dung: ReactNode; show: boolean }[] = [
    {
      icon: Phone,
      nhan: 'Hotline',
      show: true,
      noi_dung: (
        <a
          href={`tel:${config.HOTLINE_RAW}`}
          onClick={() => trackEvent('click_goi', { vi_tri: position })}
          className="font-display text-[28px] font-bold tabular-nums leading-[1.2] transition-colors duration-[180ms] hover:text-[var(--do)] md:text-[34px]"
        >
          {config.HOTLINE_DISPLAY}
        </a>
      ),
    },
    {
      icon: MessageCircle,
      nhan: 'Nhắn tin',
      show: chats.length > 0,
      noi_dung: (
        <span className="flex flex-wrap gap-x-6 gap-y-2">
          {chats.map((c) => (
            <a
              key={c.ten}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_nhan_tin', { vi_tri: position, kenh: c.ten })}
              className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-[var(--do)]"
            >
              {c.ten}
            </a>
          ))}
        </span>
      ),
    },
    {
      icon: MapPin,
      nhan: dn.ten_cong_ty,
      show: !isPlaceholderValue(dn.dia_chi),
      noi_dung: (
        <>
          <span className="block">{dn.dia_chi}</span>
          <MapsLink position={position} className="mt-1 text-[16px]" />
        </>
      ),
    },
    {
      icon: Mail,
      nhan: 'Email',
      show: !isPlaceholderValue(dn.email),
      noi_dung: (
        <a href={`mailto:${dn.email}`} className="hover:text-[var(--do)]">
          {dn.email}
        </a>
      ),
    },
    {
      icon: Clock,
      nhan: 'Giờ làm việc',
      show: !isPlaceholderValue(dn.gio_lam_viec),
      noi_dung: dn.gio_lam_viec,
    },
  ];

  return (
    <dl className="divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
      {rows
        .filter((r) => r.show)
        .map((r) => (
          <div key={r.nhan} className="grid grid-cols-[24px_minmax(0,1fr)] gap-4 py-6">
            <r.icon className="mt-0.5 h-5 w-5 text-[var(--do)]" aria-hidden="true" />
            <div>
              <dt className="text-[15px] text-[var(--xam-chu)]">{r.nhan}</dt>
              <dd className="mt-1 text-[17px] font-semibold leading-[1.6]">{r.noi_dung}</dd>
            </div>
          </div>
        ))}
    </dl>
  );
}
