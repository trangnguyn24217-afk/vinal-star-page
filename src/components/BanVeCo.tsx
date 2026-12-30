import { useState } from 'react';
import type { Product } from '../data/products';
import { ChonCoGat, moTaCo } from './ChonCoGat';
import { AddToCartShopeeButton } from './ShopeeCartModal';

const MM: Record<number, number> = { 14: 350, 16: 400, 18: 450, 20: 500, 22: 550, 24: 600, 26: 650 };

/** Kính lái vẽ bằng đơn vị milimét, nên lưỡi gạt trong hình dài đúng tỉ lệ so với nhau và với kính. */
const KINH = 'M178 52 Q725 -8 1272 52 L1424 742 Q725 842 26 742 Z';
const TRUC = [
  { x: 330, y: 846 },
  { x: 846, y: 860 },
];
/** Khoảng từ trục quay tới đầu dưới của lưỡi gạt */
const TAY = 92;
const GOC = [-6, 90] as const;
const GOC_VE = 26;

const diem = (x: number, y: number, r: number, goc: number) => {
  const a = (goc * Math.PI) / 180;
  return `${(x + r * Math.sin(a)).toFixed(1)} ${(y - r * Math.cos(a)).toFixed(1)}`;
};

function quat(x: number, y: number, dai: number): string {
  const r1 = TAY;
  const r2 = TAY + dai;
  return `M${diem(x, y, r1, GOC[0])} L${diem(x, y, r2, GOC[0])} A${r2} ${r2} 0 0 1 ${diem(x, y, r2, GOC[1])} L${diem(x, y, r1, GOC[1])} A${r1} ${r1} 0 0 0 ${diem(x, y, r1, GOC[0])} Z`;
}

/** Bản vẽ kính lái: khách chọn cỡ từng bên và thấy ngay phần kính được gạt sạch. */
export function BanVeCo({
  product,
  onNavigate,
}: {
  product: Product;
  onNavigate: (path: string) => void;
}) {
  const [co, setCo] = useState<(number | null)[]>([null, null]);
  const daChon = co.some(Boolean);
  // Chưa chọn thì vẽ sẵn một cặp hai bên khác cỡ làm ví dụ
  const ve = co.map((v, i) => v ?? (daChon ? null : [24, 16][i]));

  return (
    <section aria-labelledby="ban-ve-co" className="mang mang-suong nhip-lon">
      <div className="khung grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-4">
          <h2 id="ban-ve-co">Hai bên kính, hai cỡ gạt</h2>
          <p className="mt-5 text-[18px] leading-[1.6] text-[var(--xam-chu)]">
            Bên lái và bên phụ thường khác cỡ. Chọn cỡ của xe bạn để xem lưỡi gạt phủ tới đâu.
          </p>
          <ChonCoGat value={co} onChange={setCo} onNavigate={onNavigate} position="ban_ve_co" />
          <AddToCartShopeeButton
            className="mt-4 w-full !min-h-[52px] sm:w-auto"
            item={{
              slug: product.slug,
              name: product.ten_dong,
              subtitle: product.cau_ngan,
              sku: product.ma,
              image: product.anh_tach_nen,
              position: 'ban_ve_co',
              nhac: moTaCo(co),
            }}
          />
        </div>
        <figure className="lg:col-span-8">
          <svg
            viewBox="0 0 1450 900"
            className="block w-full"
            role="img"
            aria-label={
              daChon
                ? `Kính lái với gạt mưa ${moTaCo(co)}`
                : 'Kính lái với ví dụ gạt mưa bên lái 24 inch, bên phụ 16 inch'
            }
          >
            <clipPath id="khuon-kinh">
              <path d={KINH} />
            </clipPath>
            <path d={KINH} fill="#d3d5d7" />
            <g clipPath="url(#khuon-kinh)" fill="#ffffff">
              {ve.map((v, i) => v && <path key={i} d={quat(TRUC[i].x, TRUC[i].y, MM[v])} className="hien-quat" />)}
            </g>
            <path d={KINH} fill="none" stroke="#161617" strokeWidth="5" />
            {ve.map((v, i) => {
              if (!v) return null;
              const { x, y } = TRUC[i];
              const dai = MM[v];
              return (
                <g key={i} transform={`rotate(${GOC_VE} ${x} ${y})`}>
                  <line x1={x} y1={y} x2={x} y2={y - TAY - dai / 2} stroke="#161617" strokeWidth="9" />
                  <rect
                    x={x - 10}
                    y={y - TAY - dai}
                    width="20"
                    height={dai}
                    fill={daChon ? '#b8161b' : '#161617'}
                  />
                  <circle cx={x} cy={y} r="17" fill="#161617" />
                </g>
              );
            })}
          </svg>
          <figcaption className="mt-4 text-[15px] leading-[1.5] text-[var(--xam-chu)]">
            {daChon ? '' : 'Đang vẽ ví dụ 24 và 16 inch. '}
            Chiều dài lưỡi gạt vẽ đúng tỉ lệ theo milimét. Hình kính và góc quét chỉ để minh họa.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
