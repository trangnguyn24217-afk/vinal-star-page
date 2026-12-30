import type { Product } from '../data/products';
import { getProductsByCategorySlug } from '../data/brandHubStore';
import { getVisibleSpecs, isPlaceholderValue } from './catalogueLogic';

export type MaterialFilterKey =
  | 'all'
  | 'graphite-nano'
  | 'spring-steel-14mm'
  | 'sk5-steel'
  | 'f6-carbon'
  | 'cerium-dioxide'
  | 'effervescent';

export const MATERIAL_FILTERS: { key: MaterialFilterKey; label: string }[] = [
  { key: 'all', label: 'Mọi công nghệ vật liệu' },
  { key: 'graphite-nano', label: 'Graphite Nano' },
  { key: 'spring-steel-14mm', label: 'Thép 14 mm (AeroGlide)' },
  { key: 'sk5-steel', label: 'Thép nhớ SK5 (3 khúc)' },
  { key: 'f6-carbon', label: 'Lọc F6 & Than Iodine 800' },
  { key: 'cerium-dioxide', label: 'Cerium Dioxide (CeO₂)' },
  { key: 'effervescent', label: 'Hệ sủi cô đặc 1:4L' },
];

export function matchesMaterialFilter(product: Product, material: MaterialFilterKey): boolean {
  if (material === 'all') return true;
  const corpus = [
    product.ten_dong,
    product.cau_ngan,
    product.mo_ta_ngan,
    product.cong_nghe_tom_tat || '',
    ...product.thong_so.map((s) => `${s.nhan} ${s.gia_tri}`),
  ]
    .join(' ')
    .toLowerCase();

  switch (material) {
    case 'graphite-nano':
      return corpus.includes('graphite nano');
    case 'spring-steel-14mm':
      return corpus.includes('14 mm');
    case 'sk5-steel':
      return corpus.includes('sk5');
    case 'f6-carbon':
      return corpus.includes('f6') || corpus.includes('iodine 800');
    case 'cerium-dioxide':
      return corpus.includes('cerium dioxide');
    case 'effervescent':
      return corpus.includes('4 lít') || corpus.includes('sodium bicarbonate');
    default:
      return true;
  }
}

export function filterCatalogProducts(
  products: Product[],
  options: {
    categorySlug: string;
    material: MaterialFilterKey;
    query: string;
  }
): Product[] {
  let list = getProductsByCategorySlug(options.categorySlug, products);
  if (options.material && options.material !== 'all') {
    list = list.filter((p) => matchesMaterialFilter(p, options.material));
  }
  const q = options.query.trim().toLowerCase();
  if (q) {
    list = list.filter((p) => {
      const specsText = p.thong_so.map((s) => s.gia_tri).join(' ').toLowerCase();
      return (
        p.ten_dong.toLowerCase().includes(q) ||
        p.ten_nhom.toLowerCase().includes(q) ||
        p.ma.toLowerCase().includes(q) ||
        p.cau_ngan.toLowerCase().includes(q) ||
        p.mo_ta_ngan.toLowerCase().includes(q) ||
        (p.cong_nghe_tom_tat || '').toLowerCase().includes(q) ||
        specsText.includes(q)
      );
    });
  }
  return list;
}

export interface ComparisonRow {
  label: string;
  values: string[];
}

export function buildComparisonMatrix(selectedProducts: Product[]): ComparisonRow[] {
  if (selectedProducts.length === 0) return [];

  const baseRows: ComparisonRow[] = [
    {
      label: 'Mã sản phẩm (SKU)',
      values: selectedProducts.map((p) => (isPlaceholderValue(p.ma) ? 'Đang cập nhật' : p.ma)),
    },
    {
      label: 'Nhóm giải pháp',
      values: selectedProducts.map((p) => p.danh_muc_ten || 'Sản phẩm VINALSTAR'),
    },
    {
      label: 'Tóm tắt công nghệ',
      values: selectedProducts.map((p) => p.cong_nghe_tom_tat || p.cau_ngan),
    },
    {
      label: 'Phạm vi tương thích / ứng dụng',
      values: selectedProducts.map(
        (p) => p.tuong_thich_ghi_chu || 'Xem bảng thông số chi tiết trên trang sản phẩm'
      ),
    },
  ];

  const dynamicLabels: string[] = [];
  const labelSeen = new Set<string>(['mã sản phẩm']);

  for (const product of selectedProducts) {
    for (const row of getVisibleSpecs(product)) {
      const key = row.nhan.trim().toLowerCase();
      if (!labelSeen.has(key)) {
        labelSeen.add(key);
        dynamicLabels.push(row.nhan.trim());
      }
    }
  }

  for (const label of dynamicLabels) {
    const key = label.toLowerCase();
    baseRows.push({
      label,
      values: selectedProducts.map((p) => {
        const match = getVisibleSpecs(p).find((r) => r.nhan.trim().toLowerCase() === key);
        return match ? match.gia_tri : '—';
      }),
    });
  }

  return baseRows;
}
