import { Grid2x2, MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { config } from '../config';
import { getMainChat } from '../utils/contactLinks';
import { buildUtmUrl } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import type { Product } from '../data/products';
import { resolveProductShopeeUrl, useShopeeCart } from './ShopeeCartModal';

interface FloatingContactBarProps {
  onNavigate: (path: string) => void;
  /** Sản phẩm khách đang xem: nút đỏ đổi thành mua đúng món này */
  product?: Product;
}

export function FloatingContactBar({ onNavigate, product }: FloatingContactBarProps) {
  const { openShopeeModal } = useShopeeCart();
  const chat = getMainChat();
  const shopeeUrl = buildUtmUrl(resolveProductShopeeUrl('default'), 'thanh_di_dong');

  return (
    <>
      {chat && (
        <a
          href={chat.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('click_nhan_tin', { vi_tri: 'nut_noi', kenh: chat.ten })}
          className="nut-noi group fixed z-40 hidden h-14 min-w-14 items-center justify-center border border-white/70 bg-[var(--do)] px-4 text-[16px] text-[var(--trang)] transition-colors duration-[180ms] hover:bg-[var(--do-dam)] focus-visible:bg-[var(--do)] md:inline-flex"
        >
          <MessageCircle className="h-6 w-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap transition-[max-width,margin] duration-[250ms] group-hover:ml-2.5 group-hover:max-w-[180px] group-focus-visible:ml-2.5 group-focus-visible:max-w-[180px]">
            Nhắn {chat.ten}
          </span>
        </a>
      )}
      <nav
        aria-label="Thanh thao tác nhanh di động"
        data-testid="mobile-action-bar"
        className="thanh-day surface-dark fixed inset-x-0 bottom-0 z-40 border-t border-[var(--xam-dam)] bg-[var(--den)] md:hidden"
      >
        <div
          className={`grid ${
            chat ? 'grid-cols-4' : 'grid-cols-3'
          } divide-x divide-[var(--xam-dam)]`}
        >
          <a
            href={`tel:${config.HOTLINE_RAW}`}
            onClick={() => trackEvent('click_goi', { vi_tri: 'thanh_di_dong' })}
            className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[13px] font-semibold text-[var(--trang)]"
          >
            <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Gọi</span>
          </a>

          {chat && (
            <a
              href={chat.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_nhan_tin', { vi_tri: 'thanh_di_dong', kenh: chat.ten })
              }
              className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[13px] font-semibold text-[var(--trang)]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>{chat.ten}</span>
            </a>
          )}

          <a
            href="/san-pham"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/san-pham');
            }}
            className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[13px] font-semibold text-[var(--trang)]"
          >
            <Grid2x2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Sản phẩm</span>
          </a>

          <a
            href={shopeeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (product) {
                e.preventDefault();
                openShopeeModal({
                  slug: product.slug,
                  name: product.ten_dong,
                  subtitle: product.cau_ngan,
                  sku: product.ma,
                  image: product.anh_tach_nen,
                  position: `thanh_di_dong_${product.slug}`,
                });
                return;
              }
              trackEvent('click_kenh_phan_phoi', { vi_tri: 'thanh_di_dong', kenh: 'Shopee' });
            }}
            className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 bg-[var(--do)] text-[13px] font-semibold text-[var(--trang)]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>{product ? 'Mua món này' : 'Shopee'}</span>
          </a>
        </div>
      </nav>
    </>
  );
}
