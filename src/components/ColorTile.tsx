import { ChevronRight, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Mang } from './ToiGian';

interface ColorTileProps {
  mang: Mang;
  title: ReactNode;
  label: ReactNode;
  description?: ReactNode;
  href: string;
  /** Có hàm này thì chuyển trang trong web; không có thì là số gọi */
  onNavigate?: (path: string) => void;
  onClick?: () => void;
}

/** Ô màu lớn dẫn khách tới một việc duy nhất. */
export function ColorTile({
  mang,
  title,
  description,
  label,
  href,
  onNavigate,
  onClick,
}: ColorTileProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.();
        if (onNavigate) {
          e.preventDefault();
          onNavigate(href);
        }
      }}
      className={`o-mau group mang mang-${mang} block p-7 md:p-8`}
    >
      <h2 className="text-[27px] leading-[1.3] md:text-[32px]">{title}</h2>
      {description && (
        <span className="mt-2 block max-w-[48ch] text-[17px] leading-[1.6] text-[var(--xam-chu)]">
          {description}
        </span>
      )}
      <span className="mt-2 inline-flex min-h-[32px] items-center gap-1.5 text-[17px] group-hover:underline group-hover:underline-offset-4">
        {!onNavigate && <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
        {label}
        {onNavigate && (
          <ChevronRight
            className="h-[1.1em] w-[1.1em] transition-transform duration-[180ms] group-hover:translate-x-1"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        )}
      </span>
    </a>
  );
}
