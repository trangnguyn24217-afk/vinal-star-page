import { useEffect, useRef, useState } from 'react';
import type { CanhKinh, KieuKinh } from './canh-kinh';

/** Khách tắt chuyển động hoặc bật tiết kiệm dữ liệu thì chỉ xem ảnh tĩnh. */
function nenDungAnhTinh(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection?.saveData)
  );
}

/**
 * Gắn cảnh kính vào thẻ canvas. Phần vẽ tải riêng sau khi trang đã hiện, chỉ chạy khi khung hình
 * nằm trong màn hình và tab đang mở.
 */
export function useCanhKinh(kieu: KieuKinh) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canhRef = useRef<CanhKinh | null>(null);
  const tamDungRef = useRef(false);
  const capNhatRef = useRef<() => void>(() => undefined);
  const [sanSang, setSanSang] = useState(false);
  const [tamDung, setTamDung] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof IntersectionObserver === 'undefined' || nenDungAnhTinh()) return;
    let huy = false;
    let trongKhung = false;
    let dangTai = false;

    const capNhat = () => {
      const canh = canhRef.current;
      if (!canh) return;
      if (trongKhung && !document.hidden && !tamDungRef.current) canh.chay();
      else canh.dung();
    };
    capNhatRef.current = capNhat;

    const tai = async () => {
      if (dangTai) return;
      dangTai = true;
      const { taoCanhKinh } = await import('./canh-kinh');
      if (huy) return;
      canhRef.current = taoCanhKinh(canvas, {
        kieu,
        onSanSang: () => setSanSang(true),
        onQuaCham: () => {
          canhRef.current?.huy();
          canhRef.current = null;
          setSanSang(false);
        },
      });
      capNhat();
    };

    const observer = new IntersectionObserver(([entry]) => {
      trongKhung = entry.isIntersecting;
      if (trongKhung) void tai();
      capNhat();
    });
    observer.observe(canvas);
    document.addEventListener('visibilitychange', capNhat);

    return () => {
      huy = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', capNhat);
      canhRef.current?.huy();
      canhRef.current = null;
    };
  }, [kieu]);

  const doiTamDung = () => {
    tamDungRef.current = !tamDungRef.current;
    setTamDung(tamDungRef.current);
    capNhatRef.current();
  };

  return { canvasRef, canhRef, sanSang, tamDung, doiTamDung };
}
