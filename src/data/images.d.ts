export interface ImageEntry {
  slotId: string;
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  placeholderLabel?: string;
  width: number;
  height: number;
  fit?: 'cover' | 'contain';
}

export interface ImagesManifest {
  brand: {
    logo: ImageEntry;
    ogDefault: ImageEntry;
  };
  viral: Record<
    | 'heroRainDrive'
    | 'denDoiDien'
    | 'nhomSanPham'
    | 'khoangLai',
    ImageEntry
  >;
  hero: ImageEntry;
  moDau: Record<'ngang' | 'doc', ImageEntry>;
  mau: Record<
    'gat' | 'loc' | 'tayO' | 'vienSui' | 'caNha' | 'xuong',
    ImageEntry
  >;
  kinhMua: ImageEntry;
  kinhDauDem: ImageEntry;
  tachNen: Record<
    'aeroLuoi' | 'aeroTren' | 'aeroThanh' | 'locHaiMat' | 'locXanh' | 'tokTach' | 'suiTach',
    ImageEntry
  >;
  canCanh: Record<
    'aeroTay' | 'aeroDau' | 'aeroDe' | 'aeroNgam' | 'locGiay' | 'locThan' | 'suiTan' | 'suiBot',
    ImageEntry
  >;
  buoc: { tok: ImageEntry[]; loc: ImageEntry[]; sui: ImageEntry[] };
  categories: Record<string, ImageEntry>;
  products: {
    gatMua: {
      gallery: ImageEntry[];
    };
    locGio: {
      gallery: ImageEntry[];
    };
    tayOKinh: {
      gallery: ImageEntry[];
    };
    vienSui: {
      gallery: ImageEntry[];
    };
  };
  company: {
    khoXuongDoiNgu: ImageEntry;
    kho: ImageEntry;
    sanXuat: ImageEntry;
    kiemDinh: ImageEntry;
    chungNhan: ImageEntry;
    toanCanh: ImageEntry;
  };
}

export declare const IMAGES: ImagesManifest;
