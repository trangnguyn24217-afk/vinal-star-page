import { ArrowUpRight, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface LienKetProps {
  href: string;
  children: ReactNode;
  /** Có hàm này thì chuyển trang trong web; không có thì mở tab mới */
  onNavigate?: (path: string) => void;
  onClick?: () => void;
  className?: string;
}

/** Liên kết chữ có mũi tên nhỏ, dùng cho mọi chỗ dẫn khách đi tiếp. */
export function LienKet({ href, children, onNavigate, onClick, className = '' }: LienKetProps) {
  return (
    <a
      href={href}
      {...(onNavigate ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      onClick={(e) => {
        onClick?.();
        if (onNavigate) {
          e.preventDefault();
          onNavigate(href);
        }
      }}
      className={`lien-ket ${className}`}
    >
      <span>{children}</span>
      {onNavigate ? (
        <ChevronRight className="mui-ten h-[1.15em] w-[1.15em]" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <ArrowUpRight className="h-[1.05em] w-[1.05em]" strokeWidth={1.75} aria-hidden="true" />
      )}
    </a>
  );
}
