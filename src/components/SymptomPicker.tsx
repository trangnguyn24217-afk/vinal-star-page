import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { CHUYEN_GAP } from '../data/chuyen-gap';
import { Anh } from './Anh';

/**
 * Bốn dấu hiệu quen thuộc trên xe. Rê chuột hoặc dùng phím Tab tới dòng nào thì ảnh bên cạnh
 * đổi theo dòng đó; bấm vào thì mở câu chuyện giải thích.
 */
export function SymptomPicker({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [active, setActive] = useState(0);

  return (
    <section
      id="chuyen-gi"
      aria-labelledby="tieu-de-chuyen-gi"
      className="cho-neo mang mang-suong nhip"
    >
      <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h2 id="tieu-de-chuyen-gi">Xe bạn đang gặp chuyện gì?</h2>
          <ul className="mt-6 border-t border-[var(--xam-nhat)] md:mt-8">
            {CHUYEN_GAP.map((item, i) => {
              const path = `/cau-chuyen/${item.cau_chuyen}`;
              return (
                <li key={item.cau_chuyen} className="border-b border-[var(--xam-nhat)]">
                  <a
                    href={path}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(path);
                    }}
                    className="the-anh group grid grid-cols-[88px_minmax(0,1fr)_auto] items-center gap-4 py-4 md:py-5 lg:grid-cols-[minmax(0,1fr)_auto]"
                  >
                    <span className="block aspect-[4/3] overflow-hidden lg:hidden">
                      <Anh
                        image={item.anh}
                        decorative
                        sizes="88px"
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <span>
                      <h3 className="text-[19px] leading-[1.35] md:text-[26px]">{item.dau_hieu}</h3>
                      <span className="mt-1 block text-[16px] leading-[1.5] text-[var(--xam-chu)] md:text-[17px]">
                        {item.nguyen_do}
                      </span>
                    </span>
                    <ChevronRight
                      className="mui-ten h-6 w-6 text-[var(--do)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div aria-hidden="true" className="relative hidden overflow-hidden lg:col-span-5 lg:block">
          {CHUYEN_GAP.map((item, i) => (
            <Anh
              key={item.cau_chuyen}
              image={item.anh}
              decorative
              sizes="460px"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                i === active ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
