import { Plus } from 'lucide-react';
import type { FaqItem } from '../data/products';

/** Hỏi đáp dạng mở ra, đóng lại; dùng thẻ details nên chạy cả khi tắt JavaScript. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
      {items.map((item) => (
        <details key={item.hoi} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[17px] font-semibold leading-[1.5] transition-colors duration-[180ms] hover:text-[var(--do)] md:py-6 md:text-[19px] [&::-webkit-details-marker]:hidden">
            <span>{item.hoi}</span>
            <Plus
              className="mt-1 h-5 w-5 shrink-0 text-[var(--do)] transition-transform duration-[250ms] group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-[68ch] pb-6 text-[16px] leading-[1.75] text-[var(--xam-chu)]">
            {item.dap}
          </p>
        </details>
      ))}
    </div>
  );
}
