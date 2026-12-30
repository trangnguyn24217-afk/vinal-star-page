import { motion, useScroll } from 'framer-motion';
import { useRef } from 'react';
import { Anh } from '../components/Anh';
import { LauKinh } from '../components/kinh/LauKinh';
import { LienKet } from '../components/LienKet';
import { AddToCartShopeeButton } from '../components/ShopeeCartModal';
import { StoryCard } from '../components/StoryCard';
import { SubBar, cutoutFit, keepCodesTogether } from '../components/ToiGian';
import { useBrandHub } from '../context/BrandHubContext';
import {
  TRANG_CAU_CHUYEN,
  getReadingMinutes,
  type TrangCauChuyen,
} from '../data/trang-cau-chuyen';
import { getProductPath } from '../utils/catalogueLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';

interface StoryPageProps {
  story: TrangCauChuyen;
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

/** Trang đọc một câu chuyện: cảnh mở đầu, nguyên do, con số, giải pháp, tự làm, câu kết. */
export function StoryPage({ story, breadcrumbs, onNavigate }: StoryPageProps) {
  const { products } = useBrandHub();
  const product = products.find((p) => p.slug === story.san_pham);
  const readRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: readRef, offset: ['start start', 'end end'] });

  const at = TRANG_CAU_CHUYEN.findIndex((s) => s.slug === story.slug);
  const next = [1, 2, 3].map((n) => TRANG_CAU_CHUYEN[(at + n) % TRANG_CAU_CHUYEN.length]);
  const withImages = story.giai_phap.phan.every((p) => p.anh);

  return (
    <div className="bg-[var(--trang)]">
      {/* Vạch cho biết đã đọc tới đâu */}
      <motion.div aria-hidden="true" className="vach-doc" style={{ scaleX: scrollYProgress }} />

      <article ref={readRef}>
        <header>
          <SubBar breadcrumbs={breadcrumbs} onNavigate={onNavigate} />
          <div className="khung pt-7 md:pt-12">
            <p className="mb-2 text-[17px]">
              {story.nhom}, đọc khoảng {getReadingMinutes(story)} phút
            </p>
            <h1 className="max-w-[17em]">{story.tieu_de}</h1>
            <p className="mt-5 max-w-[52ch] text-[19px] leading-[1.65] text-[var(--xam-chu)] md:text-[21px]">
              {story.tom_tat}
            </p>
          </div>
          {/* Ảnh tràn sát mép trái màn hình, mép phải thẳng hàng với nội dung */}
          <div className="anh-dau-chuyen mt-9 md:mt-12">
            <div className="anh-chuyen">
              <Anh
                image={story.anh}
                eager
                sizes="(max-width: 1024px) 100vw, 1300px"
                className={`aspect-[4/3] w-full object-cover sm:aspect-[21/10] ${story.vi_tri_anh ?? ''}`}
              />
            </div>
          </div>
        </header>

        <section aria-label="Mở đầu" className="mang mang-suong nhip">
          <div className="khung">
            <div className="max-w-[40em] space-y-6 text-[20px] leading-[1.7] md:text-[23px]">
              {story.mo_dau.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="nguyen-do" className="mang mang-thep nhip">
          <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-6">
              <h2 id="nguyen-do">{story.nguyen_do.tieu_de}</h2>
              <div className="mt-5 max-w-[60ch] space-y-5 text-[18px] leading-[1.75]">
                {story.nguyen_do.chu.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <Anh
              image={story.nguyen_do.anh}
              sizes="(max-width: 1024px) 100vw, 560px"
              className="aspect-[4/3] w-full bg-white object-cover lg:col-span-6"
            />
          </div>
        </section>

        {story.san_pham === 'tay-o-kinh' && (
          <section aria-label="Thử lau tấm kính bám màng dầu" className="mang mang-suong nhip">
            <div className="khung">
              <LauKinh position="cau_chuyen_tay_o" />
            </div>
          </section>
        )}

        {/* Một con số đứng riêng, làm nhịp nghỉ giữa nguyên do và giải pháp */}
        <section aria-label="Con số đáng nhớ" className="mang mang-than nhip-lon">
          <p className="khung grid grid-cols-1 items-baseline gap-x-14 gap-y-3 lg:grid-cols-[auto_minmax(0,1fr)]">
            <span className="con-so whitespace-nowrap font-bold">{story.con_so.so}</span>
            <span className="max-w-[30ch] text-[21px] leading-[1.55] md:text-[26px]">
              {story.con_so.chu}
            </span>
          </p>
        </section>

        <section aria-labelledby="giai-phap" className="mang mang-suong nhip">
          <div className="khung">
            <h2 id="giai-phap" className="max-w-[18em]">
              {story.giai_phap.tieu_de}
            </h2>
            {withImages ? (
              <div className="mt-10 space-y-12 md:mt-14 md:space-y-16">
                {story.giai_phap.phan.map((part, i) => (
                  <div
                    key={part.tieu_de}
                    className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center md:gap-14"
                  >
                    <div
                      className={`nen-studio aspect-[16/10] overflow-hidden ${i % 2 === 1 ? 'md:order-2' : ''}`}
                    >
                      <Anh
                        image={part.anh!}
                        sizes="(max-width: 768px) 100vw, 560px"
                        className={`h-full w-full ${
                          part.anh!.fit === 'contain'
                            ? part.anh!.src.includes('nen-trang')
                              ? 'object-contain mix-blend-multiply'
                              : cutoutFit(part.anh!.src)
                            : 'object-cover'
                        }`}
                      />
                    </div>
                    <div>
                      <h3 className="text-[23px] md:text-[26px]">{part.tieu_de}</h3>
                      <p className="mt-3 max-w-[52ch] text-[18px] leading-[1.75] text-[var(--xam-chu)]">
                        {part.chu}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-10 grid grid-cols-1 gap-9 md:mt-14 md:grid-cols-3 md:gap-10">
                {story.giai_phap.phan.map((part) => (
                  <div key={part.tieu_de}>
                    <h3 className="text-[23px]">{part.tieu_de}</h3>
                    <p className="mt-3 text-[17px] leading-[1.75] text-[var(--xam-chu)]">
                      {part.chu}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="tu-lam" className="mang mang-thep nhip">
          <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
            <div className={story.tu_lam.anh ? 'lg:col-span-7' : 'lg:col-span-9'}>
              <h2 id="tu-lam">{story.tu_lam.tieu_de}</h2>
              <ol className="mt-6 list-decimal space-y-4 pl-6 text-[18px] leading-[1.7] marker:font-bold marker:text-[var(--do)]">
                {story.tu_lam.buoc.map((step) => (
                  <li key={step} className="pl-2">
                    {step}
                  </li>
                ))}
              </ol>
              <LienKet href={story.tu_lam.lien_ket.href} onNavigate={onNavigate} className="mt-5">
                {story.tu_lam.lien_ket.ten}
              </LienKet>
            </div>
            {story.tu_lam.anh && (
              <Anh
                image={story.tu_lam.anh}
                sizes="(max-width: 1024px) 100vw, 460px"
                className="aspect-[16/10] w-full self-start bg-white object-cover lg:col-span-5"
              />
            )}
          </div>
        </section>

        {/* Câu kết quay lại đúng cảnh ban đầu, sản phẩm nằm ngay bên cạnh */}
        <section aria-label="Đoạn kết" className="mang mang-do nhip">
          <div className="khung grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-display max-w-[22em] text-[26px] font-bold leading-[1.4] md:text-[36px]">
                {story.ket}
              </p>
              {story.luu_y && (
                <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[var(--xam-chu)]">
                  <span className="font-semibold text-[var(--den)]">Lưu ý:</span> {story.luu_y}
                </p>
              )}
            </div>
            {!product && (
              <div className="giay p-6 md:p-8 lg:col-span-5">
                <h2 className="text-[22px]">Phụ tùng và thiết bị ô tô</h2>
                <p className="mt-2 text-[17px] leading-[1.65] text-[var(--xam-chu)]">
                  Gạt mưa, lọc gió điều hòa, kem tẩy ố kính và viên sủi rửa kính VINALSTAR.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
                  <a
                    href="/san-pham"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/san-pham');
                    }}
                    className="btn-primary px-6 text-[16px]"
                  >
                    Xem tất cả sản phẩm
                  </a>
                  <LienKet href="/dai-ly" onNavigate={onNavigate}>
                    Dành cho gara
                  </LienKet>
                </div>
              </div>
            )}
            {product && (
              <div className="giay grid grid-cols-[104px_minmax(0,1fr)] gap-5 p-5 md:p-7 lg:col-span-5">
                <span className="nen-studio block aspect-square self-start overflow-hidden">
                  <Anh
                    image={
                      product.slug === 'gat-mua-three-glide'
                        ? product.anh_dai_dien
                        : product.anh_tach_nen
                    }
                    decorative
                    sizes="104px"
                    className={`h-full w-full ${
                      product.slug === 'gat-mua-three-glide'
                        ? 'object-cover'
                        : cutoutFit(product.anh_tach_nen.src)
                    }`}
                  />
                </span>
                <div>
                  <h2 className="text-[20px] leading-[1.35]">
                    {keepCodesTogether(product.ten_nhom)}
                  </h2>
                  <p className="mt-1 text-[16px] leading-[1.6] text-[var(--xam-chu)]">
                    {keepCodesTogether(product.cau_ngan)}
                  </p>
                </div>
                <div className="col-span-2 flex flex-wrap items-center gap-x-7 gap-y-2">
                  <AddToCartShopeeButton
                    item={{
                      slug: product.slug,
                      name: product.ten_dong,
                      subtitle: product.cau_ngan,
                      sku: product.ma,
                      image: product.anh_tach_nen,
                      position: `cau_chuyen_${product.slug}`,
                    }}
                  />
                  <LienKet href={getProductPath(product)} onNavigate={onNavigate}>
                    Xem sản phẩm
                  </LienKet>
                </div>
              </div>
            )}
          </div>
        </section>
      </article>

      <section aria-labelledby="chuyen-khac" className="mang mang-suong nhip">
        <div className="khung">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
            <h2 id="chuyen-khac">Chuyện khác trên đường</h2>
            <LienKet href="/cau-chuyen" onNavigate={onNavigate}>
              Tất cả câu chuyện
            </LienKet>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-3 md:gap-8">
            {next.map((s) => (
              <StoryCard key={s.slug} story={s} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
