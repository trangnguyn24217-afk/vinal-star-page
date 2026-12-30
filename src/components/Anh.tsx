import { useState } from 'react';
import type { ImageEntry } from '../data/images';

interface AnhProps {
  image: ImageEntry;
  className?: string;
  sizes?: string;
  /** Ảnh ở màn hình đầu: tải ngay, ưu tiên cao */
  eager?: boolean;
  /** Ảnh trang trí: để trình đọc màn hình bỏ qua */
  decorative?: boolean;
}

/** Thẻ ảnh dùng chung: luôn có kích thước, bản thu nhỏ và lớp dự phòng an toàn khi lỗi tải. */
export function Anh({ image, className = '', sizes, eager = false, decorative = false }: AnhProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !image.src) {
    return (
      <span
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : image.alt || 'Hình ảnh sản phẩm VINALSTAR'}
        className={`flex items-center justify-center bg-gradient-to-br from-[var(--den)] to-[#2e3136] px-4 text-center text-[13px] font-medium text-white/75 ${className}`}
      >
        <span>{image.placeholderLabel || image.alt || 'VINALSTAR'}</span>
      </span>
    );
  }

  return (
    <img
      src={image.src}
      srcSet={image.srcSet || undefined}
      sizes={sizes || image.sizes || undefined}
      alt={decorative ? '' : image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
