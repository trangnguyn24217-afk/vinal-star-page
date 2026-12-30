import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Car,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  FileText,
  GitCompareArrows,
  Phone,
  Printer,
  ShieldAlert,
} from 'lucide-react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import { getArticlesByProduct } from '../data/articles';
import type { Product } from '../data/products';
import { ActionLinks } from '../components/ActionLinks';
import { AddToCartShopeeButton } from '../components/ShopeeCartModal';
import { Anh } from '../components/Anh';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactBand } from '../components/ContactBand';
import {
  RevealBlock,
  RevealItem,
  RevealStagger,
  SectionHeading,
} from '../components/MotionPrimitives';
import { ProductHotspotExplorer } from '../components/ProductHotspotExplorer';
import { CustomerReviews } from '../components/CustomerReviews';
import { FaqList } from '../components/FaqList';
import { ProductTile } from '../components/ProductTile';
import { ProductVideo } from '../components/ProductVideo';
import { StepList } from '../components/StepList';
import { VerificationProofBlock } from '../components/VerificationProofBlock';
import {
  getReadyDocuments,
  getVisibleHotspots,
  getVisibleSpecs,
  hasRealImage,
  isPlaceholderValue,
} from '../utils/catalogueLogic';
import { EASE_CURVE, MOTION_DURATION } from '../utils/motionLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';

interface ProductDetailPageProps {
  product: Product;
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

/**
 * TRANG CHI TIẾT SẢN PHẨM 12 PHÂN KHU:
 * Hero & SKU -> Studio Gallery -> Benefits & Compare -> Key Features -> Technical Specs & Spec Sheet ->
 * Material Technology & Compatibility -> Variants -> Anatomy -> Instructions & Safety -> Proof -> FAQ -> Related.
 */
export function ProductDetailPage({ product, breadcrumbs, onNavigate }: ProductDetailPageProps) {
  const { products, compareSlugs, toggleCompareProduct } = useBrandHub();
  const isComparing = compareSlugs.includes(product.slug);
  const images = product.bo_anh.filter((img) => hasRealImage(img));
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setIndex(0);
  }, [product.slug]);

  const current = images[index] || images[0] || product.anh_dai_dien;
  const specs = getVisibleSpecs(product);
  const documents = getReadyDocuments(product);
  const features = product.tinh_nang.filter((f) => !isPlaceholderValue(f.mo_ta));
  const hotspots = getVisibleHotspots(product);
  const move = (step: number) => setIndex((i) => (i + step + images.length) % images.length);

  const articleLookupSlug = product.slug.startsWith('gat-mua')
    ? 'gat-mua'
    : product.slug.startsWith('loc-gio')
      ? 'loc-gio-dieu-hoa'
      : product.slug;
  const relatedArticles = getArticlesByProduct(articleLookupSlug);

  const relatedProducts = products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        !(product.slug === 'gat-mua' && p.slug === 'gat-mua-aeroglide')
    )
    .slice(0, 3);

  const handleDownloadSpecSheet = () => {
    trackEvent('download_document', {
      tai_lieu: `spec_${product.slug}`,
      dinh_dang: 'TXT',
    });
    const lines = [
      `VINALSTAR – HỒ SƠ THÔNG SỐ KỸ THUẬT SẢN PHẨM`,
      `================================================================`,
      `Tên sản phẩm : ${product.ten_dong}`,
      `Mã SKU       : ${product.ma}`,
      `Nhóm giải pháp: ${product.danh_muc_ten || 'VINALSTAR'}`,
      `Đơn vị công bố: ${config.DOANH_NGHIEP.ten_cong_ty} (${config.DOANH_NGHIEP.ten_thuong_mai})`,
      `Hotline kỹ thuật: ${config.HOTLINE_DISPLAY}`,
      ``,
      `1. TÓM TẮT SẢN PHẨM`,
      product.mo_ta_ngan,
      ``,
      `2. BẢNG THÔNG SỐ KỸ THUẬT ĐÃ XÁC MINH`,
      ...specs.map((row) => `- ${row.nhan}: ${row.gia_tri}`),
      ...(product.cong_nghe_tom_tat ? ['', '3. CÔNG NGHỆ & VẬT LIỆU', product.cong_nghe_tom_tat] : []),
      ...(product.tuong_thich_ghi_chu
        ? ['', '4. TƯƠNG THÍCH PHƯƠNG TIỆN', product.tuong_thich_ghi_chu]
        : []),
      ...(product.luu_y
        ? ['', `5. ${product.luu_y.tieu_de.toUpperCase()}`, ...product.luu_y.danh_sach.map((n) => `- ${n}`)]
        : []),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vinalstar-spec-${product.slug}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[var(--trang)]">
      {/* 1–3. PRODUCT HERO, GALLERY & SUMMARY */}
      <section className="pb-[clamp(56px,6.5vw,92px)] pt-8 md:pt-10">
        <div className="khung">
          <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />
          <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-10">
            <span className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
              {product.danh_muc_ten || 'VINALSTAR PRODUCT'}
            </span>
            {!isPlaceholderValue(product.ma) && (
              <span className="bg-[#202124] px-2.5 py-0.5 font-mono text-[12px] font-bold text-white">
                SKU: {product.ma}
              </span>
            )}
          </div>
          <h1 className="mt-3">{product.ten_dong.replace('Ô Tô', 'Ô\u00a0Tô')}</h1>
        </div>

        <div className="luoi-tran mt-8 md:mt-10">
          <div
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 36) move(delta < 0 ? 1 : -1);
            }}
            className="o-tran nen-studio relative aspect-square overflow-hidden sm:aspect-[5/4] lg:aspect-auto lg:h-[clamp(480px,64svh,580px)]"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={current.slotId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: prefersReduced
                    ? MOTION_DURATION.reducedFade
                    : MOTION_DURATION.galleryFade,
                  ease: EASE_CURVE,
                }}
                className="absolute inset-0"
              >
                <Anh
                  image={current}
                  eager={index === 0}
                  sizes="(max-width: 1024px) 100vw, 740px"
                  className={`h-full w-full ${
                    current.fit === 'contain'
                      ? current.src.includes('aeroglide')
                        ? 'bong-san-pham object-contain object-bottom px-8 pt-8 md:px-12 md:pt-10'
                        : /tach-nen|hai-mat|mat-xanh|nen-trang/.test(current.src)
                          ? 'bong-san-pham object-contain p-8 md:p-12'
                          : 'bg-[var(--trang)] object-contain'
                      : 'object-cover'
                  }`}
                />
              </motion.div>
            </AnimatePresence>

            {product.san_pham_moi && (
              <span className="absolute left-0 top-6 bg-[var(--do)] px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em] text-[var(--trang)]">
                Mới
              </span>
            )}

            {images.length > 1 && (
              <div className="absolute bottom-0 right-0 flex">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Ảnh trước"
                  className="inline-flex h-12 w-12 items-center justify-center bg-[var(--trang)] text-[var(--den)] transition-colors duration-[180ms] hover:bg-[var(--den)] hover:text-[var(--trang)]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Ảnh tiếp theo"
                  className="inline-flex h-12 w-12 items-center justify-center bg-[var(--den)] text-[var(--trang)] transition-colors duration-[180ms] hover:bg-[var(--do)]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <div className="o-duoi grid grid-cols-6 gap-2 md:gap-3">
            {images.map((img, i) => (
              <button
                key={img.slotId}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Xem ảnh ${i + 1}: ${img.alt}`}
                aria-pressed={i === index}
                className="relative aspect-square overflow-hidden bg-[var(--nen-nga)]"
              >
                <Anh
                  image={img}
                  decorative
                  sizes="120px"
                  className={`h-full w-full ${
                    img.fit === 'contain' ? 'object-contain p-1.5' : 'object-cover'
                  }`}
                />
                {i === index && (
                  <motion.span
                    layoutId="vien-anh-nho"
                    transition={{ duration: prefersReduced ? 0 : 0.28, ease: EASE_CURVE }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 border-2 border-[var(--do)]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* 5. KEY BENEFITS & PRIMARY ACTIONS */}
          <div className="o-ben ba-hang flex flex-col">
            <p className="text-[17.5px] leading-[1.65] text-[var(--den)]">{product.mo_ta_ngan}</p>

            <div className="mt-6 border-y border-[var(--xam-nhat)] py-4">
              <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--xam)]">
                LỢI ÍCH & ĐẶC ĐIỂM TRỌNG TÂM
              </p>
              <ul className="mt-3 space-y-2.5">
                {product.huy_hieu.map((b) => (
                  <li key={b.nhan} className="flex items-center gap-2.5 text-[15.5px] font-medium">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--do)]" aria-hidden="true" />
                    <span>{b.nhan}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <AddToCartShopeeButton
                item={{
                  slug: product.slug,
                  name: product.ten_dong,
                  subtitle: product.cau_ngan,
                  sku: product.ma,
                  image: product.anh_tach_nen,
                  position: `pdp_${product.slug}`,
                }}
              />
              <button
                type="button"
                onClick={() => toggleCompareProduct(product.slug)}
                aria-pressed={isComparing}
                className={`inline-flex min-h-[46px] items-center gap-2 border px-4 text-[14.5px] font-semibold transition-colors duration-[180ms] ${
                  isComparing
                    ? 'border-[var(--do)] bg-[var(--do)] text-white'
                    : 'border-[var(--xam-nhat)] bg-[var(--trang)] text-[var(--den)] hover:border-[var(--den)]'
                }`}
              >
                {isComparing ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{isComparing ? 'Đã thêm vào so sánh' : 'So sánh sản phẩm'}</span>
              </button>
              <a
                href={`tel:${config.HOTLINE_RAW}`}
                onClick={() => trackEvent('click_goi', { vi_tri: `pdp_${product.slug}` })}
                className="btn-outline px-5 text-[15.5px]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{config.HOTLINE_DISPLAY}</span>
              </a>
              <ActionLinks
                position={`pdp_${product.slug}`}
                withShop
                withLookup={product.tra_theo_xe}
                product={product}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. KEY FEATURES */}
      {features.length > 0 && (
        <section aria-labelledby="tinh-nang" className="nhip bg-[var(--nen-nga)]">
          <div className="khung">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
              KEY FEATURES & BENEFITS
            </p>
            <h2 id="tinh-nang" className="mt-2 max-w-[30ch] text-[26px] leading-[1.35] md:text-[32px]">
              {product.cau_ngan}
            </h2>
            <RevealStagger className="mt-9 grid grid-cols-1 gap-7 md:grid-cols-3">
              {features.map((f, i) => (
                <RevealItem
                  key={f.tieu_de}
                  className="border-t-2 border-[var(--den)] bg-[var(--trang)] p-6 md:p-7"
                >
                  <span className="font-mono text-[12px] font-bold text-[var(--xam)]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 text-[20px]">{f.tieu_de}</h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[var(--xam-chu)]">
                    {f.mo_ta}
                  </p>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>
      )}

      {/* 6 & 10. TECHNICAL SPECIFICATIONS & DOCUMENTS */}
      <section aria-labelledby="thong-so" className="nhip">
        <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
              SPECIFICATIONS
            </p>
            <SectionHeading id="thong-so" title="Thông số kỹ thuật" />
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[var(--xam-chu)]">
              Bảng thông số công bố chính thức từ hồ sơ sản phẩm VINALSTAR.
            </p>
          </div>
          <RevealBlock className="lg:col-span-8">
            <dl className="divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
              {specs.map((row) => (
                <div
                  key={row.nhan}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-6 md:py-4.5"
                >
                  <dt className="text-[15px] text-[var(--xam-chu)]">{row.nhan}</dt>
                  <dd className="text-[15.5px] font-semibold leading-[1.6] text-[var(--den)]">
                    {row.gia_tri}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              {documents.map((doc) => (
                <a
                  key={doc.loai}
                  href={doc.url}
                  download
                  onClick={() =>
                    trackEvent('download_document', {
                      tai_lieu: `${product.slug}_${doc.loai}`,
                      dinh_dang: 'PDF',
                    })
                  }
                  className="btn-outline px-5 text-[14.5px]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{doc.ten}</span>
                </a>
              ))}
              <button
                type="button"
                onClick={handleDownloadSpecSheet}
                className="btn-outline px-5 text-[14.5px]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Tải phiếu thông số kỹ thuật</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined') window.print();
                }}
                className="btn-outline px-4 text-[14.5px]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>In bảng thông số</span>
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 7 & 9. TECHNOLOGY EXPLANATION & VEHICLE COMPATIBILITY */}
      {(product.cong_nghe_tom_tat || product.tuong_thich_ghi_chu) && (
        <section
          aria-labelledby="cong-nghe-tuong-thich"
          className="surface-dark nhip bg-[#202124] text-[#F4F4F2]"
        >
          <div className="khung grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            {product.cong_nghe_tom_tat && (
              <div className="border-t border-white/20 pt-6">
                <div className="flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[#ef5362]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  <span>NGUYÊN LÝ CÔNG NGHỆ & VẬT LIỆU</span>
                </div>
                <h2 id="cong-nghe-tuong-thich" className="mt-3 text-[24px] text-white">
                  Cấu trúc kỹ thuật trên {product.ten_nhom}
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-[#d0d3d6]">
                  {product.cong_nghe_tom_tat}
                </p>
                <a
                  href="/cong-nghe"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/cong-nghe');
                  }}
                  className="btn-arrow-trigger mt-5 inline-flex items-center gap-2 text-[14.5px] font-semibold text-white hover:text-[#ef5362]"
                >
                  <span>Tìm hiểu sâu tại chuyên trang Công nghệ</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}

            {product.tuong_thich_ghi_chu && (
              <div className="border-t border-white/20 pt-6">
                <div className="flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[#ef5362]">
                  <Car className="h-4 w-4" aria-hidden="true" />
                  <span>TƯƠNG THÍCH PHƯƠNG TIỆN & PHẠM VI ÁP DỤNG</span>
                </div>
                <h3 className="mt-3 text-[24px] text-white">Khả năng tương thích & quy cách</h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-[#d0d3d6]">
                  {product.tuong_thich_ghi_chu}
                </p>
                <div className="mt-5 flex flex-wrap gap-5">
                  <a
                    href="/tra-cuu-xe"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/tra-cuu-xe');
                    }}
                    className="btn-arrow-trigger inline-flex items-center gap-2 text-[14.5px] font-semibold text-white hover:text-[#ef5362]"
                  >
                    <span>Tra cứu tương thích theo dòng xe</span>
                    <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/ho-tro"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/ho-tro');
                    }}
                    className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#A8AAAD] hover:text-white"
                  >
                    <span>Hỗ trợ lắp đặt & Bảo hành</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <ProductVideo url={product.video_url} title={product.ten_dong} />

      {/* Variant Comparison (when viewing grouped multi-version product) */}
      {product.phien_ban.length > 1 && (
        <section aria-labelledby="phien-ban" className="nhip">
          <div className="khung">
            <SectionHeading id="phien-ban" title="So sánh hai phiên bản trong dòng sản phẩm" />
            <RevealStagger className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
              {product.phien_ban.map((v) => (
                <RevealItem key={v.ten} className="border border-[var(--xam-nhat)] p-6">
                  <div className="nen-studio aspect-[4/3] overflow-hidden">
                    <Anh
                      image={v.anh}
                      sizes="(max-width: 768px) 100vw, 620px"
                      className={`h-full w-full ${
                        v.anh.fit === 'contain'
                          ? v.anh.src.includes('nen-trang')
                            ? 'object-contain mix-blend-multiply'
                            : v.anh.src.includes('aeroglide')
                              ? 'bong-san-pham object-contain object-bottom px-8 pt-8'
                              : 'bong-san-pham object-contain p-8'
                          : 'object-cover'
                      }`}
                    />
                  </div>
                  <h3 className="mt-6 text-[23px]">{v.ten}</h3>
                  <p className="mt-1 text-[15.5px] text-[var(--xam-chu)]">{v.mo_ta}</p>
                  <dl className="mt-5 divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
                    {v.dong.map((row) => (
                      <div
                        key={row.nhan}
                        className="grid grid-cols-[104px_minmax(0,1fr)] gap-4 py-3"
                      >
                        <dt className="text-[14.5px] text-[var(--xam-chu)]">{row.nhan}</dt>
                        <dd className="text-[14.5px] font-semibold leading-[1.6]">{row.gia_tri}</dd>
                      </div>
                    ))}
                  </dl>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>
      )}

      {hotspots.length > 0 && (
        <ProductHotspotExplorer
          productName={product.ten_dong}
          image={product.anh_diem_cham}
          hotspots={hotspots}
        />
      )}

      {/* 8. USAGE INSTRUCTIONS & SAFETY */}
      {(product.cac_buoc || product.luu_y) && (
        <section aria-labelledby="cach-dung" className="nhip">
          <div className="khung">
            {product.cac_buoc && (
              <>
                <SectionHeading id="cach-dung" title={product.cac_buoc.tieu_de} />
                <div className="mt-10">
                  <StepList steps={product.cac_buoc} />
                </div>
              </>
            )}

            {product.luu_y && (
              <RevealBlock className="mt-12 grid grid-cols-1 gap-6 border border-[var(--xam-nhat)] border-t-2 border-t-[var(--do)] bg-[var(--nen-nga)] p-6 md:p-10 lg:grid-cols-12 lg:gap-10">
                <h3 className="flex items-start gap-3 text-[21px] lg:col-span-4">
                  <ShieldAlert
                    className="mt-0.5 h-6 w-6 shrink-0 text-[var(--do)]"
                    aria-hidden="true"
                  />
                  <span>{product.luu_y.tieu_de}</span>
                </h3>
                <ul className="list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.65] marker:text-[var(--do)] lg:col-span-8">
                  {product.luu_y.danh_sach.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </RevealBlock>
            )}
          </div>
        </section>
      )}

      <VerificationProofBlock proof={product.kiem_chung} />

      {product.hoi_dap.length > 0 && (
        <section aria-labelledby="hoi-dap" className="nhip bg-[var(--nen-nga)]">
          <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeading id="hoi-dap" title="Câu hỏi kỹ thuật thường gặp" />
            </div>
            <div className="lg:col-span-8">
              <FaqList items={product.hoi_dap} />
            </div>
          </div>
        </section>
      )}

      <CustomerReviews productSlug={articleLookupSlug} />

      {relatedArticles.length > 0 && (
        <section aria-labelledby="bai-huong-dan" className="nhip">
          <div className="khung">
            <SectionHeading id="bai-huong-dan" title="Hướng dẫn kỹ thuật liên quan" />
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
              {relatedArticles.map((a) => (
                <ArticleCard key={a.slug} article={a} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. RELATED PRODUCTS */}
      <section aria-labelledby="san-pham-khac" className="nhip bg-[var(--nen-nga)]">
        <div className="khung">
          <SectionHeading id="san-pham-khac" title="Sản phẩm khác trong hệ sinh thái VINALSTAR" />
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((p) => (
              <ProductTile key={p.slug} product={p} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>

      {/* 12. CONTACT & SUPPORT CTA */}
      <ContactBand
        title={`Cần tư vấn chọn đúng cỡ hoặc cách dùng ${product.ten_nhom}?`}
        description="Gọi Hotline kỹ thuật 0964 277 628 để được tư vấn trực tiếp hoặc đặt mua nhanh trên gian hàng Shopee chính hãng."
        position={`pdp_${product.slug}`}
        onNavigate={onNavigate}
      />
    </div>
  );
}
