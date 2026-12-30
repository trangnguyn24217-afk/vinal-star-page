import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import {
  EASE_CURVE,
  MOTION_DURATION,
  MOTION_STAGGER,
  VIEWPORT_ONCE,
  formatStatValue,
  parseStatNumericValue,
  shouldShowBackToTop,
} from '../utils/motionLogic';

interface SectionHeadingProps {
  id?: string;
  title: ReactNode;
  description?: string;
  dark?: boolean;
  className?: string;
}

/** Tiêu đề mỗi phần: canh trái, chữ lớn, trượt nhẹ lên một lần khi vào khung nhìn. */
export function SectionHeading({
  id,
  title,
  description,
  dark = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <RevealBlock className={`max-w-[820px] ${className}`}>
      <h2 id={id}>{title}</h2>
      {description && (
        <p
          className={`mt-5 max-w-[60ch] text-[17px] leading-[1.7] ${
            dark ? 'text-[#c5cdd2]' : 'text-[var(--xam-chu)]'
          }`}
        >
          {description}
        </p>
      )}
    </RevealBlock>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Khối nội dung xuất hiện một lần duy nhất khi vào khung nhìn (không lặp khi cuộn ngược).
 */
export function RevealBlock({
  children,
  delay = 0,
  yOffset = 24,
  className = '',
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: yOffset }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: prefersReduced ? MOTION_DURATION.reducedFade : MOTION_DURATION.reveal,
        delay: prefersReduced ? 0 : delay,
        ease: EASE_CURVE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealStaggerProps {
  children: ReactNode;
  className?: string;
  staggerSeconds?: number;
}

/**
 * Nhóm các phần tử cùng khối xuất hiện lần lượt cách nhau 80ms từ trái sang phải.
 */
export function RevealStagger({
  children,
  className = '',
  staggerSeconds = MOTION_STAGGER.sibling,
}: RevealStaggerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReduced ? 0 : staggerSeconds,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
}

export function RevealItem({ children, className = '' }: RevealItemProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReduced ? MOTION_DURATION.reducedFade : MOTION_DURATION.reveal,
            ease: EASE_CURVE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Ảnh lớn lộ ra qua mặt nạ từ dưới lên (clip-path) đồng thời nội dung bên trong thu từ scale 1.06 về 1.
 * Khi bật prefers-reduced-motion: chỉ fade nhẹ 200ms.
 */
export function MaskImageReveal({
  children,
  className = '',
  delay = 0,
}: MaskImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: MOTION_DURATION.reducedFade, ease: EASE_CURVE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: MOTION_DURATION.imageMask,
        delay,
        ease: EASE_CURVE,
      }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: MOTION_DURATION.imageMask + 0.1,
          delay,
          ease: EASE_CURVE,
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface StatCounterProps {
  value: string;
  className?: string;
}

/**
 * Hiển thị chỉ số nổi bật:
 * - Nếu là số thật: đếm tăng dần từ 0 đến giá trị thật trong 1,2 giây (tabular-nums) khi vào khung nhìn.
 * - Nếu là "[CẦN ĐIỀN]" hoặc không có số thật: KHÔNG chạy hiệu ứng đếm, giữ nguyên chuỗi gốc.
 */
export function StatCounter({ value, className = '' }: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, VIEWPORT_ONCE);
  const prefersReduced = useReducedMotion();
  const parsed = parseStatNumericValue(value);

  const [displayText, setDisplayText] = useState<string>(() => {
    if (!parsed || prefersReduced) {
      return value;
    }
    return formatStatValue(0, parsed);
  });

  useEffect(() => {
    if (!parsed) {
      setDisplayText(value);
      return;
    }
    if (prefersReduced) {
      setDisplayText(value);
      return;
    }
    if (!inView) {
      return;
    }

    let rafId = 0;
    const durationMs = MOTION_DURATION.statCount * 1000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Cubic ease-out matching the feel of cubic-bezier(0.22, 1, 0.36, 1)
      const eased = 1 - Math.pow(1 - progress, 3.6);
      const currentValue = parsed.target * eased;

      if (progress < 1) {
        setDisplayText(formatStatValue(currentValue, parsed));
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayText(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, parsed, prefersReduced, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {displayText}
    </span>
  );
}

/**
 * Nút lên đầu trang: CHỈ xuất hiện sau khi người dùng cuộn quá 600px.
 */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const update = () => {
      setVisible(shouldShowBackToTop(window.scrollY));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          type="button"
          onClick={handleScrollTop}
          aria-label="Lên đầu trang"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: MOTION_DURATION.hover, ease: EASE_CURVE }}
          className="fixed bottom-16 right-4 z-40 inline-flex h-11 w-11 items-center justify-center border border-[var(--xam-nhat)] bg-[var(--trang)]/95 text-[var(--den)] backdrop-blur-sm transition-colors duration-[180ms] hover:border-[var(--do)] hover:bg-[var(--do)] hover:text-[var(--trang)] active:scale-[0.98] md:bottom-[100px] md:right-[30px]"
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
