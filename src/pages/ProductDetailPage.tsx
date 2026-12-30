import type { CSSProperties } from 'react';
import { mauSanPham } from '../data/mau-san-pham';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Phone, X } from 'lucide-react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import { getArticlesByProduct } from '../data/articles';
import { CAU_CHUYEN } from '../data/cau-chuyen';
import { CHON_MUA } from '../data/chon-mua';
import { getStoryPathByProduct } from '../data/trang-cau-chuyen';
import type { Product } from '../data/products';
import { AddToCartShopeeButton } from '../components/ShopeeCartModal';
import { Anh } from '../components/Anh';
import { ArticleCard } from '../components/ArticleCard';
import { ChonCoGat, moTaCo } from '../components/ChonCoGat';
import { ContactBand } from '../components/ContactBand';
import { CustomerReviews } from '../components/CustomerReviews';
import { LauKinh } from '../components/kinh/LauKinh';
import { LienKet } from '../components/LienKet';
import { RevealItem, RevealStagger } from '../components/MotionPrimitives';
import { ProductHotspotExplorer } from '../components/ProductHotspotExplorer';
import { ProductStory } from '../components/ProductStory';
import { ProductVideo } from '../components/ProductVideo';
import { StepList } from '../components/StepList';
import {
  BulletList,
  DownloadLink,
  InfoRow,
  JumpLinks,
  MoreList,
  ProductCutout,
  SpecRows,
  SubBar,
  cutoutFit,
  keepCodesTogether,
} from '../components/ToiGian';
import { VerificationProofBlock } from '../components/VerificationProofBlock';
import {
  getProductPath,
  getReadyDocuments,
  getVisibleHotspots,
  getVisibleSpecs,
  hasRealImage,
  isPlaceholderValue,
} from '../utils/catalogueLogic';
import { getMainChat } from '../utils/contactLinks';
import { EASE_CURVE, MOTION_DURATION } from '../utils/motionLogic';
import { buildUtmUrl, hasExternalUrl, type BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';

interface ProductDetailPageProps {
  product: Product;
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

/**
 * Trang chi tiết sản phẩm: ảnh và nút mua, thanh mục dính, rồi lần lượt câu chuyện, điểm nổi bật,
 * cấu tạo, cách dùng, lưu ý an toàn, thông số, phiên bản, hỏi đáp. Phần nào chưa có dữ liệu thì tự ẩn.
 */
export function ProductDetailPage({ product, breadcrumbs, onNavigate }: ProductDetailPageProps) {
  const { products, compareSlugs, toggleCompareProduct } = useBrandHub();
  const isComparing = compareSlugs.includes(product.slug);
  const images = product.bo_anh.filter((img) => hasRealImage(img));
  const [index, setIndex] = useState(0);
  const [coGat, setCoGat] = useState<(number | null)[]>([null, null]);
  const touchStartX = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setIndex(0);
    setCoGat([null, null]);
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

  const chonMua = CHON_MUA[product.slug];
  const diCung = (chonMua?.di_cung ?? []).flatMap((d) => {
    const found = products.find((p) => p.slug === d.slug);
    return found ? [{ product: found, vi_sao: d.vi_sao }] : [];
  });
  const laGatMua = product.slug.startsWith('gat-mua');
  const gia = config.GIA_BAN[product.slug === 'gat-mua' ? 'gat-mua-aeroglide' : product.slug];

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
      ...(product.cong_nghe_tom_tat
        ? ['', '3. CÔNG NGHỆ & VẬT LIỆU', product.cong_nghe_tom_tat]
        : []),
      ...(product.tuong_thich_ghi_chu
        ? ['', '4. TƯƠNG THÍCH PHƯƠNG TIỆN', product.tuong_thich_ghi_chu]
        : []),
      ...(product.luu_y
        ? [
            '',
            `5. ${product.luu_y.tieu_de.toUpperCase()}`,
            ...product.luu_y.danh_sach.map((n) => `- ${n}`),
          ]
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

  const soSanh = isComparing ? 'Bỏ khỏi so sánh' : 'So sánh với sản phẩm khác';
  const own = product.trang_rieng;
  const chat = getMainChat();
  const position = `pdp_${product.slug}`;

  const story = CAU_CHUYEN[product.slug];

  const sections = [
    chonMua && { id: 'co-hop-khong', label: 'Có hợp xe bạn không' },
    story && { id: 'cau-chuyen', label: 'Câu chuyện' },
    features.length > 0 && { id: 'tinh-nang', label: 'Điểm nổi bật' },
    hotspots.length > 0 && { id: 'phan-cau-tao', label: 'Cấu tạo' },
    product.cac_buoc && { id: 'cach-dung', label: 'Cách dùng' },
    product.luu_y && { id: 'luu-y', label: 'Lưu ý' },
    { id: 'thong-so', label: 'Thông số' },
    product.phien_ban.length > 1 && { id: 'phien-ban', label: 'So sánh phiên bản' },
    product.hoi_dap.length > 0 && { id: 'hoi-dap', label: 'Hỏi đáp' },
  ].filter((x): x is { id: string; label: string } => Boolean(x));

  return (
    <div className="bg-[var(--trang)]">
      {/* Ảnh, tên, mô tả ngắn và nút mua */}
      <section className="mang mang-suong pb-12 md:pb-16">
        <SubBar breadcrumbs={breadcrumbs} onNavigate={onNavigate} />
        <div className="khung">
          <div className="mt-6 grid grid-cols-1 gap-8 md:mt-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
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
                className="nen-studio relative aspect-square overflow-hidden sm:aspect-[5/4]"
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
                      sizes="(max-width: 1024px) 100vw, 660px"
                      className={`h-full w-full ${
                        current.fit === 'contain'
                          ? /aeroglide|tach-nen|hai-mat|mat-xanh|nen-trang/.test(current.src)
                            ? cutoutFit(current.src)
                            : 'bg-[var(--trang)] object-contain'
                          : 'object-cover'
                      }`}
                    />
                  </motion.div>
                </AnimatePresence>

                {images.length > 1 && (
                  <div className="absolute bottom-0 right-0 flex">
                    {[
                      { step: -1, label: 'Ảnh trước', Icon: ChevronLeft },
                      { step: 1, label: 'Ảnh tiếp theo', Icon: ChevronRight },
                    ].map(({ step, label, Icon }) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => move(step)}
                        aria-label={label}
                        className="inline-flex h-12 w-12 items-center justify-center bg-[var(--trang)] text-[var(--den)] transition-colors duration-[180ms] hover:text-[var(--do)]"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {images.length > 1 && (
                <div className="thanh-muc mt-3 flex gap-3 overflow-x-auto">
                  {images.map((img, i) => (
                    <button
                      key={img.slotId}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Xem ảnh ${i + 1}: ${img.alt}`}
                      aria-pressed={i === index}
                      className="relative h-[72px] w-[72px] shrink-0 overflow-hidden nen-studio"
                    >
                      <Anh
                        image={img}
                        decorative
                        sizes="72px"
                        className={`h-full w-full ${
                          img.fit === 'contain' ? 'object-contain p-1.5' : 'object-cover'
                        }`}
                      />
                      {i === index && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[var(--do)]"
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <h1 className="text-[clamp(28px,2.9vw,40px)]">
                {keepCodesTogether(product.ten_dong.replace('Ô Tô', 'Ô\u00a0Tô'))}
              </h1>
              {!isPlaceholderValue(product.ma) && (
                <p className="mt-2 text-[16px] text-[var(--xam-chu)]">Mã {product.ma}</p>
              )}
              <p className="mt-5 text-[17px] leading-[1.7]">{product.mo_ta_ngan}</p>
              <ul className="mt-5 divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
                {product.huy_hieu.map((b) => (
                  <li key={b.nhan} className="py-3 text-[17px] font-semibold">
                    {b.nhan}
                  </li>
                ))}
              </ul>

              {laGatMua && (
                <ChonCoGat
                  value={coGat}
                  onChange={setCoGat}
                  onNavigate={onNavigate}
                  position={position}
                />
              )}

              {gia && !isPlaceholderValue(gia) && (
                <p className="mt-6 text-[30px] font-bold tabular-nums leading-[1.2]">{gia}</p>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <AddToCartShopeeButton
                  className="min-h-[54px] flex-1 !text-[17px]"
                  item={{
                    slug: product.slug,
                    name: product.ten_dong,
                    subtitle: product.cau_ngan,
                    sku: product.ma,
                    image: product.anh_tach_nen,
                    position,
                    nhac: moTaCo(coGat),
                  }}
                />
                <a
                  href={`tel:${config.HOTLINE_RAW}`}
                  onClick={() => trackEvent('click_goi', { vi_tri: position })}
                  className="btn-outline min-h-[54px] flex-1 px-5 text-[17px]"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span className="tabular-nums">{config.HOTLINE_DISPLAY}</span>
                </a>
              </div>

              <div className="mt-3 flex flex-col items-start">
                <LienKet href="/chinh-sach/doi-tra" onNavigate={onNavigate}>
                  {/^(gat-mua|loc-gio)/.test(product.slug)
                    ? 'Đặt nhầm cỡ thì đổi thế nào'
                    : 'Đổi trả thế nào'}
                </LienKet>
                {own && hasExternalUrl(own.url) && (
                  <LienKet
                    href={buildUtmUrl(own.url, position)}
                    onClick={() =>
                      trackEvent(own.ban_hang ? 'click_dat_hang' : 'click_trang_san_pham', {
                        vi_tri: position,
                      })
                    }
                  >
                    {own.ten}
                  </LienKet>
                )}
                {chat && (
                  <LienKet
                    href={chat.url}
                    onClick={() => trackEvent('click_nhan_tin', { vi_tri: position })}
                  >
                    Nhắn {chat.ten}
                  </LienKet>
                )}
                <button
                  type="button"
                  onClick={() => toggleCompareProduct(product.slug)}
                  aria-pressed={isComparing}
                  className="lien-ket"
                >
                  {soSanh}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thanh mục dính trên đầu khi cuộn */}
      <div className="thanh-dinh">
        <div className="khung flex items-center justify-between gap-6">
          <JumpLinks
            label={`Các phần trong trang ${product.ten_nhom}`}
            items={sections}
            className="min-w-0 flex-1"
          />
          <AddToCartShopeeButton
            className="!hidden min-h-[40px] shrink-0 lg:!inline-flex"
            item={{
              slug: product.slug,
              name: product.ten_dong,
              subtitle: product.cau_ngan,
              sku: product.ma,
              image: product.anh_tach_nen,
              position: `${position}_thanh_muc`,
              nhac: moTaCo(coGat),
            }}
          />
        </div>
      </div>

      {chonMua && (
        <section
          id="co-hop-khong"
          aria-labelledby="tieu-de-co-hop"
          className="cho-neo mang mang-suong nhip-lon"
        >
          <div className="khung">
            <h2 id="tieu-de-co-hop">Có hợp xe bạn không?</h2>
            <div className="mt-8 grid grid-cols-1 gap-10 md:mt-10 md:grid-cols-2 md:gap-16">
              {[
                { ten: 'Hợp khi', muc: chonMua.hop, Icon: Check, mau: 'text-[var(--do)]' },
                { ten: 'Chưa nên mua khi', muc: chonMua.chua_hop, Icon: X, mau: 'text-[var(--xam)]' },
              ].map(({ ten, muc, Icon, mau }) => (
                <div key={ten}>
                  <h3 className="text-[21px] md:text-[23px]">{ten}</h3>
                  <ul className="mt-4 space-y-3.5">
                    {muc.map((m) => (
                      <li key={m} className="flex gap-3 text-[18px] leading-[1.6]">
                        <Icon
                          className={`mt-1 h-5 w-5 shrink-0 ${mau}`}
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {story && (
        <ProductStory
          story={story}
          fullPath={getStoryPathByProduct(product.slug)}
          onNavigate={onNavigate}
        />
      )}

      {product.slug === 'tay-o-kinh' && (
        <section aria-labelledby="lau-thu" className="mang mang-than nhip-lon">
          <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-4">
              <h2 id="lau-thu">Đèn không chói hơn. Kính bẩn hơn.</h2>
              <p className="mt-5 text-[18px] leading-[1.7] text-[var(--xam-chu)]">
                Ban đêm, màng dầu trên kính kéo mỗi ngọn đèn thành một quầng sáng.
              </p>
            </div>
            <div className="lg:col-span-8">
              <LauKinh position={position} />
            </div>
          </div>
        </section>
      )}

      {features.length > 0 && (
        <section id="tinh-nang" style={{ background: mauSanPham(product.slug), ...({ '--xam-chu': '#161617' } as CSSProperties) }}
          className="cho-neo mang nhip-lon"
          aria-label="Điểm nổi bật">
          <div className="khung">
            <h2 className="max-w-[24em]">{product.cau_ngan}</h2>
            <RevealStagger className="mt-9 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-3 md:gap-10">
              {features.map((f) => (
                <RevealItem key={f.tieu_de}>
                  <h3 className="text-[20px]">{f.tieu_de}</h3>
                  <p className="mt-2 text-[17px] leading-[1.7] text-[var(--xam-chu)]">{f.mo_ta}</p>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </section>
      )}

      {hotspots.length > 0 && (
        <div id="phan-cau-tao" className="cho-neo">
          <ProductHotspotExplorer
            productName={product.ten_dong}
            image={product.anh_diem_cham}
            hotspots={hotspots}
          />
        </div>
      )}

      {product.cac_buoc && (
        <section id="cach-dung" className="cho-neo mang mang-thep nhip-lon" aria-label="Cách dùng">
          <div className="khung">
            <h2>{product.cac_buoc.tieu_de}</h2>
            <div className="mt-9 md:mt-12">
              <StepList steps={product.cac_buoc} />
            </div>
          </div>
        </section>
      )}

      {/* An toàn khi dùng nằm ngay sau cách dùng */}
      {product.luu_y && (
        <InfoRow mang="thep" id="luu-y" title={product.luu_y.tieu_de}>
          <div className="max-w-[68ch] text-[17px] leading-[1.7]">
            <BulletList items={product.luu_y.danh_sach} />
          </div>
        </InfoRow>
      )}

      {/* Thông số, vật liệu, tương thích, tài liệu */}
      <div>
        <InfoRow mang="suong" id="thong-so" title="Thông số kỹ thuật">
          <SpecRows rows={specs.map((r) => ({ label: r.nhan, value: r.gia_tri }))} />
        </InfoRow>
        {product.cong_nghe_tom_tat && (
          <InfoRow mang="thep" title="Vật liệu và cấu trúc">
            <p className="max-w-[68ch] text-[17px] leading-[1.7]">{product.cong_nghe_tom_tat}</p>
            <LienKet href="/cong-nghe" onNavigate={onNavigate} className="mt-2">
              Tìm hiểu các vật liệu VINALSTAR
            </LienKet>
          </InfoRow>
        )}
        {product.tuong_thich_ghi_chu && (
          <InfoRow mang="suong" title="Phạm vi sử dụng">
            <p className="max-w-[68ch] text-[17px] leading-[1.7]">{product.tuong_thich_ghi_chu}</p>
            <LienKet href="/ho-tro" onNavigate={onNavigate} className="mt-2">
              Hỗ trợ lắp đặt và bảo hành
            </LienKet>
          </InfoRow>
        )}
        <InfoRow mang="suong" title="Tài liệu">
          <div className="flex flex-col items-start">
            {documents.map((doc) => (
              <DownloadLink
                key={doc.loai}
                href={doc.url}
                onClick={() =>
                  trackEvent('download_document', {
                    tai_lieu: `${product.slug}_${doc.loai}`,
                    dinh_dang: 'PDF',
                  })
                }
              >
                {doc.ten}
              </DownloadLink>
            ))}
            <button type="button" onClick={handleDownloadSpecSheet} className="lien-ket">
              Tải phiếu thông số
            </button>
            <button type="button" onClick={() => window.print()} className="lien-ket">
              In trang này
            </button>
          </div>
        </InfoRow>
      </div>

      <ProductVideo url={product.video_url} title={product.ten_dong} />

      {product.phien_ban.length > 1 && (
        <section
          id="phien-ban"
          className="cho-neo mang mang-than nhip"
          aria-label="So sánh phiên bản"
        >
          <div className="khung">
            <h2>So sánh hai phiên bản</h2>
            <div className="mt-9 grid grid-cols-1 gap-12 md:mt-12 md:grid-cols-2 md:gap-10">
              {product.phien_ban.map((v) => (
                <div key={v.ten}>
                  <div className="nen-studio aspect-[4/3] overflow-hidden">
                    <Anh
                      image={v.anh}
                      sizes="(max-width: 768px) 100vw, 560px"
                      className={`h-full w-full ${
                        v.anh.fit === 'contain' ? cutoutFit(v.anh.src) : 'object-cover'
                      }`}
                    />
                  </div>
                  <h3 className="mt-6 text-[23px]">{v.ten}</h3>
                  <p className="mb-6 mt-1 text-[17px] text-[var(--xam-chu)]">{v.mo_ta}</p>
                  <SpecRows
                    narrow
                    rows={v.dong.map((r) => ({ label: r.nhan, value: r.gia_tri }))}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <div>
        {product.hoi_dap.length > 0 && (
          <InfoRow mang="thep" id="hoi-dap" title="Câu hỏi thường gặp">
            <MoreList items={product.hoi_dap.map((q) => ({ title: q.hoi, content: q.dap }))} />
          </InfoRow>
        )}
      </div>

      <VerificationProofBlock proof={product.kiem_chung} />
      <CustomerReviews productSlug={articleLookupSlug} />

      {relatedArticles.length > 0 && (
        <section aria-labelledby="bai-huong-dan" className="mang mang-suong nhip">
          <div className="khung">
            <h2 id="bai-huong-dan">Hướng dẫn liên quan</h2>
            <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.slice(0, 3).map((a) => (
                <ArticleCard key={a.slug} article={a} onNavigate={onNavigate} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      {diCung.length > 0 && (
        <section aria-labelledby="lam-cung-luc" className="mang mang-thep nhip-lon">
          <div className="khung">
            <h2 id="lam-cung-luc">Nên làm cùng lúc</h2>
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:mt-10 md:grid-cols-2 lg:gap-x-16">
              {diCung.map(({ product: p, vi_sao }) => (
                <div key={p.slug} className="grid grid-cols-1 gap-5 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-center">
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    onClick={() => onNavigate(getProductPath(p))}
                    className="group block"
                  >
                    <ProductCutout product={p} sizes="(max-width: 640px) 100vw, 200px" />
                  </button>
                  <div>
                    <h3 className="text-[21px]">{keepCodesTogether(p.ten_nhom)}</h3>
                    <p className="mt-2 text-[18px] leading-[1.65]">{vi_sao}</p>
                    <LienKet href={getProductPath(p)} onNavigate={onNavigate} className="mt-1">
                      Xem sản phẩm
                    </LienKet>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactBand
        title={`Cần tư vấn về ${product.ten_nhom.charAt(0).toLowerCase()}${product.ten_nhom.slice(1)}?`}
        description="Gọi hotline, đọc tên xe và đời xe để được tư vấn đúng cỡ và cách dùng."
        position={position}
        onNavigate={onNavigate}
      />
    </div>
  );
}
