export interface DistributionChannel {
  id: 'facebook' | 'shopee' | 'tiktokshop' | 'dai-ly' | string;
  ten: string;
  mo_ta: string;
  url: string;
  loai: 'online' | 'internal';
}

export interface CompanyStatItem {
  nhan: string;
  gia_tri: string;
}

export interface CustomerReview {
  noi_dung: string;
  nguoi: string;
  nguon: string;
  san_pham?: string;
}

export interface QualityCommitmentItem {
  so: string;
  tieu_de: string;
  noi_dung: string;
}

export interface CapabilityItem {
  id: 'kho' | 'san-xuat' | 'kiem-dinh';
  tieu_de: string;
  noi_dung: string;
}

export interface CompanyInfo {
  ten_thuong_mai: string;
  ten_thuong_hieu: string;
  ten_cong_ty: string;
  nam_thanh_lap: string;
  ma_so_thue: string;
  dia_chi: string;
  email: string;
  gio_lam_viec: string;
  hero_video_url: string;
  dinh_vi_ngan: string;
  gioi_thieu_ngan: string;
  cau_chuyen_cong_ty: string;
  cau_cam_ket: string;
  video_gioi_thieu_url: string;
  tuyen_bo_lon: string;
  gioi_thieu_thuong_hieu_vinalstar: string;
  con_so_noi_bat: CompanyStatItem[];
  tam_nhin: string;
  su_menh: string;
  gia_tri_cot_loi: string;
  cam_ket_chat_luong: QualityCommitmentItem[];
  nang_luc: CapabilityItem[];
  chung_nhan_chi_tiet: string;
  he_thong_phan_phoi_mo_ta: string;
}

export interface SiteConfig {
  SITE_URL: string;
  HOTLINE_RAW: string;
  HOTLINE_DISPLAY: string;
  ZALO_SDT: string;
  MESSENGER_URL: string;
  GOOGLE_MAPS_URL: string;
  GOOGLE_MAPS_TOA_DO: string;
  WEB_DAT_HANG_URL: string;
  SHOPEE_SAN_PHAM?: Record<string, string>;
  GIA_BAN: Record<string, string>;
  WEB_TRA_CUU_URL: string;
  KENH_PHAN_PHOI: DistributionChannel[];
  SHEET_WEBHOOK_URL: string;
  GA4_ID: string;
  META_PIXEL_ID: string;
  TIKTOK_PIXEL_ID: string;
  GOOGLE_SITE_VERIFICATION: string;
  DANH_GIA_KHACH: CustomerReview[];
  CHINH_SACH_DAI_LY: CompanyStatItem[];
  DOANH_NGHIEP: CompanyInfo;
  OG_IMAGES: Record<string, string>;
}

export declare const config: SiteConfig;
export default config;
