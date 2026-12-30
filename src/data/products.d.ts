import type { ImageEntry } from './images';

export type BadgeIconKey =
  | 'droplets'
  | 'wind'
  | 'wrench'
  | 'layers'
  | 'shield'
  | 'sparkles'
  | 'check';

export interface ProductBadge {
  icon: BadgeIconKey;
  nhan: string;
}

export interface ProductFeatureItem {
  tieu_de: string;
  mo_ta: string;
}

export interface ProductSpecRow {
  nhan: string;
  gia_tri: string;
}

export interface ProductDocumentItem {
  loai: 'catalogue' | 'to-roi' | 'huong-dan' | string;
  ten: string;
  url: string;
}

export interface ProductHotspot {
  id: string;
  x: number;
  y: number;
  tieu_de: string;
  mo_ta: string;
}

export interface ProductVerificationProof {
  tieu_de: string;
  doan_1: string;
  doan_2: string;
}

export interface ProductVersion {
  ten: string;
  mo_ta: string;
  anh: ImageEntry;
  dong: ProductSpecRow[];
}

export interface ProductSteps {
  tieu_de: string;
  danh_sach: { tieu_de: string; mo_ta: string; anh: ImageEntry }[];
}

export interface FaqItem {
  hoi: string;
  dap: string;
}

export interface ProductNotes {
  tieu_de: string;
  danh_sach: string[];
}

export interface Product {
  danh_muc_slug?: string;
  danh_muc_ten?: string;
  noi_bat?: boolean;
  cong_nghe_tom_tat?: string;
  tuong_thich_ghi_chu?: string;
  ten_noi_bat: string;
  cau_ngan: string;
  /** Trang giới thiệu riêng của sản phẩm trên web khác; null thì ẩn nút */
  trang_rieng: { ten: string; url: string; ban_hang: boolean } | null;
  /** Sản phẩm cần chọn cỡ theo xe */
  tra_theo_xe: boolean;
  /** Nền thẻ: 'anh' ảnh tràn khung, 'anh-rong' ảnh tràn khung khi thẻ rộng và nền sáng khi thẻ hẹp */
  kieu_the: 'anh' | 'anh-rong' | 'sang' | 'toi' | string;
  anh_tach_nen: ImageEntry;
  phien_ban: ProductVersion[];
  cac_buoc: ProductSteps | null;
  luu_y: ProductNotes | null;
  hoi_dap: FaqItem[];
  slug: 'gat-mua' | 'loc-gio-dieu-hoa' | 'tay-o-kinh' | 'vien-sui-rua-kinh' | string;
  ten_nhom: string;
  ten_dong: string;
  ma: string;
  san_pham_moi?: boolean;
  mo_ta_ngan: string;
  video_url: string;
  huy_hieu: ProductBadge[];
  anh_dai_dien: ImageEntry;
  bo_anh: ImageEntry[];
  tinh_nang: ProductFeatureItem[];
  thong_so: ProductSpecRow[];
  tai_lieu: ProductDocumentItem[];
  anh_diem_cham: ImageEntry;
  diem_cham: ProductHotspot[];
  kiem_chung: ProductVerificationProof;
}

export declare const PRODUCTS: Product[];
