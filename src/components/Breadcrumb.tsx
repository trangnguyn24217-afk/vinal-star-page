import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '../utils/siteLogic';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
  variant?: 'light' | 'dark';
}

export function Breadcrumb({ items, onNavigate, variant = 'light' }: BreadcrumbProps) {
  if (items.length <= 1) return null;

  const isDark = variant === 'dark';

  return (
    <nav aria-label="Đường dẫn trang" className="mb-2">
      <ol
        className={`flex flex-wrap items-center gap-x-2 text-[15px] ${
          isDark ? 'text-[var(--xam)]' : 'text-[var(--xam-chu)]'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isDark ? 'text-[var(--xam)]' : 'text-[var(--xam)]'
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.path ? (
                <span
                  aria-current="page"
                  className={`font-medium ${isDark ? 'text-[var(--trang)]' : 'text-[var(--den)]'}`}
                >
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path!);
                  }}
                  className={`inline-flex min-h-[40px] items-center transition-colors duration-[180ms] hover:underline ${
                    isDark ? 'hover:text-[var(--trang)]' : 'hover:text-[var(--do)]'
                  }`}
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
