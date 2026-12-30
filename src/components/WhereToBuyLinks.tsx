import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { buildUtmUrl, getReadyChannels } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { RevealItem, RevealStagger } from './MotionPrimitives';

interface WhereToBuyLinksProps {
  pageCampaign: string;
  onNavigate?: (path: string) => void;
  className?: string;
}

/**
 * Khối Kênh phân phối chính hãng: Facebook, Shopee, TikTok Shop và Hệ thống đại lý.
 */
export function WhereToBuyLinks({
  pageCampaign,
  onNavigate,
  className = '',
}: WhereToBuyLinksProps) {
  const channels = getReadyChannels();
  if (channels.length === 0) return null;

  return (
    <RevealStagger
      className={`grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      {channels.map((channel) => {
        if (channel.loai === 'internal') {
          return (
            <RevealItem key={channel.id} className="h-full">
              <a
                href={channel.url}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(channel.url);
                  }
                }}
                className="btn-arrow-trigger group flex h-full flex-col justify-between"
              >
                <div>
                  <h3 className="text-[20px] font-bold text-[var(--den)] transition-colors duration-[180ms] group-hover:text-[var(--do)]">
                    {channel.ten}
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.55] text-[var(--xam-chu)]">
                    {channel.mo_ta}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[16px] text-[var(--do)]">
                  <span>Liên hệ hợp tác đại lý</span>
                  <ArrowRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </RevealItem>
          );
        }

        const readyUrl = buildUtmUrl(channel.url, pageCampaign);

        return (
          <RevealItem key={channel.id} className="h-full">
              <a
                href={readyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('click_kenh_phan_phoi', {
                    vi_tri: pageCampaign,
                    kenh: channel.ten,
                  })
                }
                className="btn-arrow-trigger group flex h-full flex-col justify-between"
              >
                <div>
                  <h3 className="text-[20px] font-bold text-[var(--den)] transition-colors duration-[180ms] group-hover:text-[var(--do)]">
                    {channel.ten}
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.55] text-[var(--xam-chu)]">
                    {channel.mo_ta}
                  </p>
                </div>
                <span className="lien-ket mt-2">
                  <span>Mở {channel.ten}</span>
                  <ArrowUpRight className="h-[1.05em] w-[1.05em]" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </a>
            </RevealItem>
        );
      })}
    </RevealStagger>
  );
}
