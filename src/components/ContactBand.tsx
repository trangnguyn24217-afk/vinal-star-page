import { config } from '../config';
import { getMainChat } from '../utils/contactLinks';
import { buildUtmUrl } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { LienKet } from './LienKet';
import { resolveProductShopeeUrl } from './ShopeeCartModal';

interface ContactBandProps {
  title: string;
  description: string;
  position: string;
  onNavigate: (path: string) => void;
}

/** Dải liên hệ cuối trang: số hotline lớn và ba cách liên hệ khác. */
export function ContactBand({ title, description, position, onNavigate }: ContactBandProps) {
  const chat = getMainChat();
  const shopeeUrl = buildUtmUrl(resolveProductShopeeUrl('default'), position);

  return (
    <section className="surface-red py-14 text-white [background:var(--do-kim)] md:py-20">
      <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h2 className="max-w-[20em]">{title}</h2>
          <p className="mt-3 max-w-[52ch] text-[17px] leading-[1.7] text-white/90">
            {description}
          </p>
        </div>
        <div className="lg:col-span-6 lg:pl-8">
          <a
            href={`tel:${config.HOTLINE_RAW}`}
            onClick={() => trackEvent('click_goi', { vi_tri: position })}
            className="inline-block font-display text-[34px] font-bold tabular-nums leading-[1.2] text-white underline-offset-8 hover:underline min-[360px]:text-[38px] md:text-[48px]"
          >
            {config.HOTLINE_DISPLAY}
          </a>
          <div className="mt-3 flex flex-wrap gap-x-7 [&_.lien-ket]:text-white [&_.lien-ket:hover]:underline [&_.lien-ket:hover]:underline-offset-4">
            {chat && (
              <LienKet
                href={chat.url}
                onClick={() => trackEvent('click_nhan_tin', { vi_tri: position, kenh: chat.ten })}
              >
                Nhắn {chat.ten}
              </LienKet>
            )}
            <LienKet
              href={shopeeUrl}
              onClick={() =>
                trackEvent('click_kenh_phan_phoi', { vi_tri: position, kenh: 'Shopee' })
              }
            >
              Gian hàng Shopee
            </LienKet>
            <LienKet href="/lien-he" onNavigate={onNavigate}>
              Gửi câu hỏi
            </LienKet>
          </div>
        </div>
      </div>
    </section>
  );
}
