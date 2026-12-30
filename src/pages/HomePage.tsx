import { useBrandHub } from '../context/BrandHubContext';
import { config } from '../config';
import { IMAGES } from '../data/images';
import { TRANG_CAU_CHUYEN } from '../data/trang-cau-chuyen';
import { Anh } from '../components/Anh';
import { ArticleCard } from '../components/ArticleCard';
import { ColorTile } from '../components/ColorTile';
import { CustomerReviews } from '../components/CustomerReviews';
import { HomeHero } from '../components/HomeHero';
import { KhamXe } from '../components/KhamXe';
import { LienKet } from '../components/LienKet';
import { LauKinh } from '../components/kinh/LauKinh';
import { SolutionRow } from '../components/SolutionRow';
import { StoryCard } from '../components/StoryCard';
import { trackEvent } from '../utils/tracking';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

/** Bốn sản phẩm trên trang chủ, theo thứ tự hiện trên web. */
const HOME_PRODUCTS = ['gat-mua-aeroglide', 'loc-gio-dieu-hoa', 'tay-o-kinh', 'vien-sui-rua-kinh'];

/** Câu chuyện mở đầu cho cả bộ sản phẩm. */
const LEAD_STORY = 'mot-buoi-sang-o-gara';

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
 * Trang chủ đi theo mạch: cảnh trên đường, khám xe, VINALSTAR là ai, từng sản phẩm gỡ từng chuyện,
 * tự tay lau kính và câu chuyện, việc tự làm được, rồi mới tới liên hệ.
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

      <KhamXe
        onNavigate={onNavigate}
        position="trang_chu"
        title="Xe bạn đang gặp chuyện gì?"
        description="Chọn một hoặc nhiều dòng. Bên mình chỉ việc nên làm trước, việc làm sau."
      />

      {/* VINALSTAR LÀ AI */}
      <section aria-labelledby="vinalstar-la-ai" className="mang mang-thep nhip-lon">
        <div className="khung grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-16">
          <h2 id="vinalstar-la-ai" className="lg:col-span-5">
            Bốn món nhỏ, ít ai nhắc bạn thay
          </h2>
          <div className="lg:col-span-7">
            <p className="max-w-[58ch] text-[19px] leading-[1.7] md:text-[21px]">
              Dầu máy và lốp xe có lịch nhắc. Lưỡi gạt, tấm lọc gió, mặt kính và bình nước rửa kính
              thì không. VINALSTAR là thương hiệu của {config.DOANH_NGHIEP.ten_cong_ty} tại Hà Nội,
              chuyên về bốn món ấy.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8">
              <LienKet href={leadPath} onNavigate={onNavigate}>
                Chuyện {lead.tieu_de.charAt(0).toLowerCase()}
                {lead.tieu_de.slice(1)}
              </LienKet>
              <LienKet href="/gioi-thieu" onNavigate={onNavigate}>
                Về VINALSTAR
              </LienKet>
            </div>
          </div>
        </div>
      </section>

      {/* SẢN PHẨM: mỗi hàng bắt đầu từ một cảnh trên xe */}
      <section aria-labelledby="san-pham-trang-chu" className="mang mang-suong nhip-lon">
        <div className="khung">
          <h2 id="san-pham-trang-chu">Mỗi chuyện, một cách gỡ</h2>
          <div className="mt-8 space-y-16 md:mt-12 md:space-y-[104px]">
            {homeProducts.map((product, i) => (
              <SolutionRow
                key={product.slug}
                product={product}
                imageRight={i % 2 === 1}
                position="home"
                onNavigate={onNavigate}
              />
            ))}
          </div>
          <div className="mt-12 border-t border-[var(--xam-nhat)] pt-4 md:mt-20">
            <LienKet href="/san-pham" onNavigate={onNavigate}>
              Xem cả 6 sản phẩm và so sánh thông số
            </LienKet>
          </div>
        </div>
      </section>

      {/* CÂU CHUYỆN: một chuyện lớn, ba chuyện nhỏ */}
      <section aria-labelledby="cau-chuyen-trang-chu" className="mang mang-than nhip-lon">
        <div className="khung">
          {/* Khách tự lau kính để thấy vì sao đèn bị loang */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-4">
              <h2>Đèn không chói hơn. Kính bẩn hơn.</h2>
              <p className="mt-5 text-[19px] leading-[1.7] text-[var(--xam-chu)]">
                Ban ngày bạn khó thấy màng dầu trên kính. Ban đêm, nó kéo mỗi ngọn đèn thành một
                quầng sáng.
              </p>
              <LienKet
                href="/cau-chuyen/quang-sang-tren-kinh-luc-chin-gio-toi"
                onNavigate={onNavigate}
                className="mt-4"
              >
                Đọc câu chuyện
              </LienKet>
            </div>
            <div className="lg:col-span-8">
              <LauKinh position="trang_chu" />
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:mt-24 lg:grid-cols-12 lg:items-center lg:gap-16">
            <a
              href={leadPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(leadPath);
              }}
              tabIndex={-1}
              aria-hidden="true"
              className="group block aspect-[16/10] overflow-hidden lg:order-2 lg:col-span-7"
            >
              <Anh
                image={IMAGES.kinhMua}
                decorative
                sizes="(max-width: 1024px) 100vw, 660px"
                className="media-zoom-hover h-full w-full object-cover"
              />
            </a>
            <div className="lg:col-span-5">
              <h2 id="cau-chuyen-trang-chu">{lead.tieu_de}</h2>
              <p className="mt-5 text-[19px] leading-[1.7] text-[var(--xam-chu)]">
                {lead.mo_dau[0]}
              </p>
              <a
                href={leadPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(leadPath);
                }}
                className="btn-primary mt-7 px-7 text-[17px]"
              >
                Đọc tiếp câu chuyện
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-1 md:mt-20 md:flex-row md:items-end">
            <h3 className="text-[22px] md:text-[26px]">Chuyện khác trên đường</h3>
            <LienKet href="/cau-chuyen" onNavigate={onNavigate}>
              Tất cả câu chuyện
            </LienKet>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {MORE_STORIES.map((slug) => (
              <StoryCard
                key={slug}
                story={findStory(slug)}
                onNavigate={onNavigate}
                headingLevel="h3"
              />
            ))}
          </div>
        </div>
      </section>

      <CustomerReviews />

      {/* TỰ LÀM TẠI NHÀ */}
      {guides.length > 0 && (
        <section aria-labelledby="tu-lam-tai-nha" className="mang mang-suong nhip-lon">
          <div className="khung">
            <h2 id="tu-lam-tai-nha">Việc bạn tự làm được</h2>
            <p className="mt-4 max-w-[60ch] text-[18px] leading-[1.7]">
              Đo cỡ gạt, thay lọc gió, tẩy ố kính: làm tại nhà, theo từng bước.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 md:mt-10 md:grid-cols-3">
              {guides.map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  onNavigate={onNavigate}
                  compact
                />
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8">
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

      {/* HAI NHÓM KHÁCH, HAI LỐI ĐI */}
      <section aria-label="Liên hệ và hợp tác" className="pb-16 md:pb-[104px]">
        <div className="khung grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <ColorTile
            mang="do"
            title="Chưa chắc xe dùng cỡ nào?"
            description="Đọc tên xe và đời xe, bên mình tra cỡ giúp bạn."
            label={<span className="tabular-nums">Gọi {config.HOTLINE_DISPLAY}</span>}
            href={`tel:${config.HOTLINE_RAW}`}
            onClick={() => trackEvent('click_goi', { vi_tri: 'trang_chu' })}
          />
          <ColorTile
            mang="chi"
            title="Bạn có gara hoặc cửa hàng?"
            description="Gửi thông tin để nhận tư vấn nhập hàng VINALSTAR."
            label="Đăng ký làm đại lý"
            href="/dai-ly"
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  );
}
