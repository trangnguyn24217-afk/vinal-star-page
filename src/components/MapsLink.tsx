import { MapPinned } from 'lucide-react';
import { getMapsUrl } from '../utils/contactLinks';
import { trackEvent } from '../utils/tracking';

/** Link "Chỉ đường" mở Google Maps. Chưa có link trong config.js thì tự ẩn. */
export function MapsLink({ position, className = '' }: { position: string; className?: string }) {
  const url = getMapsUrl();
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('click_chi_duong', { vi_tri: position })}
      className={`inline-flex min-h-[44px] items-center gap-2 font-semibold text-[var(--do)] underline-offset-4 hover:underline ${className}`}
    >
      <MapPinned className="h-4 w-4" aria-hidden="true" />
      <span>Chỉ đường</span>
    </a>
  );
}
