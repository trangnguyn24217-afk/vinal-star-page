import { ArrowRight, ArrowUpRight, Building2 } from 'lucide-react';
import type { DistributionChannel } from '../config';
import { buildUtmUrl, getReadyChannels } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { RevealItem, RevealStagger } from './MotionPrimitives';

interface WhereToBuyLinksProps {
  pageCampaign: string;
  onNavigate?: (path: string) => void;
  className?: string;
}

function ChannelMark({ id }: { id: DistributionChannel['id'] }) {
  const baseClass =
    'inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--den)] text-[var(--trang)]';

  switch (id) {
    case 'facebook':
      return <span className={`${baseClass} text-[17px] font-extrabold`}>f</span>;
    case 'shopee':
      return <span className={`${baseClass} text-[15px] font-extrabold`}>S</span>;
    case 'tiktokshop':
      return <span className={`${baseClass} text-[12px] font-extrabold tracking-tight`}>TT</span>;
    case 'dai-ly':
    default:
      return (
        <span className={baseClass}>
          <Building2 className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
        </span>
      );
  }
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
      className={`grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 ${className}`}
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
                  <div className="flex items-center justify-between gap-3">
                    <ChannelMark id={channel.id} />
                    <ArrowRight
                      className="btn-arrow h-4 w-4 text-[var(--do)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 text-[20px] font-bold text-[var(--den)] transition-colors duration-[180ms] group-hover:text-[var(--do)]">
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
                  <div className="flex items-center justify-between gap-3">
                    <ChannelMark id={channel.id} />
                    <ArrowUpRight
                      className="btn-arrow h-4 w-4 text-[var(--do)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 text-[20px] font-bold text-[var(--den)] transition-colors duration-[180ms] group-hover:text-[var(--do)]">
                    {channel.ten}
                  </h3>
                  <p className="mt-1.5 text-[16px] leading-[1.55] text-[var(--xam-chu)]">
                    {channel.mo_ta}
                  </p>
                </div>
                <span className="mt-4 text-[16px] text-[var(--do)]">
                  Mở kênh chính hãng
                </span>
              </a>
            </RevealItem>
        );
      })}
    </RevealStagger>
  );
}
