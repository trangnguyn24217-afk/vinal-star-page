import { isPlaceholderValue } from './catalogueLogic';

/**
 * Đường cong chuyển động duy nhất áp dụng toàn website VINAL AUTO.
 * Mượt mà, dứt khoát kiểu kỹ thuật Đức — không nảy, không giật.
 */
export const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  hover: 0.18,
  page: 0.2,
  reducedFade: 0.2,
  modalEnter: 0.25,
  modalExit: 0.16,
  galleryFade: 0.3,
  reveal: 0.7,
  imageMask: 0.75,
  heroWipe: 1.1,
  statCount: 1.2,
} as const;

export const MOTION_STAGGER = {
  sibling: 0.08,
  tableRow: 0.04,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some' as const,
};

export interface ParsedStatValue {
  target: number;
  prefix: string;
  suffix: string;
  decimals: number;
  useDotGrouping: boolean;
}

/**
 * Phân tích chuỗi chỉ số (ví dụ: "2018", "120+", "50.000+", "3 dòng", "99,5%")
 * thành cấu trúc để chạy hiệu ứng đếm số.
 * Trả về `null` nếu ô là "[CẦN ĐIỀN]", rỗng hoặc không chứa số thật —
 * đảm bảo ô chưa có số liệu tuyệt đối KHÔNG chạy hiệu ứng đếm.
 */
export function parseStatNumericValue(raw: string): ParsedStatValue | null {
  const trimmed = raw.trim();
  if (!trimmed || isPlaceholderValue(trimmed)) {
    return null;
  }

  // Khớp nhóm số đầu tiên (hỗ trợ dấu chấm phân nghìn kiểu Việt Nam như 50.000 và thập phân dấu phẩy)
  const match = trimmed.match(/^([^\d-]*?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(.*)$/);
  if (!match) {
    return null;
  }

  const [, prefix, intPart, decPart, suffix] = match;
  const useDotGrouping = intPart.includes('.');
  const cleanInt = intPart.replace(/\./g, '');
  const numericString = decPart ? `${cleanInt}.${decPart}` : cleanInt;
  const target = Number.parseFloat(numericString);

  if (!Number.isFinite(target)) {
    return null;
  }

  return {
    target,
    prefix,
    suffix,
    decimals: decPart ? decPart.length : 0,
    useDotGrouping,
  };
}

/**
 * Định dạng giá trị trung gian trong lúc chạy đếm số giữ nguyên phong cách gốc (dấu chấm phân nghìn, tiền tố, hậu tố).
 */
export function formatStatValue(current: number, parsed: ParsedStatValue): string {
  const rounded =
    parsed.decimals > 0
      ? current.toFixed(parsed.decimals)
      : Math.round(current).toString();

  const [intStr, decStr] = rounded.split('.');
  const groupedInt = parsed.useDotGrouping
    ? intStr.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
    : intStr;

  const numberText = decStr !== undefined ? `${groupedInt},${decStr}` : groupedInt;
  return `${parsed.prefix}${numberText}${parsed.suffix}`;
}

/**
 * Tính transform-origin cho thẻ giải thích bật ra từ đúng tọa độ điểm chạm (x%, y%).
 */
export function getHotspotTransformOrigin(xPercent: number, yPercent: number): string {
  const clampedX = Math.max(0, Math.min(100, Math.round(xPercent)));
  const clampedY = Math.max(0, Math.min(100, Math.round(yPercent)));
  return `${clampedX}% ${clampedY}%`;
}

/**
 * Kiểm tra xem nút cuộn lên đầu trang có nên hiển thị không (chỉ hiện sau 600px).
 */
export function shouldShowBackToTop(scrollY: number): boolean {
  return scrollY > 600;
}

/**
 * Kiểm tra header có chuyển sang trạng thái thu gọn hay không (sau 80px).
 */
export function isHeaderCompact(scrollY: number): boolean {
  return scrollY > 80;
}
