import { useEffect, useState } from 'react';
import {
  getAnalyticsConsent,
  hasConfiguredTracking,
  loadConsentedTracking,
  setAnalyticsConsent,
} from '../utils/tracking';

/**
 * Thanh xin phép đo lường:
 * - Tự ẩn khi chưa điền mã đo lường nào.
 * - Chỉ nạp mã đo lường sau khi khách bấm nút "Đồng ý".
 */
export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasConfiguredTracking()) return;
    const status = getAnalyticsConsent();
    if (status === 'granted') {
      loadConsentedTracking();
    } else if (status === 'unset') {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Tùy chọn đo lường truy cập"
      data-testid="analytics-consent-banner"
      className="surface-dark fixed bottom-[64px] left-4 right-4 z-50 mx-auto max-w-[680px] border border-[var(--xam-dam)] bg-[var(--den)] p-4 text-[var(--trang)] shadow-xl md:bottom-6 md:left-6 md:right-auto"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-[1.55] text-[var(--trang)]">
          Web dùng công cụ của Google, Meta và TikTok để đếm lượt xem và đo quảng cáo. Bạn có đồng ý
          không? Từ chối vẫn xem web bình thường.
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setAnalyticsConsent('denied');
              setVisible(false);
            }}
            className="min-h-[44px] border border-[var(--xam-nhat)] px-4 text-[13px] font-semibold text-[var(--trang)] transition-colors duration-[150ms] hover:bg-[var(--den-lop)]"
          >
            Từ chối
          </button>
          <button
            type="button"
            onClick={() => {
              setAnalyticsConsent('granted');
              setVisible(false);
            }}
            className="btn-primary min-h-[44px] px-4 text-[13px]"
          >
            Đồng ý
          </button>
        </div>
      </div>
    </aside>
  );
}
