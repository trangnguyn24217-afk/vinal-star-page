import { flushSync } from 'react-dom';

type DocumentCoChuyenCanh = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

/**
 * Chuyển trang bằng View Transitions có sẵn trong trình duyệt. Trình duyệt chưa có, hoặc khách
 * tắt chuyển động, thì đổi trang ngay.
 */
export function chuyenCanh(update: () => void): void {
  const doc = document as DocumentCoChuyenCanh;
  if (
    !doc.startViewTransition ||
    document.hidden ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    update();
    return;
  }
  doc.startViewTransition(() => flushSync(update)).finished.catch(() => undefined);
}

/** Đặt tên chung cho ảnh vừa bấm và ảnh đầu trang câu chuyện để trình duyệt nối hai ảnh lại. */
export function danhDauAnhChuyen(image: HTMLElement | null): void {
  if (!image) return;
  document.querySelectorAll<HTMLElement>('.anh-chuyen').forEach((el) => {
    el.style.setProperty('view-transition-name', 'none');
  });
  image.style.setProperty('view-transition-name', 'anh-chuyen');
}
