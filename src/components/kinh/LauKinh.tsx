import { useRef, useState } from 'react';
import { IMAGES } from '../../data/images';
import { trackEvent } from '../../utils/tracking';
import { Anh } from '../Anh';
import { useCanhKinh } from './dung-kinh';

/**
 * Khách tự tay lau tấm kính bám màng dầu để thấy vì sao đèn bị loang.
 * Đây là hình minh họa hiện tượng, có ghi rõ bên dưới, không phải ảnh kết quả của sản phẩm.
 */
export function LauKinh({ position }: { position: string }) {
  const { canvasRef, canhRef, sanSang } = useCanhKinh('dau');
  const diemCu = useRef<{ x: number; y: number } | null>(null);
  const [daCham, setDaCham] = useState(false);
  const [daSach, setDaSach] = useState(false);

  const diem = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height };
  };

  const batDau = () => {
    if (daCham) return;
    setDaCham(true);
    trackEvent('lau_kinh', { vi_tri: position });
  };

  const lau = (e: React.PointerEvent<HTMLCanvasElement>) => {
    // Chuột chỉ cần rê qua; ngón tay thì chạm và kéo ngang
    const p = diem(e);
    const cu = diemCu.current ?? p;
    diemCu.current = p;
    if (!canhRef.current) return;
    batDau();
    canhRef.current.lau(cu.x, cu.y, p.x, p.y);
  };

  const kiemTra = () => {
    diemCu.current = null;
    if (canhRef.current && canhRef.current.phanDaLau() > 0.5) setDaSach(true);
  };

  return (
    <figure>
      <div className="relative aspect-[4/5] overflow-hidden bg-[#0d0e10] sm:aspect-[16/10]">
        <Anh
          image={IMAGES.kinhDauDem}
          sizes="(max-width: 1024px) 100vw, 760px"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          onPointerDown={lau}
          onPointerMove={lau}
          onPointerUp={kiemTra}
          onPointerLeave={kiemTra}
          onPointerCancel={kiemTra}
          className={`lau-kinh absolute inset-0 h-full w-full transition-opacity duration-700 ${
            sanSang ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        />
        {sanSang && !daCham && (
          <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-5 pt-16 text-[19px] font-semibold text-white md:px-7 md:pb-7 md:text-[22px]">
            Rê tay trên kính để lau
          </p>
        )}
      </div>
      <figcaption className="mt-4 flex flex-col gap-x-8 gap-y-1 md:flex-row md:items-start md:justify-between">
        <span className="max-w-[52ch] text-[16px] leading-[1.6] text-[var(--xam-chu)]" aria-live="polite">
          {daSach
            ? 'Đèn vẫn sáng như cũ. Chỉ có tấm kính là khác.'
            : 'Hình minh họa vì sao màng dầu làm đèn loang, không phải ảnh kết quả của sản phẩm.'}
        </span>
        {sanSang && (
          <button
            type="button"
            className="lien-ket shrink-0"
            onClick={() => {
              if (daSach) {
                canhRef.current?.lamLai();
                setDaSach(false);
              } else {
                batDau();
                canhRef.current?.lauHet();
                setDaSach(true);
              }
            }}
          >
            {daSach ? 'Xem lại kính bám dầu' : 'Lau cả tấm kính'}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
