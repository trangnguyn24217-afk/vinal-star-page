import {
  PRODUCTS,
  type Product,
  type ProductDocumentItem,
  type ProductHotspot,
  type ProductSpecRow,
  type ProductVerificationProof,
} from '../data/products';

export function hasRealText(value: string | undefined | null): boolean {
  if (typeof value !== 'string') return false;
  return value.trim().length > 0;
}

export function isPlaceholderValue(value: string | undefined | null): boolean {
  if (typeof value !== 'string') return true;
  const trimmed = value.trim();
  return !trimmed || trimmed === '[CẦN ĐIỀN]';
}

export function hasRealImage(asset: { src?: string } | undefined | null): boolean {
  if (!asset || typeof asset.src !== 'string') return false;
  return asset.src.trim().length > 0;
}

export function getProductBySlug(
  slug: string,
  products: Product[] = PRODUCTS
): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductPath(product: Pick<Product, 'slug'>): string {
  return `/san-pham/${product.slug}`;
}

export function getProductSpecs(product: Product): ProductSpecRow[] {
  return (product.thong_so || []).filter((row) => hasRealText(row.nhan));
}

/** Các dòng thông số được phép hiện cho khách (bỏ dòng còn "[CẦN ĐIỀN]"). */
export function getVisibleSpecs(product: Product): ProductSpecRow[] {
  return getProductSpecs(product).filter((row) => !isPlaceholderValue(row.gia_tri));
}

/** Tài liệu đã có tệp thật để tải. */
export function getReadyDocuments(product: Product): ProductDocumentItem[] {
  return (product.tai_lieu || []).filter((doc) => hasRealText(doc.url));
}

/** Điểm chạm đã có nội dung thật. */
export function getVisibleHotspots(product: Product): ProductHotspot[] {
  return getProductHotspots(product).filter(
    (spot) => !isPlaceholderValue(spot.tieu_de) && !isPlaceholderValue(spot.mo_ta)
  );
}

export function getProductHotspots(product: Product): ProductHotspot[] {
  return (product.diem_cham || []).filter(
    (spot) =>
      Number.isFinite(spot.x) &&
      Number.isFinite(spot.y) &&
      spot.x >= 0 &&
      spot.x <= 100 &&
      spot.y >= 0 &&
      spot.y <= 100
  );
}

/**
 * Khối Kiểm chứng CHỈ hiển thị khi chủ web đã điền đủ số liệu thử nghiệm thật
 * (không còn trống và không còn giá trị "[CẦN ĐIỀN]").
 */
export function shouldShowVerificationBlock(
  proof: ProductVerificationProof | undefined | null
): boolean {
  if (!proof) return false;
  return (
    !isPlaceholderValue(proof.tieu_de) &&
    !isPlaceholderValue(proof.doan_1) &&
    !isPlaceholderValue(proof.doan_2)
  );
}

export function getRelatedProducts(
  currentSlug: string,
  products: Product[] = PRODUCTS
): Product[] {
  return products.filter((p) => p.slug !== currentSlug);
}
