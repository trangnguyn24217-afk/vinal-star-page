import { useBrandHub } from '../context/BrandHubContext';
import { config } from '../config';
import { IMAGES } from '../data/images';
import { TRANG_CAU_CHUYEN } from '../data/trang-cau-chuyen';
import { Anh } from '../components/Anh';
import { BanVeCo } from '../components/BanVeCo';
import { CustomerReviews } from '../components/CustomerReviews';
import { GiaiPhapChung } from '../components/GiaiPhapChung';
import { HangChuyen } from '../components/HangChuyen';
import { HomeHero } from '../components/HomeHero';
import { KhamXe } from '../components/KhamXe';
import { LienKet } from '../components/LienKet';
import { OSanPham } from '../components/OSanPham';
import { trackEvent } from '../utils/tracking';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

/** Bốn sản phẩm trên trang chủ, theo thứ tự hiện trên web. */
const HOME_PRODUCTS = ['gat-mua-aeroglide', 'loc-gio-dieu-hoa', 'tay-o-kinh', 'vien-sui-rua-kinh'];

/** Câu chuyện mở đầu cho cả bộ sản phẩm. */
const LEAD_STORY = 'mot-buoi-sang-o-gara';

const TEN_NHOM: Record<string, string> = {
  'gat-mua': 'Gạt mưa',
  'loc-gio-dieu-hoa': 'Lọc gió điều hòa',
  'tay-o-kinh': 'Tẩy ố kính',
  'vien-sui-rua-kinh': 'Viên sủi rửa kính',
};

/** Ba chuyện đọc thêm. */
const MORE_STORIES = [
  'mua-nguoc-gio-tren-cao-toc',
  'chuyen-xe-ve-sau-bua-nuong',
  'mui-la-tren-xe-moi-sang',
];

/** Ba bài chủ xe tự làm được ngay. */
const HOME_GUIDES = [
  'cach-chon-kich-thuoc-gat-mua',
  'cach-thay-loc-gio-dieu-hoa-tai-nha',
  'cach-tay-o-kinh-o-to-tai-nha',
];

/**
 * Trang chủ: một cú gạt mở đầu, bốn sản phẩm, bản vẽ chọn cỡ, khám xe, câu chuyện, việc tự làm
 * và số điện thoại.
 */
export function HomePage({ onNavigate }: HomePageProps) {
  const { products, knowledgeArticles } = useBrandHub();
  const homeProducts = HOME_PRODUCTS.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const findStory = (slug: string) => TRANG_CAU_CHUYEN.find((s) => s.slug === slug)!;
  const lead = findStory(LEAD_STORY);
  const leadPath = `/cau-chuyen/${lead.slug}`;
  const guides = HOME_GUIDES.map((slug) => knowledgeArticles.find((a) => a.slug === slug)).filter(
    (a): a is NonNullable<typeof a> => Boolean(a)
  );

  return (
    <div className="bg-[var(--trang)]">
      <HomeHero onNavigate={onNavigate} />

      {/* BỐN MÓN: mỗi món một mảng màu lấy từ chính nó */}
      <section aria-labelledby="san-pham-trang-chu">
        <div className="khung flex flex-col justify-between gap-x-12 gap-y-4 py-14 md:flex-row md:items-end md:py-20">
          <h2 id="san-pham-trang-chu" className="max-w-[14em]">
            Bốn món nhỏ, ít ai nhắc bạn thay
          </h2>
          <p className="max-w-[46ch] text-[18px] leading-[1.6] text-[var(--xam-chu)]">
            VINALSTAR là thương hiệu của {config.DOANH_NGHIEP.ten_cong_ty} tại Hà&nbsp;Nội, chuyên về
            những món nhỏ này.
          </p>
        </div>
        <div className="khung">
          <h2 className="border-t border-[var(--xam-nhat)] pb-8 pt-7 !text-[clamp(23px,2.7vw,38px)] !leading-[1.35] !tracking-normal md:pb-10 md:pt-9">
            KHÁM PHÁ CÁC GIẢI&nbsp;PHÁP CỦA CHÚNG TÔI
          </h2>
        </div>
        <GiaiPhapChung onNavigate={onNavigate} />
        <div className="khung">
          <h2 className="border-t border-[var(--xam-nhat)] pb-8 pt-7 !text-[clamp(23px,2.7vw,38px)] !leading-[1.35] !tracking-normal md:pb-10 md:pt-9">
            VẤN ĐỀ ĐÃ ĐƯỢC CHÚNG&nbsp;TÔI GIẢI&nbsp;QUYẾT
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {homeProducts.map((product) => (
            <OSanPham key={product.slug} product={product} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {homeProducts[0] && <BanVeCo product={homeProducts[0]} onNavigate={onNavigate} />}

      <KhamXe
        onNavigate={onNavigate}
        position="trang_chu"
        title="Xe bạn đang gặp chuyện gì?"
        description="Chọn một hoặc nhiều dòng. Bên mình chỉ việc nên làm trước, việc làm sau."
        mang="thep"
      />

      {/* CÂU CHUYỆN: một chuyện lớn, ba chuyện nhỏ */}
      <section aria-labelledby="cau-chuyen-trang-chu" className="mang mang-than">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <a
            href={leadPath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(leadPath);
            }}
            tabIndex={-1}
            aria-hidden="true"
            className="group block min-h-[260px] overflow-hidden lg:min-h-[620px]"
          >
            <Anh
              image={IMAGES.kinhMua}
              decorative
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full object-cover"
            />
          </a>
          <div className="flex flex-col justify-between gap-10 px-5 py-12 md:px-10 lg:px-16 lg:py-16">
            <h2 id="cau-chuyen-trang-chu" className="max-w-[9em]">
              {lead.tieu_de}
            </h2>
            <div className="max-w-[46ch]">
              <p className="text-[19px] leading-[1.6] text-[var(--xam-chu)]">{lead.mo_dau[0]}</p>
              <LienKet href={leadPath} onNavigate={onNavigate} className="gach-chan mt-5">
                Đọc tiếp câu chuyện
              </LienKet>
            </div>
          </div>
        </div>
        <div className="khung pb-16 pt-10 md:pb-24 md:pt-16">
          {MORE_STORIES.map((slug) => {
            const story = findStory(slug);
            return (
              <HangChuyen
                key={slug}
                href={`/cau-chuyen/${slug}`}
                nhom={story.nhom}
                tieuDe={story.tieu_de}
                anh={story.anh_the ?? story.anh}
                onNavigate={onNavigate}
              />
            );
          })}
          <div className="border-t border-[var(--xam-nhat)] pt-4">
            <LienKet href="/cau-chuyen" onNavigate={onNavigate}>
              Tất cả câu chuyện
            </LienKet>
          </div>
        </div>
      </section>

      <CustomerReviews />

      {/* TỰ LÀM TẠI NHÀ */}
      {guides.length > 0 && (
        <section aria-labelledby="tu-lam-tai-nha" className="mang mang-suong nhip-lon">
          <div className="khung">
            <h2 id="tu-lam-tai-nha">Việc bạn tự làm được</h2>
            <div className="mt-8 md:mt-12">
              {guides.map((article) => (
                <HangChuyen
                  key={article.slug}
                  href={`/kien-thuc/${article.slug}`}
                  nhom={TEN_NHOM[article.san_pham] ?? 'Hướng dẫn'}
                  tieuDe={article.tieu_de}
                  anh={article.anh}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-x-8 border-t border-[var(--xam-nhat)] pt-4">
              <LienKet href="/kien-thuc" onNavigate={onNavigate}>
                Tất cả bài hướng dẫn
              </LienKet>
              <LienKet href="/tin-tuc" onNavigate={onNavigate}>
                Tin tức
              </LienKet>
            </div>
          </div>
        </section>
      )}

      {/* LIÊN HỆ: một số điện thoại đủ lớn để bấm, một lối cho gara */}
      <section aria-labelledby="lien-he-trang-chu" className="mang mang-do nhip-lon">
        <div className="khung grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 id="lien-he-trang-chu" className="!text-[22px] !font-normal !leading-[1.45] !tracking-normal md:!text-[26px]">
              Chưa chắc xe dùng cỡ nào? Đọc tên xe và đời xe, bên mình tra giúp.
            </h2>
            <a
              href={`tel:${config.HOTLINE_RAW}`}
              onClick={() => trackEvent('click_goi', { vi_tri: 'trang_chu' })}
              className="mt-3 inline-block whitespace-nowrap text-[clamp(44px,9.4vw,136px)] font-semibold leading-[1.1] tracking-[-0.045em] tabular-nums hover:underline hover:decoration-[0.05em] hover:underline-offset-[0.1em]"
            >
              {config.HOTLINE_DISPLAY}
            </a>
          </div>
          <div className="lg:col-span-4 lg:pb-5">
            <p className="text-[18px] leading-[1.6]">Bạn có gara hoặc cửa hàng?</p>
            <LienKet href="/dai-ly" onNavigate={onNavigate} className="gach-chan">
              Đăng ký làm đại lý
            </LienKet>
          </div>
        </div>
      </section>
    </div>
  );
}
