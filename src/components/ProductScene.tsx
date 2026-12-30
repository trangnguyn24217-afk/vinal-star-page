import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { ImageEntry } from '../data/images';
import { Anh } from './Anh';

interface ProductSceneProps {
  /** Ảnh nền phủ kín khung. Bỏ trống thì dùng nền phòng chụp sáng. */
  background?: ImageEntry;
  /** Ảnh sản phẩm thật đã tách nền, đặt nổi phía trên */
  cutout?: ImageEntry;
  /** Chỉnh cỡ / góc đặt sản phẩm trong khung */
  cutoutClassName?: string;
}

/**
 * Khung ảnh sản phẩm trên trang chủ. Khi cuộn, nền và sản phẩm trôi lệch nhịp nhau
 * một chút để tạo chiều sâu. Máy bật "giảm chuyển động" thì ảnh đứng yên.
 */
export function ProductScene({ background, cutout, cutoutClassName = '' }: ProductSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const nenY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const sanPhamY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);

  return (
    <div ref={ref} className="nen-studio relative aspect-[16/10] w-full overflow-hidden">
      {background && (
        <motion.div
          className="absolute inset-x-0 -inset-y-[7%]"
          style={prefersReduced ? undefined : { y: nenY }}
        >
          <Anh
            image={background}
            decorative={Boolean(cutout)}
            sizes="(max-width: 768px) 100vw, 570px"
            className="media-zoom-hover h-full w-full object-cover object-center"
          />
        </motion.div>
      )}
      {cutout && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={prefersReduced ? undefined : { y: sanPhamY }}
        >
          <Anh
            image={cutout}
            sizes="(max-width: 768px) 80vw, 420px"
            className={`bong-san-pham w-auto max-w-none object-contain ${cutoutClassName}`}
          />
        </motion.div>
      )}
    </div>
  );
}
