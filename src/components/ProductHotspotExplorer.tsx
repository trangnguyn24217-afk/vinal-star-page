import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import type { ImageEntry } from '../data/images';
import type { ProductHotspot } from '../data/products';
import { Anh } from './Anh';
import { RevealBlock, SectionHeading } from './MotionPrimitives';

interface ProductHotspotExplorerProps {
  productName: string;
  image: ImageEntry;
  hotspots: ProductHotspot[];
}

/**
 * CẤU TẠO SẢN PHẨM: ảnh lớn có điểm chạm, danh sách bộ phận bên cạnh.
 * Chọn ở ảnh hay ở danh sách đều được, hai bên sáng cùng lúc.
 */
export function ProductHotspotExplorer({
  productName,
  image,
  hotspots,
}: ProductHotspotExplorerProps) {
  const [activeId, setActiveId] = useState<string | undefined>(hotspots[0]?.id);

  useEffect(() => {
    setActiveId(hotspots[0]?.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productName]);

  if (!hotspots.length) return null;

  return (
    <section aria-labelledby="cau-tao" className="mang mang-suong nhip">
      <div className="khung">
        <SectionHeading id="cau-tao" title="Cấu tạo" />

        <div className="mt-10 grid grid-cols-1 items-center gap-10 md:mt-14 lg:grid-cols-12 lg:gap-16">
          <RevealBlock
            className={`nen-studio flex justify-center overflow-hidden px-6 pt-10 md:pt-14 lg:col-span-7 ${
              image.src.includes('aeroglide') ? '' : 'pb-10 md:pb-14'
            }`}
          >
            <div className="relative">
              <Anh
                image={image}
                sizes="(max-width: 1024px) 90vw, 620px"
                className="bong-san-pham h-[min(72vw,620px)] w-auto max-w-full object-contain"
              />
              {hotspots.map((spot) => {
                const active = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    aria-pressed={active}
                    aria-label={spot.tieu_de}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="hotspot-ripple-ring absolute h-8 w-8 rounded-full bg-[var(--do)]"
                      />
                    )}
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--trang)] text-[var(--trang)] shadow-md transition-colors duration-[180ms] ${
                        active ? 'bg-[var(--do)]' : 'bg-[var(--den)] hover:bg-[var(--do)]'
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </RevealBlock>

          <ul className="divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)] lg:col-span-5">
            {hotspots.map((spot) => {
              const active = spot.id === activeId;
              return (
                <li key={spot.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    onMouseEnter={() => setActiveId(spot.id)}
                    aria-pressed={active}
                    className="block w-full py-5 text-left md:py-6"
                  >
                    <span
                      className={`font-display block text-[19px] font-bold leading-[1.3] transition-colors duration-[180ms] md:text-[22px] ${
                        active ? 'text-[var(--do)]' : 'text-[var(--den)]'
                      }`}
                    >
                      {spot.tieu_de}
                    </span>
                    <span className="mt-1.5 block text-[15px] leading-[1.65] text-[var(--xam-chu)] md:text-[16px]">
                      {spot.mo_ta}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
