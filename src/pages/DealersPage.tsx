import { useMemo, useState } from 'react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import type { DealerRecord } from '../data/brandHubStore';
import {
  buildDealerMapEmbedUrl,
  filterDealers,
  getDealerProvinces,
  getDealerTypes,
} from '../utils/dealerLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { LeadForm } from '../components/LeadForm';
import { LienKet } from '../components/LienKet';
import { BulletList, InfoRow, PageIntro, scrollToId } from '../components/ToiGian';

interface DealersPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

/** Ít điểm bán thì hiện hết cho dễ nhìn; từ số này trở lên mới hiện bộ lọc. */
const FILTER_FROM = 7;

const FIELD_CLASS =
  'mt-1.5 min-h-[48px] w-full border border-[var(--xam-input)] bg-[var(--trang)] px-3.5 text-[16px] outline-none focus:border-[var(--den)]';

const B2B_BENEFITS = [
  {
    title: 'Mã hàng gọn, dễ quản lý tồn kho',
    body: '7 cỡ gạt mưa tiêu chuẩn (14"–26") và hơn 30 mã lọc gió điều hòa giúp gara và cửa hàng quay vòng hàng nhanh.',
  },
  {
    title: 'Có sẵn tài liệu kỹ thuật',
    body: 'Đối tác được cung cấp bảng đối chiếu kích thước theo dòng xe phổ biến tại Việt Nam, tài liệu PDF và bộ ảnh sản phẩm VINALSTAR.',
  },
  {
    title: 'Chiết khấu rõ ràng theo quy mô',
    body: 'Nhập hàng linh hoạt cho gara bảo dưỡng, cửa hàng phụ tùng, trung tâm detailing và nhà phân phối khu vực tỉnh.',
  },
  {
    title: 'Hậu mãi và bảo hành trực tiếp',
    body: 'Hỗ trợ kiểm tra kỹ thuật và xử lý bảo hành nhanh từ trụ sở Công ty TNHH VINAL tại Hà Nội qua đường dây trực tiếp.',
  },
];

export function DealersPage({ breadcrumbs, onNavigate }: DealersPageProps) {
  const { dealers } = useBrandHub();
  const [province, setProvince] = useState('all');
  const [dealerType, setDealerType] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedDealerId, setSelectedDealerId] = useState<number | null>(
    () => dealers.find((d) => d.latitude !== null)?.id ?? dealers[0]?.id ?? null
  );

  const provinces = useMemo(() => getDealerProvinces(dealers), [dealers]);
  const dealerTypes = useMemo(() => getDealerTypes(dealers), [dealers]);

  const filteredDealers = useMemo(
    () => filterDealers(dealers, { province, dealerType, query }),
    [dealers, province, dealerType, query]
  );

  const activeDealer: DealerRecord | null = useMemo(() => {
    const picked = filteredDealers.find((d) => d.id === selectedDealerId);
    if (picked) return picked;
    return filteredDealers[0] || dealers[0] || null;
  }, [filteredDealers, selectedDealerId, dealers]);

  const mapEmbedUrl = useMemo(() => buildDealerMapEmbedUrl(activeDealer), [activeDealer]);

  /** Gian hàng trực tuyến không có vị trí thật nên không hiện nút bản đồ. */
  const hasPlace = (d: DealerRecord) =>
    d.latitude !== null &&
    /google\.[a-z.]+\/maps|maps\.(app\.)?goo|maps\.google/.test(d.googleMapsUrl || '');
  const mappable = dealers.filter(hasPlace);

  const handleSelectDealer = (dealer: DealerRecord) => {
    setSelectedDealerId(dealer.id);
    trackEvent('dealer_search', {
      dai_ly: dealer.slug,
      tinh_thanh: dealer.province,
    });
  };

  return (
    <div className="bg-[var(--trang)]">
      <PageIntro
        kicker="Về công ty"
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Điểm bán và hợp tác đại lý"
        description="Trụ sở Công ty TNHH VINAL, các gian hàng trực tuyến chính hãng và chương trình dành cho gara, cửa hàng, nhà phân phối."
      >
        <button
          type="button"
          onClick={() => scrollToId('dang-ky-dai-ly')}
          className="btn-primary mt-7 px-7 text-[17px]"
        >
          Đăng ký làm đại lý
        </button>
      </PageIntro>

      <section className="mang mang-suong nhip" aria-label="Danh sách điểm bán chính hãng">
        <div className="khung">
          {dealers.length >= FILTER_FROM && (
            <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              <label htmlFor="dealer-province" className="text-[16px]">
                Tỉnh thành
                <select
                  id="dealer-province"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className={FIELD_CLASS}
                >
                  <option value="all">Tất cả</option>
                  {provinces.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </label>
              <label htmlFor="dealer-type" className="text-[16px]">
                Loại điểm bán
                <select
                  id="dealer-type"
                  value={dealerType}
                  onChange={(e) => setDealerType(e.target.value)}
                  className={FIELD_CLASS}
                >
                  <option value="all">Tất cả</option>
                  {dealerTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label htmlFor="dealer-search" className="text-[16px]">
                Tên hoặc địa chỉ
                <input
                  id="dealer-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className={FIELD_CLASS}
                />
              </label>
            </div>
          )}

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              {filteredDealers.length > 0 ? (
                <ul className="divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
                  {filteredDealers.map((dealer) => (
                    <li key={dealer.id} className="py-7">
                      <h2 className="text-[21px] leading-[1.4]">{dealer.name}</h2>
                      <p className="mt-1 text-[15px] text-[var(--xam-chu)]">{dealer.dealerType}</p>
                      <p className="mt-3 text-[17px] leading-[1.65]">{dealer.address}</p>
                      <p className="mt-1 text-[17px] leading-[1.65] text-[var(--xam-chu)]">
                        {dealer.servicesOffered}
                      </p>
                      <p className="mt-1 text-[17px] leading-[1.65] text-[var(--xam-chu)]">
                        {dealer.businessHours}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-x-8">
                        {dealer.googleMapsUrl && (
                          <LienKet
                            href={dealer.googleMapsUrl}
                            onClick={() => handleSelectDealer(dealer)}
                          >
                            {hasPlace(dealer) ? 'Chỉ đường' : 'Mở gian hàng'}
                          </LienKet>
                        )}
                        <a
                          href={`tel:${dealer.phone.replace(/\D/g, '')}`}
                          onClick={() => trackEvent('click_goi', { vi_tri: 'dealer_locator' })}
                          className="lien-ket tabular-nums"
                        >
                          {dealer.phone}
                        </a>
                        {hasPlace(dealer) && mappable.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleSelectDealer(dealer)}
                            className="lien-ket"
                          >
                            Xem trên bản đồ
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div>
                  <h2 className="text-[22px]">Chưa có điểm bán khớp với lựa chọn</h2>
                  <p className="mt-2 text-[17px] leading-[1.7] text-[var(--xam-chu)]">
                    VINAL AUTO giao hàng toàn quốc qua Shopee chính hãng.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setProvince('all');
                      setDealerType('all');
                      setQuery('');
                    }}
                    className="btn-outline mt-5 px-6 text-[16px]"
                  >
                    Xem tất cả điểm bán
                  </button>
                </div>
              )}
              <p className="mt-5 text-[15px] leading-[1.65] text-[var(--xam-chu)]">
                Danh sách chỉ gồm trụ sở Công ty TNHH VINAL, gian hàng trực tuyến đã xác thực và đại
                lý ủy quyền đã ký kết.
              </p>
            </div>

            <div className="lg:col-span-6">
              <iframe
                title={
                  activeDealer ? `Bản đồ ${activeDealer.name}` : 'Bản đồ trụ sở VINAL AUTO Hà Nội'
                }
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-square w-full border-0 bg-[var(--nen-nga)] lg:sticky lg:top-[100px]"
              />
            </div>
          </div>
        </div>
      </section>

      <div>
        <InfoRow mang="thep" title="Quyền lợi khi làm đại lý">
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
            {B2B_BENEFITS.map((b) => (
              <div key={b.title}>
                <h3 className="text-[19px]">{b.title}</h3>
                <p className="mt-1.5 text-[17px] leading-[1.7] text-[var(--xam-chu)]">{b.body}</p>
              </div>
            ))}
          </div>
        </InfoRow>

        <InfoRow mang="do" id="dang-ky-dai-ly" title="Đăng ký làm đại lý">
          <div className="mb-8 max-w-[68ch] text-[17px] leading-[1.7] text-[var(--xam-chu)]">
            <p>
              Điền thông tin đơn vị kinh doanh và nhóm hàng quan tâm. Bộ phận phát triển đại lý sẽ
              liên hệ gửi bảng mã hàng và chính sách nhập hàng chi tiết.
            </p>
            <div className="mt-4">
              <BulletList
                items={[
                  'Phản hồi trực tiếp từ bộ phận B2B Hà Nội',
                  'Cung cấp bảng mã lọc gió hơn 30 cỡ và gạt mưa 14"–26"',
                  'Hỗ trợ kiểm tra mẫu thực tế trước khi nhập lô',
                ]}
              />
            </div>
            <p className="mt-4">
              Cần trao đổi nhanh, gọi{' '}
              <a
                href={`tel:${config.HOTLINE_RAW}`}
                onClick={() => trackEvent('click_goi', { vi_tri: 'dealer_b2b_sidebar' })}
                className="font-semibold tabular-nums text-[var(--do)] hover:underline"
              >
                {config.HOTLINE_DISPLAY}
              </a>
              .
            </p>
          </div>
          <LeadForm
            formType="dealer"
            submitLabel="Gửi đăng ký"
            messageLabel="Nhu cầu nhập hàng và khu vực phân phối"
            messagePlaceholder="Ví dụ: Gara bảo dưỡng tại Đà Nẵng, quan tâm nhập gạt mưa AeroGlide, THREE-GLIDE và lọc gió điều hòa cho các dòng xe Nhật/Hàn..."
            onNavigate={onNavigate}
          />
        </InfoRow>
      </div>
    </div>
  );
}
