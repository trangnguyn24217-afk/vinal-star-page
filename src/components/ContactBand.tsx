import { Phone } from 'lucide-react';
import { config } from '../config';
import { getMainChat } from '../utils/contactLinks';
import { buildUtmUrl } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { LienKet } from './LienKet';
import { RevealItem, RevealStagger } from './MotionPrimitives';
import { resolveProductShopeeUrl } from './ShopeeCartModal';

interface ContactBandProps {
  title: string;
  description: string;
  position: string;
  onNavigate: (path: string) => void;
}

/** Hai khối màu đặc cuối trang: khối đỏ gọi hotline, khối tối dẫn tới Shopee chính hãng, nhắn tin & liên hệ. */
export function ContactBand({ title, description, position, onNavigate }: ContactBandProps) {
  const chat = getMainChat();
  const shopeeUrl = buildUtmUrl(resolveProductShopeeUrl('default'), position);

  return (
    <section className="nhip">
      <RevealStagger className="khung grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
        <RevealItem>
          <div className="surface-red flex h-full flex-col bg-[var(--do)] p-6 text-[var(--trang)] md:min-h-[320px] md:p-8">
            <h2 className="text-[26px] leading-[1.25] md:text-[32px]">{title}</h2>
            <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.6]">{description}</p>
            <a
              href={`tel:${config.HOTLINE_RAW}`}
              onClick={() => trackEvent('click_goi', { vi_tri: position })}
              className="mt-8 inline-flex min-h-[48px] items-center gap-3 self-start text-[26px] font-semibold tabular-nums underline-offset-8 hover:underline md:mt-auto md:text-[32px]"
            >
              <Phone className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              <span>{config.HOTLINE_DISPLAY}</span>
            </a>
          </div>
        </RevealItem>
        <RevealItem>
          <div className="surface-dark flex h-full flex-col justify-start divide-y divide-white/25 bg-[var(--nen-toi)] px-6 py-2 text-[var(--trang)] md:min-h-[320px] md:px-8 md:py-4">
            <LienKet
              href={shopeeUrl}
              onClick={() =>
                trackEvent('click_kenh_phan_phoi', { vi_tri: position, kenh: 'Shopee' })
              }
              className="lien-ket-lon"
            >
              Gian hàng Shopee chính hãng
            </LienKet>
            {chat && (
              <LienKet
                href={chat.url}
                onClick={() => trackEvent('click_nhan_tin', { vi_tri: position, kenh: chat.ten })}
                className="lien-ket-lon"
              >
                Nhắn {chat.ten}
              </LienKet>
            )}
            <LienKet href="/lien-he" onNavigate={onNavigate} className="lien-ket-lon">
              Gửi yêu cầu tư vấn
            </LienKet>
          </div>
        </RevealItem>
      </RevealStagger>
    </section>
  );
}
