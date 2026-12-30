import { ArrowUpRight, MessageCircle } from 'lucide-react';
import type { Product } from '../data/products';
import { getLookupUrl, getMainChat, getOrderUrl } from '../utils/contactLinks';
import { buildUtmUrl, hasExternalUrl } from '../utils/siteLogic';
import { trackEvent, type TrackingEventName } from '../utils/tracking';

interface ActionLinksProps {
  position: string;
  dark?: boolean;
  /** Bật nút sang web đặt hàng và web tra cỡ theo xe */
  withShop?: boolean;
  withLookup?: boolean;
  /** Sản phẩm có trang giới thiệu riêng thì hiện thêm nút sang trang đó */
  product?: Product;
}

/** Các nút dẫn khách đi tiếp. Nút nào chưa có link trong config.js thì tự ẩn. */
export function ActionLinks({
  position,
  dark = false,
  withShop = false,
  withLookup = false,
  product,
}: ActionLinksProps) {
  const chat = getMainChat();
  const orderUrl = withShop ? getOrderUrl(position) : '';
  const lookupUrl = withLookup ? getLookupUrl(position) : '';

  const items: { ten: string; url: string; event: TrackingEventName; chat?: boolean }[] = [];
  const own = product?.trang_rieng;
  if (own && hasExternalUrl(own.url))
    items.push({
      ten: own.ten,
      url: buildUtmUrl(own.url, position),
      event: own.ban_hang ? 'click_dat_hang' : 'click_trang_san_pham',
    });
  if (orderUrl) items.push({ ten: 'Đặt hàng', url: orderUrl, event: 'click_dat_hang' });
  if (lookupUrl) items.push({ ten: 'Tra cỡ theo xe', url: lookupUrl, event: 'click_tra_cuu' });
  if (chat)
    items.push({ ten: `Nhắn ${chat.ten}`, url: chat.url, event: 'click_nhan_tin', chat: true });

  return (
    <>
      {items.map((item) => (
        <a
          key={item.ten}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent(item.event, { vi_tri: position })}
          className={
            dark
              ? 'inline-flex min-h-[56px] items-center gap-2 border border-white/50 px-7 text-[16px] font-semibold transition-colors duration-[180ms] hover:bg-[var(--trang)] hover:text-[var(--den)]'
              : 'btn-outline px-5 text-[16px]'
          }
        >
          {item.chat ? (
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          ) : (
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          )}
          <span>{item.ten}</span>
        </a>
      ))}
    </>
  );
}
