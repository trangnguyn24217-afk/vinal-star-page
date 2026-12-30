import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Handshake,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Store,
} from 'lucide-react';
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
import { Breadcrumb } from '../components/Breadcrumb';
import { LeadForm } from '../components/LeadForm';
import {
  RevealBlock,
  RevealItem,
  RevealStagger,
  SectionHeading,
} from '../components/MotionPrimitives';

interface DealersPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

const B2B_BENEFITS = [
  {
    code: '01',
    title: 'Danh mục chuẩn SKU, dễ quản lý tồn kho',
    body: 'Hệ thống 7 cỡ gạt mưa tiêu chuẩn (14"–26") và hơn 30 mã lọc gió điều hòa giúp gara và cửa hàng tối ưu mã hàng quay vòng nhanh.',
  },
  {
    code: '02',
    title: 'Tài liệu kỹ thuật & tra cứu xe đồng bộ',
    body: 'Đối tác được cung cấp bảng đối chiếu kích thước theo dòng xe phổ biến tại Việt Nam, tài liệu PDF và bộ hình ảnh studio VINALSTAR.',
  },
  {
    code: '03',
    title: 'Chính sách chiết khấu rõ ràng theo quy mô',
    body: 'Cơ chế nhập hàng linh hoạt cho gara bảo dưỡng, cửa hàng phụ tùng, trung tâm detailing và nhà phân phối khu vực tỉnh.',
  },
  {
    code: '04',
    title: 'Đồng hành hậu mãi & bảo hành trực tiếp',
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

  const handleSelectDealer = (dealer: DealerRecord) => {
    setSelectedDealerId(dealer.id);
    trackEvent('dealer_search', {
      dai_ly: dealer.slug,
      tinh_thanh: dealer.province,
    });
  };

  return (
    <div className="bg-[var(--trang)]">
      {/* Header & Locator Filter */}
      <section className="border-b border-[var(--xam-nhat)] pb-12 pt-6 md:pb-16 md:pt-8">
        <div className="khung">
          <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />

          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end md:mt-12">
            <RevealBlock className="max-w-[780px]">
              <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--do)]">
                DEALER LOCATOR & B2B PARTNERSHIP
              </p>
              <h1 className="mt-2">Hệ thống phân phối chính hãng & Hợp tác đại lý</h1>
              <p className="mt-4 text-[17px] leading-[1.7] text-[var(--xam-chu)]">
                Tra cứu trụ sở Công ty TNHH VINAL, các kênh thương mại điện tử chính hãng, đại lý
                được ủy quyền hoặc đăng ký trở thành đối tác phân phối VINALSTAR tại địa phương.
              </p>
            </RevealBlock>

            <a
              href="#dang-ky-dai-ly"
              className="btn-primary shrink-0 px-6 text-[15px]"
            >
              <Handshake className="h-4 w-4" aria-hidden="true" />
              <span>Đăng ký hợp tác đại lý (B2B)</span>
              <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Filter bar */}
          <div className="mt-10 grid grid-cols-1 gap-4 border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-4 md:grid-cols-12 md:p-5">
            <div className="md:col-span-4">
              <label
                htmlFor="dealer-province"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--xam-chu)]"
              >
                Khu vực / Tỉnh thành
              </label>
              <select
                id="dealer-province"
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full border border-[#d6d9dd] bg-[var(--trang)] px-3.5 text-[14.5px] text-[var(--den)] outline-none focus:border-[var(--den)]"
              >
                <option value="all">Tất cả khu vực ({provinces.length})</option>
                {provinces.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="dealer-type"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--xam-chu)]"
              >
                Loại điểm phân phối
              </label>
              <select
                id="dealer-type"
                value={dealerType}
                onChange={(e) => setDealerType(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full border border-[#d6d9dd] bg-[var(--trang)] px-3.5 text-[14.5px] text-[var(--den)] outline-none focus:border-[var(--den)]"
              >
                <option value="all">Tất cả hình thức</option>
                {dealerTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="dealer-search"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--xam-chu)]"
              >
                Tìm theo tên / địa chỉ / dịch vụ
              </label>
              <div className="relative mt-1.5">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--xam)]"
                  aria-hidden="true"
                />
                <input
                  id="dealer-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Hà Nội, Shopee, Long Biên..."
                  className="min-h-[44px] w-full border border-[#d6d9dd] bg-[var(--trang)] pl-10 pr-4 text-[14.5px] text-[var(--den)] outline-none focus:border-[var(--den)]"
                />
              </div>
            </div>
          </div>

          {/* Split Dealer Directory & Map View */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Dealer Directory list */}
            <div className="space-y-4 lg:col-span-5">
              <p className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--xam-chu)]">
                DANH BẠ CHÍNH HÃNG ({filteredDealers.length} ĐIỂM)
              </p>

              {filteredDealers.length > 0 ? (
                <div className="space-y-3">
                  {filteredDealers.map((dealer) => {
                    const isSelected = activeDealer?.id === dealer.id;
                    return (
                      <article
                        key={dealer.id}
                        className={`border p-5 transition-colors ${
                          isSelected
                            ? 'border-[var(--do)] bg-[var(--nen-nga)]'
                            : 'border-[var(--xam-nhat)] bg-[var(--trang)] hover:border-[var(--den)]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--do)]">
                            {dealer.dealerType}
                          </span>
                          {dealer.isAuthorized && (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#146c43]">
                              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>CHÍNH HÃNG</span>
                            </span>
                          )}
                        </div>

                        <h2 className="mt-2 text-[18px] font-bold leading-[1.35]">
                          <button
                            type="button"
                            onClick={() => handleSelectDealer(dealer)}
                            className="text-left hover:text-[var(--do)]"
                          >
                            {dealer.name}
                          </button>
                        </h2>

                        <p className="mt-2 flex items-start gap-2 text-[14px] leading-[1.55] text-[var(--xam-chu)]">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--den)]" aria-hidden="true" />
                          <span>{dealer.address}</span>
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13.5px] text-[var(--xam-chu)]">
                          <span className="inline-flex items-center gap-1.5 font-semibold tabular-nums text-[var(--den)]">
                            <Phone className="h-3.5 w-3.5 text-[var(--do)]" aria-hidden="true" />
                            {dealer.phone}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {dealer.businessHours}
                          </span>
                        </div>

                        <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[var(--xam-chu)]">
                          {dealer.servicesOffered}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[var(--xam-nhat)] pt-3">
                          <button
                            type="button"
                            onClick={() => handleSelectDealer(dealer)}
                            className="text-[13.5px] font-semibold text-[var(--den)] underline underline-offset-4 hover:text-[var(--do)]"
                          >
                            {dealer.latitude !== null ? 'Xem trên bản đồ' : 'Xem thông tin kênh'}
                          </button>
                          {dealer.googleMapsUrl && (
                            <a
                              href={dealer.googleMapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--do)] hover:underline"
                            >
                              <span>
                                {dealer.latitude !== null ? 'Chỉ đường Google Maps' : 'Mở gian hàng'}
                              </span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-6">
                  <p className="text-[15px] font-semibold text-[var(--den)]">
                    Chưa có điểm đại lý khớp bộ lọc hiện tại.
                  </p>
                  <p className="mt-1.5 text-[14px] text-[var(--xam-chu)]">
                    VINAL AUTO giao hàng toàn quốc qua Shopee chính hãng và đang mở rộng đại lý ủy
                    quyền tại các tỉnh thành.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setProvince('all');
                      setDealerType('all');
                      setQuery('');
                    }}
                    className="btn-outline mt-4 px-4 text-[13.5px]"
                  >
                    Hiển thị tất cả điểm phân phối
                  </button>
                </div>
              )}
            </div>

            {/* Right: Interactive Map & Active Location Detail */}
            <div className="lg:col-span-7">
              <div className="border border-[var(--xam-nhat)] bg-[var(--trang)]">
                <div className="aspect-[16/10] w-full bg-[var(--nen-nga)]">
                  <iframe
                    title={
                      activeDealer
                        ? `Bản đồ vị trí ${activeDealer.name}`
                        : 'Bản đồ trụ sở VINAL AUTO Hà Nội'
                    }
                    src={mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>

                {activeDealer && (
                  <div className="border-t border-[var(--xam-nhat)] p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--do)]">
                        {activeDealer.latitude !== null ? (
                          <Building2 className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Store className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{activeDealer.dealerType}</span>
                      </span>
                      <span className="font-mono text-[12px] text-[var(--xam-chu)]">
                        {activeDealer.province}
                      </span>
                    </div>

                    <h3 className="mt-2 text-[22px] font-bold">{activeDealer.name}</h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[var(--xam-chu)]">
                      {activeDealer.address}
                    </p>
                    <p className="mt-2 text-[14.5px] text-[var(--den)]">
                      <strong>Dịch vụ:</strong> {activeDealer.servicesOffered}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={`tel:${config.HOTLINE_RAW}`}
                        onClick={() => trackEvent('click_goi', { vi_tri: 'dealer_locator' })}
                        className="btn-primary px-5 text-[14.5px]"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span className="tabular-nums">Gọi {activeDealer.phone}</span>
                      </a>
                      {activeDealer.googleMapsUrl && (
                        <a
                          href={activeDealer.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline px-5 text-[14.5px]"
                        >
                          <span>
                            {activeDealer.latitude !== null
                              ? 'Mở trên Google Maps'
                              : 'Truy cập kênh phân phối'}
                          </span>
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-4 text-[13.5px] leading-[1.6] text-[var(--xam-chu)]">
                Lưu ý minh bạch: Danh bạ trên chỉ hiển thị trụ sở chính thức của Công ty TNHH VINAL,
                các gian hàng trực tuyến đã xác thực và đại lý ủy quyền đã ký kết. Mạng lưới đại lý
                tỉnh được cập nhật liên tục từ hệ thống quản trị VINALSTAR.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Business Partnership Registration */}
      <section id="dang-ky-dai-ly" aria-labelledby="tieu-de-hop-tac" className="nhip bg-[var(--nen-nga)]">
        <div className="khung">
          <div className="max-w-[820px]">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--do)]">
              BUSINESS PARTNERSHIP PROGRAM (B2B)
            </p>
            <SectionHeading
              id="tieu-de-hop-tac"
              title="Đăng ký hợp tác đại lý, gara và nhà phân phối VINALSTAR"
            />
            <p className="mt-3 text-[16px] leading-[1.7] text-[var(--xam-chu)]">
              VINAL AUTO tìm kiếm đối tác là gara bảo dưỡng, cửa hàng phụ tùng ô tô, trung tâm chăm
              sóc xe và nhà phân phối khu vực trên toàn quốc.
            </p>
          </div>

          <RevealStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {B2B_BENEFITS.map((b) => (
              <RevealItem
                key={b.code}
                className="border border-[var(--xam-nhat)] border-t-2 border-t-[var(--den)] bg-[var(--trang)] p-6"
              >
                <span className="font-mono text-[12px] font-bold text-[var(--do)]">{b.code}</span>
                <h3 className="mt-2 text-[18px] leading-[1.35]">{b.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--xam-chu)]">
                  {b.body}
                </p>
              </RevealItem>
            ))}
          </RevealStagger>

          {/* Partnership Form */}
          <div className="mt-12 grid grid-cols-1 gap-10 border border-[var(--xam-nhat)] bg-[var(--trang)] p-6 md:p-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
                HỒ SƠ ĐỐI TÁC
              </p>
              <h3 className="mt-2 text-[23px]">Gửi đề xuất hợp tác phân phối</h3>
              <p className="mt-3 text-[15px] leading-[1.68] text-[var(--xam-chu)]">
                Điền thông tin đơn vị kinh doanh và nhóm hàng quan tâm. Bộ phận phát triển đại lý
                VINAL AUTO sẽ liên hệ gửi bảng quy cách SKU và chính sách nhập hàng chi tiết.
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[var(--xam-nhat)] pt-5 text-[14.5px] text-[var(--den)]">
                {[
                  'Phản hồi trực tiếp từ bộ phận B2B Hà Nội',
                  'Cung cấp bảng mã lọc gió 30+ cỡ & gạt mưa 14"–26"',
                  'Hỗ trợ kiểm tra mẫu thực tế trước khi nhập lô',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--do)]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[var(--xam-nhat)] pt-5">
                <p className="text-[13.5px] text-[var(--xam-chu)]">Trao đổi nhanh qua Hotline B2B:</p>
                <a
                  href={`tel:${config.HOTLINE_RAW}`}
                  onClick={() => trackEvent('click_goi', { vi_tri: 'dealer_b2b_sidebar' })}
                  className="mt-1 inline-flex items-center gap-2 text-[19px] font-bold tabular-nums text-[var(--den)] hover:text-[var(--do)]"
                >
                  <Phone className="h-4 w-4 text-[var(--do)]" aria-hidden="true" />
                  <span>{config.HOTLINE_DISPLAY}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <LeadForm
                formType="dealer"
                submitLabel="Gửi đăng ký hợp tác đại lý"
                messageLabel="Nhu cầu nhập hàng & khu vực phân phối"
                messagePlaceholder="Ví dụ: Gara bảo dưỡng tại Đà Nẵng, quan tâm nhập gạt mưa AeroGlide, THREE-GLIDE và lọc gió điều hòa cho các dòng xe Nhật/Hàn..."
                onNavigate={onNavigate}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
