import { config } from '../config';
import type { RouteSeoData } from './siteLogic';

export type TrackingEventName =
  | 'click_kenh_phan_phoi'
  | 'click_goi'
  | 'click_nhan_tin'
  | 'click_dat_hang'
  | 'click_trang_san_pham'
  | 'click_tra_cuu'
  | 'click_chi_duong'
  | 'gui_form'
  | 'vehicle_lookup'
  | 'product_compare'
  | 'dealer_search'
  | 'download_document'
  | 'campaign_cta'
  | 'kham_xe'
  | 'chep_loi_nhan'
  | 'lau_kinh'
  | 'chon_co_gat';

export type ConsentStatus = 'unset' | 'granted' | 'denied';

export const ANALYTICS_CONSENT_KEY = 'vinalauto_ga4_consent_v1';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __vinalGa4Loaded?: boolean;
    __vinalAdsLoaded?: boolean;
    fbq?: ((...args: unknown[]) => void) & Record<string, unknown>;
    _fbq?: unknown;
    ttq?: Record<string, unknown> & {
      page?: () => void;
      track?: (event: string, params?: Record<string, unknown>) => void;
    };
    TiktokAnalyticsObject?: string;
  }
}

/** Có ít nhất một mã đo lường (GA4, Meta Pixel, TikTok Pixel) thì mới cần xin phép khách */
export function hasConfiguredTracking(): boolean {
  return [config.GA4_ID, config.META_PIXEL_ID, config.TIKTOK_PIXEL_ID].some((id) =>
    Boolean(id && id.trim())
  );
}

export function getAnalyticsConsent(): ConsentStatus {
  if (typeof window === 'undefined') return 'unset';
  try {
    const val = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (val === 'granted' || val === 'denied') return val;
    return 'unset';
  } catch {
    return 'unset';
  }
}

export function setAnalyticsConsent(status: 'granted' | 'denied'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, status);
  } catch {
    // Ignore storage quota / private mode errors
  }
  if (status === 'granted') {
    loadConsentedTracking();
  }
}

/** Nạp mọi mã đo lường đã điền. Không làm gì khi khách chưa đồng ý. */
export function loadConsentedTracking(): void {
  loadConsentedGa4();
  loadConsentedPixels();
}

function addScript(src: string): void {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

/** Nạp Meta Pixel và TikTok Pixel sau khi khách bấm "Đồng ý". */
function loadConsentedPixels(): void {
  if (typeof window === 'undefined' || getAnalyticsConsent() !== 'granted') return;
  if (window.__vinalAdsLoaded) return;
  window.__vinalAdsLoaded = true;

  const metaId = (config.META_PIXEL_ID || '').trim();
  if (/^\d{10,20}$/.test(metaId)) {
    const queue: unknown[][] = [];
    const fbq = function (...args: unknown[]) {
      const call = (fbq as unknown as { callMethod?: (...a: unknown[]) => void }).callMethod;
      if (call) call.apply(fbq, args);
      else queue.push(args);
    } as unknown as NonNullable<Window['fbq']>;
    Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue });
    window.fbq = fbq;
    window._fbq = fbq;
    addScript('https://connect.facebook.net/vi_VN/fbevents.js');
    fbq('set', 'autoConfig', false, metaId);
    fbq('init', metaId);
    fbq('track', 'PageView');
  }

  const tiktokId = (config.TIKTOK_PIXEL_ID || '').trim();
  if (/^[A-Z0-9]{10,30}$/i.test(tiktokId)) {
    window.TiktokAnalyticsObject = 'ttq';
    const calls: unknown[][] = [];
    const ttq = calls as unknown as NonNullable<Window['ttq']>;
    for (const method of ['page', 'track', 'identify', 'ready']) {
      ttq[method] = (...args: unknown[]) => {
        calls.push([method, ...args]);
      };
    }
    ttq._i = { [tiktokId]: Object.assign([], { _u: 'https://analytics.tiktok.com/i18n/pixel/events.js' }) };
    ttq._t = { [tiktokId]: Date.now() };
    ttq._o = { [tiktokId]: {} };
    window.ttq = ttq;
    addScript(
      `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${encodeURIComponent(tiktokId)}&lib=ttq`
    );
    ttq.page?.();
  }
}

/** Báo lượt xem trang khi khách chuyển trang mà không tải lại web. */
export function trackPixelPageView(): void {
  if (typeof window === 'undefined') return;
  try {
    window.fbq?.('track', 'PageView');
    window.ttq?.page?.();
  } catch {
    // Không làm gián đoạn thao tác của người dùng
  }
}

/** Sự kiện trên web tương ứng với sự kiện chuẩn của Meta và TikTok */
const PIXEL_EVENTS: Partial<Record<TrackingEventName, { meta: string; tiktok: string }>> = {
  click_goi: { meta: 'Contact', tiktok: 'Contact' },
  click_nhan_tin: { meta: 'Contact', tiktok: 'Contact' },
  gui_form: { meta: 'Lead', tiktok: 'SubmitForm' },
};

/**
 * Nạp Google Analytics 4 theo config.GA4_ID.
 * CHỈ tải script sau khi khách bấm "Đồng ý".
 */
export function loadConsentedGa4(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (getAnalyticsConsent() !== 'granted') return;
  if (window.__vinalGa4Loaded) return;

  const ga4Id = (config.GA4_ID || '').trim();
  if (!ga4Id || !/^G-[A-Z0-9]+$/i.test(ga4Id)) return;

  window.__vinalGa4Loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', ga4Id, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
  document.head.appendChild(script);
}

/** Ghi nhận sự kiện (chỉ gửi 3P khi đã đồng ý; đồng thời tổng hợp ẩn danh 1P về Brand Hub) */
export function trackEvent(
  eventName: TrackingEventName,
  params: Record<string, string | number> = {}
): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
    const pixel = PIXEL_EVENTS[eventName];
    if (pixel) {
      window.fbq?.('track', pixel.meta);
      window.ttq?.track?.(pixel.tiktok);
    }
    const label = Object.values(params)
      .slice(0, 2)
      .map((v) => String(v))
      .join(' · ');
    void fetch('/api/analytics/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        eventName,
        path: window.location.pathname || '/',
        label,
      }),
    }).catch(() => undefined);
  } catch {
    // Không làm gián đoạn thao tác của người dùng
  }
}

function upsertMeta(attr: 'name' | 'property', key: string, value: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

/** Đồng bộ thẻ SEO & JSON-LD trên trình duyệt khi điều hướng SPA */
export function syncDocumentHead(seo: RouteSeoData): void {
  if (typeof document === 'undefined') return;

  document.title = seo.title;
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'robots', seo.robots);
  upsertMeta('property', 'og:type', seo.ogType);
  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:url', seo.canonicalUrl);
  upsertMeta('property', 'og:image', seo.ogImage);
  upsertMeta('property', 'og:image:type', 'image/jpeg');
  upsertMeta('property', 'og:image:width', '1200');
  upsertMeta('property', 'og:image:height', '630');
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', seo.ogImage);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', seo.canonicalUrl);

  document.head
    .querySelectorAll('script[type="application/ld+json"][data-vinal-ld="true"]')
    .forEach((el) => el.remove());

  for (const block of seo.jsonLdBlocks) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-vinal-ld', 'true');
    script.textContent = JSON.stringify(block);
    document.head.appendChild(script);
  }
}
