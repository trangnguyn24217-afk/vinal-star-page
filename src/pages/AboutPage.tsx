import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import { IMAGES } from '../data/images';
import { hasRealImage, isPlaceholderValue } from '../utils/catalogueLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from '../components/Anh';
import { ContactBand } from '../components/ContactBand';
import { LienKet } from '../components/LienKet';
import { MaskImageReveal } from '../components/MotionPrimitives';
import {
  DownloadLink,
  InfoRow,
  JumpLinks,
  PageIntro,
  ProductStrip,
  SpecRows,
} from '../components/ToiGian';

interface AboutPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

/** Cách làm việc: mỗi ý chỉ ra chỗ khách kiểm chứng được ngay trên web. */
const HABITS = [
  {
    title: 'Nói cả điều sản phẩm không làm được',
    body: 'Kem tẩy ố không sửa được kính đã xước. Gạt mưa mới vẫn kêu nếu kính còn màng dầu. Những giới hạn ấy ghi ngay trên trang sản phẩm.',
    link: { label: 'Xem các sản phẩm', href: '/san-pham' },
  },
  {
    title: 'Ghi rõ thứ nằm bên trong',
    body: 'Graphite Nano, thép 14 mm, thép SK5, giấy lọc F6, than hoạt tính, Cerium Dioxide. Mỗi vật liệu có phần giải thích, thông số và lưu ý riêng.',
    link: { label: 'Vật liệu bên trong', href: '/cong-nghe' },
  },
  {
    title: 'Đúng cỡ rồi mới bán',
    body: 'Gạt mưa và lọc gió sai cỡ thì tốt mấy cũng không lắp được. Chưa chắc cỡ nào, bạn gọi hotline và đọc tên xe, đời xe.',
    link: { label: 'Cách chọn cỡ gạt mưa', href: '/kien-thuc/cach-chon-kich-thuoc-gat-mua' },
  },
  {
    title: 'Để bạn tự làm được',
    body: 'Thay lọc gió, đo cỡ gạt, pha viên sủi: việc nào cũng có hướng dẫn từng bước, đọc xong làm được tại nhà.',
    link: { label: 'Tự chăm xe', href: '/kien-thuc' },
  },
];

/** Số liệu lấy từ danh mục sản phẩm đang có trên web. */
const FACTS = [
  { value: '6', label: 'sản phẩm trong 4 dòng hàng' },
  { value: '7', label: 'cỡ gạt mưa, từ 14 đến 26 inch' },
  { value: '30+', label: 'cỡ lọc gió theo dòng xe, đời xe' },
];

export function AboutPage({ breadcrumbs, onNavigate }: AboutPageProps) {
  const { mediaAssets } = useBrandHub();
  const dn = config.DOANH_NGHIEP;
  const real = (v: string) => !isPlaceholderValue(v);

  const profile = [
    { nhan: 'Tên pháp nhân', gia_tri: dn.ten_cong_ty },
    { nhan: 'Tên thương mại', gia_tri: dn.ten_thuong_mai },
    { nhan: 'Thương hiệu sản phẩm', gia_tri: dn.ten_thuong_hieu },
    { nhan: 'Năm thành lập', gia_tri: dn.nam_thanh_lap },
    { nhan: 'Mã số thuế', gia_tri: dn.ma_so_thue },
    { nhan: 'Địa chỉ trụ sở', gia_tri: dn.dia_chi },
    { nhan: 'Hotline tư vấn', gia_tri: config.HOTLINE_DISPLAY },
    { nhan: 'Email', gia_tri: dn.email },
    { nhan: 'Chứng nhận', gia_tri: dn.chung_nhan_chi_tiet },
    { nhan: 'Hệ thống phân phối', gia_tri: dn.he_thong_phan_phoi_mo_ta },
  ].filter((r) => real(r.gia_tri));

  const commitments = dn.cam_ket_chat_luong.filter((i) => real(i.noi_dung));

  const capacityImages = [IMAGES.company.kho, IMAGES.company.sanXuat, IMAGES.company.kiemDinh];
  const capacity = dn.nang_luc
    .map((c, i) => ({ ...c, anh: capacityImages[i] }))
    .filter((c) => real(c.noi_dung) || (c.anh && hasRealImage(c.anh)));

  // Sứ mệnh, tầm nhìn chỉ hiện khi công ty đã điền nội dung thật trong config.js.
  const direction = [
    { title: 'Sứ mệnh', body: dn.su_menh },
    { title: 'Tầm nhìn', body: dn.tam_nhin },
    { title: 'Giá trị cốt lõi', body: dn.gia_tri_cot_loi },
  ].filter((d) => real(d.body));

  const sections = [
    { id: 'chuyen-bat-dau', label: 'Vì sao là bốn món này' },
    { id: 'cach-lam-viec', label: 'Cách làm việc' },
    { id: 'dong-san-pham', label: 'Sản phẩm' },
    { id: 'ho-so', label: 'Thông tin công ty' },
    { id: 'media-center', label: 'Logo và ảnh' },
  ];

  return (
    <div className="bg-[var(--trang)]">
      <PageIntro
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Ngày nắng bạn quên chúng. Tối mưa bạn cần chúng."
        description="Lưỡi gạt, tấm lọc gió, mặt kính, bình nước rửa kính. VINALSTAR lo bốn món nhỏ ấy."
      />

      <div className="thanh-dinh">
        <div className="khung">
          <JumpLinks label="Các phần trong trang giới thiệu" items={sections} />
        </div>
      </div>

      <MaskImageReveal>
        <Anh
          image={
            hasRealImage(IMAGES.company.toanCanh)
              ? IMAGES.company.toanCanh
              : IMAGES.categories['gat-mua']
          }
          eager
          sizes="100vw"
          className="aspect-[4/3] w-full object-cover sm:aspect-[21/9]"
        />
      </MaskImageReveal>

      <section
        id="chuyen-bat-dau"
        aria-labelledby="tieu-de-bat-dau"
        className="cho-neo mang mang-suong nhip-lon"
      >
        <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
          <h2 id="tieu-de-bat-dau" className="lg:col-span-5">
            Món nhỏ hỏng dần, không báo trước
          </h2>
          <div className="max-w-[58ch] space-y-6 text-[19px] leading-[1.75] md:text-[21px] lg:col-span-7">
            {real(dn.cau_chuyen_cong_ty) ? (
              <p>{dn.cau_chuyen_cong_ty}</p>
            ) : (
              <>
                <p>
                  Lưỡi gạt chai đi từng chút dưới nắng. Tấm lọc gió ngả đen sau hộp đồ ghế phụ. Màng
                  dầu dày lên trên kính. Không đèn báo nào sáng, nên bạn quen dần với tiếng rít, mùi
                  ẩm và quầng sáng ban đêm.
                </p>
                <p>
                  Rồi một tối mưa, bạn nhìn đường qua đúng lớp kính và lưỡi gạt ấy. VINALSTAR chọn
                  lo phần này của chiếc xe: những gì bạn nhìn qua và hít thở mỗi khi cầm lái.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section aria-label="VINALSTAR qua ba con số" className="mang mang-than nhip-lon">
        <ul className="khung grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {FACTS.map((fact) => (
            <li key={fact.label}>
              <span className="con-so block font-bold">{fact.value}</span>
              <span className="mt-3 block max-w-[26ch] text-[18px] leading-[1.55] md:text-[20px]">
                {fact.label}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="cach-lam-viec"
        aria-labelledby="tieu-de-cach-lam-viec"
        className="cho-neo mang mang-suong nhip-lon"
      >
        <div className="khung">
          <h2 id="tieu-de-cach-lam-viec">Bốn thói quen của bên mình</h2>
          <div className="mt-8 border-t border-[var(--xam-nhat)] md:mt-12">
            {HABITS.map((habit) => (
              <div
                key={habit.title}
                className="grid grid-cols-1 gap-x-16 gap-y-3 border-b border-[var(--xam-nhat)] py-7 md:grid-cols-12 md:py-9"
              >
                <h3 className="text-[22px] md:col-span-5 md:text-[26px]">{habit.title}</h3>
                <div className="md:col-span-7">
                  <p className="max-w-[60ch] text-[18px] leading-[1.7] text-[var(--xam-chu)]">
                    {habit.body}
                  </p>
                  <LienKet href={habit.link.href} onNavigate={onNavigate} className="mt-1">
                    {habit.link.label}
                  </LienKet>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div>
        {direction.length > 0 && (
          <InfoRow mang="do" title="Sứ mệnh và tầm nhìn">
            <TextBlocks items={direction} oneColumn />
          </InfoRow>
        )}

        {commitments.length > 0 && (
          <InfoRow mang="thep" title="Cam kết chất lượng">
            <TextBlocks items={commitments.map((c) => ({ title: c.tieu_de, body: c.noi_dung }))} />
          </InfoRow>
        )}
      </div>

      {dn.video_gioi_thieu_url && (
        <section className="mang mang-than nhip">
          <div className="khung">
            <video
              src={dn.video_gioi_thieu_url}
              controls
              playsInline
              className="aspect-video w-full bg-[var(--nen-toi)] object-cover"
            />
          </div>
        </section>
      )}

      {capacity.length > 0 && (
        <section aria-labelledby="nang-luc" className="mang mang-chi nhip">
          <div className="khung">
            <h2 id="nang-luc">Kho hàng và năng lực</h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {capacity.map((c) => (
                <div key={c.id}>
                  {c.anh && hasRealImage(c.anh) && (
                    <Anh image={c.anh} className="mb-5 aspect-[4/3] w-full object-cover" />
                  )}
                  <h3>{c.tieu_de}</h3>
                  {real(c.noi_dung) && (
                    <p className="mt-2 text-[17px] leading-[1.7] text-[var(--xam-chu)]">
                      {c.noi_dung}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="dong-san-pham" className="mang mang-thep nhip">
        <div className="khung">
          <h2 id="dong-san-pham" className="mb-9">
            Sản phẩm {dn.ten_thuong_hieu}
          </h2>
          <ProductStrip onNavigate={onNavigate} />
        </div>
      </section>

      <div>
        <InfoRow mang="suong" id="ho-so" title="Đơn vị đứng sau VINALSTAR">
          <p className="mb-8 max-w-[68ch] text-[18px] leading-[1.7]">{dn.gioi_thieu_ngan}</p>
          <SpecRows rows={profile.map((r) => ({ label: r.nhan, value: r.gia_tri }))} />
          {real(dn.cau_cam_ket) && (
            <p className="mt-6 text-[18px] font-semibold leading-[1.6]">{dn.cau_cam_ket}</p>
          )}
        </InfoRow>

        <InfoRow mang="thep" id="media-center" title="Logo và ảnh cho đối tác">
          <p className="mb-6 max-w-[62ch] text-[17px] leading-[1.7] text-[var(--xam-chu)]">
            Logo, ảnh sản phẩm tách nền và tài liệu kỹ thuật cho báo chí, gara và đại lý.
          </p>
          <ul className="divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
            {mediaAssets.map((asset) => (
              <li
                key={asset.id}
                className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-5 py-4 sm:grid-cols-[88px_minmax(0,1fr)_auto]"
              >
                <span className="nen-studio flex aspect-square items-center justify-center overflow-hidden p-2">
                  {asset.format === 'PDF' ? (
                    <span className="text-[15px] font-semibold text-[var(--xam-chu)]">PDF</span>
                  ) : (
                    <img
                      src={asset.url}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-contain p-1"
                    />
                  )}
                </span>
                <span>
                  <span className="block text-[17px] font-semibold leading-[1.45]">
                    {asset.title}
                  </span>
                  <span className="mt-0.5 block text-[15px] text-[var(--xam-chu)]">
                    {asset.format}, {asset.dimensions}
                  </span>
                </span>
                <span className="col-start-2 sm:col-start-3">
                  <DownloadLink
                    href={asset.url}
                    onClick={() =>
                      trackEvent('download_document', {
                        tai_lieu: asset.id,
                        dinh_dang: asset.format,
                      })
                    }
                  >
                    Tải về
                  </DownloadLink>
                </span>
              </li>
            ))}
          </ul>
          <LienKet href="/dai-ly" onNavigate={onNavigate} className="mt-5">
            Đăng ký làm đại lý
          </LienKet>
        </InfoRow>
      </div>

      <ContactBand
        title="Muốn hỏi thẳng một người?"
        description="Gọi hotline để hỏi về sản phẩm theo dòng xe hoặc chuyện hợp tác đại lý."
        position="trang_gioi_thieu"
        onNavigate={onNavigate}
      />
    </div>
  );
}

function TextBlocks({
  items,
  oneColumn = false,
}: {
  items: { title: string; body: string }[];
  oneColumn?: boolean;
}) {
  return (
    <div
      className={`grid max-w-[76ch] grid-cols-1 gap-x-10 gap-y-8 ${oneColumn ? '' : 'md:grid-cols-2'}`}
    >
      {items.map((item) => (
        <div key={item.title}>
          <h3 className="text-[19px]">{item.title}</h3>
          <p className="mt-1.5 text-[17px] leading-[1.7] text-[var(--xam-chu)]">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
