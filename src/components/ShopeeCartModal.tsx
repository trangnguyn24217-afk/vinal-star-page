import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, ExternalLink, ShoppingBag, X } from 'lucide-react';
import { config } from '../config';
import type { ImageEntry } from '../data/images';
import { EASE_CURVE } from '../utils/motionLogic';
import { buildUtmUrl } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from './Anh';

export interface ShopeeModalProduct {
  slug: string;
  name: string;
  subtitle?: string;
  sku?: string;
  image?: ImageEntry;
  position?: string;
  /** Điều khách cần nhớ chọn khi sang Shopee, ví dụ cỡ gạt từng bên */
  nhac?: string;
}

interface ShopeeCartContextValue {
  openShopeeModal: (item: ShopeeModalProduct) => void;
}

const ShopeeCartContext = createContext<ShopeeCartContextValue>({
  openShopeeModal: () => undefined,
});

export function resolveProductShopeeUrl(slug: string): string {
  const map = config.SHOPEE_SAN_PHAM || {};
  const specific = (map[slug] || '').trim();
  if (specific && /^https?:\/\//i.test(specific)) {
    return specific;
  }
  const shopeeChannel = (config.KENH_PHAN_PHOI || []).find((c) => c.id === 'shopee');
  const fallback =
    (map.default || '').trim() ||
    (shopeeChannel?.url || '').trim() ||
    'https://shopee.vn/vinalauto';
  return fallback;
}

export function ShopeeCartProvider({ children }: { children: ReactNode }) {
  const [activeItem, setActiveItem] = useState<ShopeeModalProduct | null>(null);
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  const openShopeeModal = useCallback((item: ShopeeModalProduct) => {
    setCopied(false);
    setActiveItem(item);
    trackEvent('click_dat_hang', {
      vi_tri: item.position || 'nut_them_gio_hang',
      san_pham: item.slug,
    });
  }, []);

  const closeModal = useCallback(() => {
    setActiveItem(null);
    setCopied(false);
  }, []);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeItem, closeModal]);

  const rawShopeeUrl = activeItem ? resolveProductShopeeUrl(activeItem.slug) : '';
  const trackedShopeeUrl = activeItem
    ? buildUtmUrl(rawShopeeUrl, activeItem.position || `shopee_${activeItem.slug}`)
    : '';

  const handleCopy = async () => {
    if (!rawShopeeUrl || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(rawShopeeUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ShopeeCartContext.Provider value={{ openShopeeModal }}>
      {children}

      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="shopee-modal-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
            />

            {/* Dialog Card */}
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_CURVE }}
              className="relative z-10 max-h-full w-full max-w-[520px] overflow-y-auto border border-[var(--xam-nhat)] bg-[var(--trang)] shadow-[0_28px_60px_rgba(32,33,36,0.28)]"
            >
              {/* Top Graphite Bar */}
              <div className="flex items-center justify-between bg-[var(--den)] px-5 py-1.5 text-white sm:px-6">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-4 w-4 text-[var(--do-sang)]" aria-hidden="true" />
                  <span className="text-[15px] font-semibold">
                    Đặt mua chính hãng trên Shopee
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Đóng cửa sổ mua hàng"
                  className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-[var(--bac)] transition-colors hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-5 sm:p-7">
                {/* Product Summary */}
                <div className="flex items-center gap-4 border-b border-[var(--xam-nhat)] pb-5">
                  {activeItem.image && activeItem.image.src && (
                    <div className="nen-studio flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden p-2">
                      <Anh
                        image={activeItem.image}
                        decorative
                        sizes="80px"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <h3
                      id="shopee-modal-title"
                      className="text-[19px] font-bold leading-[1.35] text-[var(--den)]"
                    >
                      {activeItem.name}
                    </h3>
                    {activeItem.subtitle && (
                      <p className="mt-1 line-clamp-2 text-[14px] text-[var(--xam-chu)]">
                        {activeItem.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                {activeItem.nhac && (
                  <p className="mt-5 bg-[var(--nen-nga)] px-4 py-3 text-[16px] leading-[1.5]">
                    Nhớ chọn trên Shopee: <strong>{activeItem.nhac}</strong>
                  </p>
                )}

                {/* Nút chính: mở Shopee */}
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={trackedShopeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent('click_kenh_phan_phoi', {
                        vi_tri: 'hop_thoai_shopee_cta',
                        kenh: 'Shopee',
                      });
                      closeModal();
                    }}
                    className="btn-primary flex-1 px-6 text-[15px]"
                  >
                    <span>Mở mua trên Shopee</span>
                    <ExternalLink className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="inline-flex min-h-[48px] items-center justify-center border border-[var(--xam-input)] bg-[var(--trang)] px-5 text-[14.5px] font-medium text-[var(--den)] transition-colors hover:border-[var(--den)]"
                  >
                    Đóng
                  </button>
                </div>
                {/* Đường dẫn để chép gửi cho người khác */}
                <div className="mt-5">
                  <p className="text-[15px] font-semibold text-[var(--den)]">
                    Đường dẫn trên Shopee
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2 border border-[var(--xam-input)] bg-[var(--nen-nga)] px-3.5 py-2.5">
                    <a
                      href={trackedShopeeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('click_kenh_phan_phoi', {
                          vi_tri: 'hop_thoai_shopee_link',
                          kenh: 'Shopee',
                        })
                      }
                      className="truncate text-[15px] font-semibold text-[var(--do)] underline underline-offset-4 hover:text-[var(--do-dam)]"
                    >
                      {rawShopeeUrl}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--xam-input)] bg-[var(--trang)] px-2.5 py-1.5 text-[15px] font-semibold text-[var(--den)] transition-colors hover:border-[var(--den)]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--do)]" aria-hidden="true" />
                          <span>Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Chép link</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[var(--xam-chu)]">
                    Gian hàng chính hãng <strong>VINALSTAR</strong> trên Shopee — áp dụng đầy đủ
                    chính sách kiểm tra và bảo hành từ Công ty TNHH VINAL.
                  </p>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ShopeeCartContext.Provider>
  );
}

export function useShopeeCart() {
  return useContext(ShopeeCartContext);
}

interface AddToCartShopeeButtonProps {
  item: ShopeeModalProduct;
  label?: string;
  className?: string;
}

/**
 * Nút đỏ "Mua trên Shopee"
 * Khi bấm mở hộp thoại hiển thị đường dẫn mua sản phẩm trên sàn Shopee.
 */
export function AddToCartShopeeButton({
  item,
  label = 'Mua trên Shopee',
  className = '',
}: AddToCartShopeeButtonProps) {
  const { openShopeeModal } = useShopeeCart();

  return (
    <button
      type="button"
      onClick={() => openShopeeModal(item)}
      className={`btn-primary px-6 text-[15px] ${className}`}
    >
      <span>{label}</span>
      <ExternalLink className="h-[17px] w-[17px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
