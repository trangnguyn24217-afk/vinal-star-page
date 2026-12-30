import { useState } from 'react';
import { trackEvent } from '../utils/tracking';
import { LienKet } from './LienKet';

/** Bảy cỡ gạt mưa đang bán, đổi sẵn inch sang mm. */
const CO = [
  [14, 350],
  [16, 400],
  [18, 450],
  [20, 500],
  [22, 550],
  [24, 600],
  [26, 650],
] as const;

const BEN = ['Bên lái', 'Bên phụ'] as const;

/** Khách chọn cỡ từng bên để nhớ khi sang Shopee, vì hai bên thường khác cỡ. */
export function ChonCoGat({
  value,
  onChange,
  onNavigate,
  position,
}: {
  value: (number | null)[];
  onChange: (value: (number | null)[]) => void;
  onNavigate: (path: string) => void;
  position: string;
}) {
  const [daDung, setDaDung] = useState(false);

  return (
    <div className="mt-6">
      {BEN.map((ben, b) => (
        <fieldset key={ben} className={b ? 'mt-4' : ''}>
          <legend className="text-[16px]">
            {ben}
            {value[b] && (
              <span className="font-semibold">
                : {value[b]} inch ({CO.find((c) => c[0] === value[b])![1]} mm)
              </span>
            )}
          </legend>
          <div className="mt-2 grid grid-cols-7">
            {CO.map(([inch]) => {
              const on = value[b] === inch;
              return (
                <button
                  key={inch}
                  type="button"
                  aria-pressed={on}
                  aria-label={`${ben} ${inch} inch`}
                  onClick={() => {
                    onChange(value.map((v, i) => (i === b ? (on ? null : inch) : v)));
                    if (!daDung) {
                      setDaDung(true);
                      trackEvent('chon_co_gat', { vi_tri: position });
                    }
                  }}
                  className={`-ml-px min-h-[46px] border text-[16px] tabular-nums first:ml-0 transition-colors duration-[180ms] ${
                    on
                      ? 'relative z-10 border-[var(--do)] bg-[var(--do)] font-semibold text-white'
                      : 'border-[var(--xam-input)] hover:text-[var(--do)]'
                  }`}
                >
                  {inch}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
      <LienKet
        href="/kien-thuc/cach-chon-kich-thuoc-gat-mua"
        onNavigate={onNavigate}
        className="mt-1"
      >
        Cách đo cỡ gạt trên xe
      </LienKet>
    </div>
  );
}

/** "Bên lái 24 inch, bên phụ 16 inch"; chưa chọn thì trả về chuỗi rỗng. */
export function moTaCo(value: (number | null)[]): string {
  return value
    .map((v, i) => (v ? `${BEN[i].toLowerCase()} ${v} inch` : ''))
    .filter(Boolean)
    .join(', ');
}
