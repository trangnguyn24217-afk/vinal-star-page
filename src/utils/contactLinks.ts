import { config } from '../config';
import { buildUtmUrl, hasExternalUrl } from './siteLogic';

/** Link mở Zalo theo số điện thoại; trả về '' khi chưa điền hoặc điền sai. */
export function getZaloUrl(raw: string = config.ZALO_SDT): string {
  const digits = (raw || '').replace(/\D/g, '').replace(/^84/, '0');
  return /^0\d{9}$/.test(digits) ? `https://zalo.me/${digits}` : '';
}

export function getMessengerUrl(): string {
  return hasExternalUrl(config.MESSENGER_URL) ? config.MESSENGER_URL.trim() : '';
}

/** Kênh nhắn tin chính: ưu tiên Zalo, chưa có Zalo thì dùng Messenger. */
export function getMainChat(): { ten: 'Zalo' | 'Messenger'; url: string } | null {
  const zalo = getZaloUrl();
  if (zalo) return { ten: 'Zalo', url: zalo };
  const messenger = getMessengerUrl();
  return messenger ? { ten: 'Messenger', url: messenger } : null;
}

export function getOrderUrl(campaign: string): string {
  return hasExternalUrl(config.WEB_DAT_HANG_URL)
    ? buildUtmUrl(config.WEB_DAT_HANG_URL, campaign)
    : '';
}

export function getLookupUrl(campaign: string): string {
  return hasExternalUrl(config.WEB_TRA_CUU_URL)
    ? buildUtmUrl(config.WEB_TRA_CUU_URL, campaign)
    : '';
}

export function getMapsUrl(): string {
  return hasExternalUrl(config.GOOGLE_MAPS_URL) ? config.GOOGLE_MAPS_URL.trim() : '';
}

/** Link nhúng bản đồ theo tọa độ "vĩ độ,kinh độ"; trả về '' khi để trống hoặc sai dạng. */
export function getMapsEmbedUrl(raw: string = config.GOOGLE_MAPS_TOA_DO): string {
  const point = (raw || '').replace(/\s/g, '');
  return /^-?\d{1,2}\.\d+,-?\d{1,3}\.\d+$/.test(point)
    ? `https://www.google.com/maps?q=${encodeURIComponent(point)}&z=17&hl=vi&output=embed`
    : '';
}
