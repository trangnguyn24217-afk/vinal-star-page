import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Car,
  CheckCircle2,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Wind,
} from 'lucide-react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import type { VehicleFitmentRecord } from '../data/platformData';
import {
  findVehicleCompatibility,
  getModelsByMake,
  getUniqueMakes,
  getVersionsByYear,
  getYearsByModel,
  searchVehiclesByKeyword,
} from '../utils/compatibilityLogic';
import { getProductPath } from '../utils/catalogueLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from '../components/Anh';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactBand } from '../components/ContactBand';
import { RevealBlock, SectionHeading } from '../components/MotionPrimitives';
import { AddToCartShopeeButton } from '../components/ShopeeCartModal';

interface VehicleCompatibilityPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export function VehicleCompatibilityPage({
  breadcrumbs,
  onNavigate,
}: VehicleCompatibilityPageProps) {
  const { vehicleFitments, products } = useBrandHub();
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [yearRange, setYearRange] = useState('');
  const [version, setVersion] = useState('');
  const [keyword, setKeyword] = useState('');
  const [selectedId, setSelectedId] = useState<string>('');

  const makes = useMemo(() => getUniqueMakes(vehicleFitments), [vehicleFitments]);
  const models = useMemo(() => getModelsByMake(vehicleFitments, make), [vehicleFitments, make]);
  const years = useMemo(
    () => getYearsByModel(vehicleFitments, make, model),
    [vehicleFitments, make, model]
  );
  const versions = useMemo(
    () => getVersionsByYear(vehicleFitments, make, model, yearRange),
    [vehicleFitments, make, model, yearRange]
  );

  const matchedRecords = useMemo(() => {
    const byCascade = findVehicleCompatibility(vehicleFitments, {
      make: make || undefined,
      model: model || undefined,
      yearRange: yearRange || undefined,
      version: version || undefined,
    });
    return keyword.trim() ? searchVehiclesByKeyword(byCascade, keyword) : byCascade;
  }, [vehicleFitments, make, model, yearRange, version, keyword]);

  const activeRecord: VehicleFitmentRecord | null = useMemo(() => {
    if (selectedId) {
      const found = matchedRecords.find((r) => r.id === selectedId);
      if (found) return found;
    }
    if (matchedRecords.length === 1) return matchedRecords[0];
    return null;
  }, [matchedRecords, selectedId]);

  const handleSelectQuickVehicle = (rec: VehicleFitmentRecord) => {
    setMake(rec.make);
    setModel(rec.model);
    setYearRange(rec.yearRange);
    setVersion(rec.version);
    setKeyword('');
    setSelectedId(rec.id);
    trackEvent('vehicle_lookup', {
      hang_xe: rec.make,
      dong_xe: rec.model,
      doi_xe: rec.yearRange,
    });
  };

  const handleMakeChange = (val: string) => {
    setMake(val);
    setModel('');
    setYearRange('');
    setVersion('');
    setSelectedId('');
  };

  const handleModelChange = (val: string) => {
    setModel(val);
    setYearRange('');
    setVersion('');
    setSelectedId('');
    if (val) {
      const nextYears = getYearsByModel(vehicleFitments, make, val);
      if (nextYears.length === 1) {
        setYearRange(nextYears[0]);
        const nextVersions = getVersionsByYear(vehicleFitments, make, val, nextYears[0]);
        if (nextVersions.length === 1) {
          setVersion(nextVersions[0]);
        }
      }
      trackEvent('vehicle_lookup', { hang_xe: make, dong_xe: val });
    }
  };

  const handleYearChange = (val: string) => {
    setYearRange(val);
    setVersion('');
    setSelectedId('');
    if (val) {
      const nextVersions = getVersionsByYear(vehicleFitments, make, model, val);
      if (nextVersions.length === 1) {
        setVersion(nextVersions[0]);
      }
    }
  };

  const handleReset = () => {
    setMake('');
    setModel('');
    setYearRange('');
    setVersion('');
    setKeyword('');
    setSelectedId('');
  };

  const universalGlassProducts = useMemo(
    () =>
      products.filter(
        (p) => p.slug === 'tay-o-kinh' || p.slug === 'vien-sui-rua-kinh'
      ),
    [products]
  );

  return (
    <div className="bg-[var(--trang)]">
      {/* Dark Automotive Finder Hero */}
      <section className="surface-dark bg-[#202124] pb-14 pt-8 text-[#F4F4F2] md:pb-20 md:pt-10">
        <div className="khung">
          <div className="[&_a]:text-[#A8AAAD] [&_a:hover]:text-white [&_span]:text-white">
            <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />
          </div>

          <RevealBlock className="mt-8 max-w-[880px] md:mt-12">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#ef5362]">
              VINALSTAR VEHICLE COMPATIBILITY FINDER
            </p>
            <h1 className="mt-3 text-white">
              Tra cứu quy cách gạt mưa & lọc gió tương thích theo xe.
            </h1>
            <p className="mt-4 max-w-[66ch] text-[16.5px] leading-[1.7] text-[#D0D3D6]">
              Chọn đúng Hãng xe, Dòng xe, Đời xe và Phiên bản để xem kích thước gạt mưa (14"–26"),
              chuẩn móc nối và quy cách lọc gió điều hòa VINALSTAR đã được xác minh.
            </p>
          </RevealBlock>

          {/* Cascading Filter Console */}
          <div className="mt-8 border border-white/15 bg-[#282A2F] p-5 md:p-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label
                  htmlFor="vcf-make"
                  className="block font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#A8AAAD]"
                >
                  1. Hãng xe (Make)
                </label>
                <select
                  id="vcf-make"
                  value={make}
                  onChange={(e) => handleMakeChange(e.target.value)}
                  className="mt-2 min-h-[46px] w-full border border-white/20 bg-[#1C1E22] px-3.5 text-[15px] text-white outline-none focus:border-[#ef5362]"
                >
                  <option value="">Tất cả hãng xe ({makes.length})</option>
                  {makes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="vcf-model"
                  className="block font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#A8AAAD]"
                >
                  2. Dòng xe (Model)
                </label>
                <select
                  id="vcf-model"
                  value={model}
                  disabled={!make}
                  onChange={(e) => handleModelChange(e.target.value)}
                  className="mt-2 min-h-[46px] w-full border border-white/20 bg-[#1C1E22] px-3.5 text-[15px] text-white outline-none focus:border-[#ef5362] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">{make ? 'Chọn dòng xe' : 'Chọn hãng xe trước'}</option>
                  {models.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="vcf-year"
                  className="block font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#A8AAAD]"
                >
                  3. Đời xe (Year)
                </label>
                <select
                  id="vcf-year"
                  value={yearRange}
                  disabled={!model}
                  onChange={(e) => handleYearChange(e.target.value)}
                  className="mt-2 min-h-[46px] w-full border border-white/20 bg-[#1C1E22] px-3.5 text-[15px] text-white outline-none focus:border-[#ef5362] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">{model ? 'Chọn đời xe' : 'Chọn dòng xe trước'}</option>
                  {years.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="vcf-version"
                  className="block font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#A8AAAD]"
                >
                  4. Phiên bản (Version)
                </label>
                <select
                  id="vcf-version"
                  value={version}
                  disabled={!yearRange}
                  onChange={(e) => {
                    setVersion(e.target.value);
                    setSelectedId('');
                  }}
                  className="mt-2 min-h-[46px] w-full border border-white/20 bg-[#1C1E22] px-3.5 text-[15px] text-white outline-none focus:border-[#ef5362] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">{yearRange ? 'Chọn phiên bản' : 'Chọn đời xe trước'}</option>
                  {versions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Keyword search + reset */}
            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-[440px]">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8AAAD]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={keyword}
                  onChange={(e) => {
                    setKeyword(e.target.value);
                    setSelectedId('');
                  }}
                  placeholder="Hoặc gõ nhanh tên xe / cỡ lọc (Vios, CX-5, Xpander, 215×190...)"
                  aria-label="Tìm nhanh dòng xe"
                  className="min-h-[42px] w-full border border-white/20 bg-[#1C1E22] pl-10 pr-4 text-[14.5px] text-white placeholder:text-[#8E9298] outline-none focus:border-[#ef5362]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[12.5px] text-[#A8AAAD]">
                  Khớp <strong className="text-white">{matchedRecords.length}</strong> cấu hình xe đã xác minh
                </span>
                {(make || keyword) && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/25 px-3.5 text-[13.5px] font-medium text-white transition-colors hover:border-[#ef5362] hover:text-[#ef5362]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Đặt lại</span>
                  </button>
                )}
              </div>
            </div>

            {/* Popular vehicle quick picks */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A8AAAD]">
                TRA NHANH XE PHỔ BIẾN:
              </span>
              {vehicleFitments.slice(0, 6).map((rec) => {
                const isSelected = activeRecord?.id === rec.id;
                return (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => handleSelectQuickVehicle(rec)}
                    className={`min-h-[32px] border px-3 text-[13px] font-medium transition-colors ${
                      isSelected
                        ? 'border-[#C8202F] bg-[#C8202F] text-white'
                        : 'border-white/20 bg-white/[0.04] text-[#E4E6E8] hover:border-white/50'
                    }`}
                  >
                    {rec.model.toLowerCase().startsWith(rec.make.toLowerCase())
                      ? rec.model
                      : `${rec.make} ${rec.model}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Fitment Results Section */}
      <section aria-labelledby="ket-qua-tuong-thich" className="nhip">
        <div className="khung">
          {activeRecord ? (
            <FitmentDetailView
              record={activeRecord}
              products={products}
              universalGlassProducts={universalGlassProducts}
              onNavigate={onNavigate}
              onClearSelection={() => setSelectedId('')}
              showBackToList={matchedRecords.length > 1}
            />
          ) : (
            <div>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
                    VERIFIED VEHICLE CATALOG
                  </p>
                  <SectionHeading
                    id="ket-qua-tuong-thich"
                    title={
                      make
                        ? `Các cấu hình ${make} đã xác minh quy cách`
                        : 'Danh mục dòng xe đã xác minh tương thích VINALSTAR'
                    }
                  />
                </div>
                <p className="text-[14.5px] text-[var(--xam-chu)]">
                  Chọn một dòng xe bên dưới để xem chi tiết mã gạt mưa & lọc gió tương thích.
                </p>
              </div>

              {matchedRecords.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {matchedRecords.map((rec) => (
                    <article
                      key={rec.id}
                      className="flex flex-col justify-between border border-[var(--xam-nhat)] bg-[var(--trang)] p-6 transition-colors hover:border-[var(--den)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--do)]">
                            {rec.make}
                          </span>
                          <span className="font-mono text-[11.5px] font-semibold text-[var(--xam-chu)]">
                            {rec.yearRange}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-[21px] font-bold">
                          {rec.make} {rec.model}
                        </h3>
                        <p className="mt-1 text-[14px] text-[var(--xam-chu)]">{rec.version}</p>

                        <dl className="mt-4 divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)] text-[14px]">
                          <div className="flex justify-between gap-2 py-2.5">
                            <dt className="text-[var(--xam-chu)]">Gạt mưa (Lái / Phụ)</dt>
                            <dd className="font-mono font-bold text-[var(--den)]">
                              {rec.wiperDriverInch}" / {rec.wiperPassengerInch}"
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2 py-2.5">
                            <dt className="text-[var(--xam-chu)]">Lọc gió điều hòa</dt>
                            <dd className="font-mono font-semibold text-[var(--den)]">
                              {rec.cabinFilterCode}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="mt-5">
                        <button
                          type="button"
                          onClick={() => handleSelectQuickVehicle(rec)}
                          className="btn-outline w-full justify-between px-4 text-[14px]"
                        >
                          <span>Xem chi tiết sản phẩm tương thích</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-8 border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-8">
                  <h3 className="text-[21px]">Chưa tìm thấy cấu hình khớp bộ lọc</h3>
                  <p className="mt-2 max-w-[64ch] text-[15.5px] leading-[1.68] text-[var(--xam-chu)]">
                    VINALSTAR chỉ hiển thị những cấu hình xe đã được đối chiếu đúng dải cỡ 14"–26"
                    và quy cách hộc lọc. Với dòng xe chưa có trong bảng trực tuyến, kỹ thuật viên
                    VINAL AUTO sẽ kiểm tra chính xác miễn phí qua Hotline.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={`tel:${config.HOTLINE_RAW}`}
                      onClick={() => trackEvent('click_goi', { vi_tri: 'vcf_empty' })}
                      className="btn-primary px-6 text-[14.5px]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span className="tabular-nums">Gọi kỹ thuật {config.HOTLINE_DISPLAY}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-outline px-5 text-[14.5px]"
                    >
                      Xem lại danh mục xe
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Unlisted vehicle support band */}
          <div className="mt-14 border border-[var(--xam-nhat)] border-t-2 border-t-[var(--den)] bg-[var(--nen-nga)] p-6 md:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-[700px]">
                <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
                  XÁC MINH DÒNG XE CHƯA CÓ TRONG DANH SÁCH
                </p>
                <h3 className="mt-1.5 text-[21px]">
                  Xe của bạn có phiên bản nhập khẩu hoặc ngàm gạt đặc biệt?
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[var(--xam-chu)]">
                  Nhằm đảm bảo không giao sai kích thước, hãy gửi tên xe, năm sản xuất hoặc ảnh đầu
                  ngàm cần gạt cho bộ phận kỹ thuật VINAL AUTO để đối chiếu chính xác trước khi đặt
                  hàng.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${config.HOTLINE_RAW}`}
                  onClick={() => trackEvent('click_goi', { vi_tri: 'vcf_unlisted' })}
                  className="btn-primary px-5 text-[14.5px]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">{config.HOTLINE_DISPLAY}</span>
                </a>
                <a
                  href="/lien-he"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/lien-he');
                  }}
                  className="btn-outline px-5 text-[14.5px]"
                >
                  <span>Gửi yêu cầu tra cỡ</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactBand
        title="Cần xác nhận kích thước cho đội xe hoặc xưởng dịch vụ?"
        description="VINAL AUTO hỗ trợ bảng tra quy cách gạt mưa và lọc gió điều hòa cho gara, đại lý và khách hàng cá nhân trên toàn quốc."
        position="trang_tra_cuu_xe"
        onNavigate={onNavigate}
      />
    </div>
  );
}

function FitmentDetailView({
  record,
  products,
  universalGlassProducts,
  onNavigate,
  onClearSelection,
  showBackToList,
}: {
  record: VehicleFitmentRecord;
  products: ReturnType<typeof useBrandHub>['products'];
  universalGlassProducts: ReturnType<typeof useBrandHub>['products'];
  onNavigate: (path: string) => void;
  onClearSelection: () => void;
  showBackToList: boolean;
}) {
  const recommendedWipers = record.recommendedWiperSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const recommendedFilter =
    products.find((p) => p.slug === record.recommendedFilterSlug) ||
    products.find((p) => p.slug === 'loc-gio-dieu-hoa');

  return (
    <div className="space-y-10">
      {/* Selected Vehicle Summary Header */}
      <div className="border-2 border-[var(--den)] bg-[var(--trang)] p-6 md:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--xam-nhat)] pb-6 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 bg-[#202124] px-2.5 py-1 font-mono text-[11.5px] font-bold uppercase text-white">
                <Car className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{record.make}</span>
              </span>
              {record.verificationStatus === 'verified' ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-bold text-[#146c43]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>ĐÃ XÁC MINH QUY CÁCH</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-bold text-[var(--do)]">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  <span>CẦN XÁC NHẬN NGÀM / KÍCH THƯỚC</span>
                </span>
              )}
            </div>
            <h2 id="ket-qua-tuong-thich" className="mt-3 text-[26px] md:text-[32px]">
              {record.make} {record.model} ({record.yearRange})
            </h2>
            <p className="mt-1 text-[15.5px] text-[var(--xam-chu)]">Phiên bản: {record.version}</p>
          </div>

          {showBackToList && (
            <button
              type="button"
              onClick={onClearSelection}
              className="btn-outline shrink-0 px-4 text-[14px]"
            >
              Xem danh sách xe khác
            </button>
          )}
        </div>

        {/* 3 Core Fitment Parameters */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--xam)]">
              GẠT MƯA BÊN LÁI / BÊN PHỤ
            </p>
            <p className="mt-2 font-mono text-[22px] font-bold text-[var(--den)]">
              {record.wiperDriverInch}" ({record.wiperDriverMm} mm) & {record.wiperPassengerInch}" ({record.wiperPassengerMm} mm)
            </p>
            <p className="mt-1.5 text-[13.5px] text-[var(--xam-chu)]">
              Kiểu ngàm: <strong className="text-[var(--den)]">{record.wiperConnector}</strong>
            </p>
          </div>

          <div className="border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--xam)]">
              LỌC GIÓ ĐIỀU HÒA CABIN
            </p>
            <p className="mt-2 font-mono text-[22px] font-bold text-[var(--den)]">
              {record.cabinFilterCode}
            </p>
            <p className="mt-1.5 text-[13.5px] text-[var(--xam-chu)]">
              Quy cách hộc lọc:{' '}
              <strong className="text-[var(--den)]">{record.cabinFilterDimensionMm}</strong>
            </p>
          </div>

          <div className="border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--xam)]">
              GHI CHÚ XÁC MINH KỸ THUẬT
            </p>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--den)]">
              {record.verificationNote}
            </p>
          </div>
        </div>
      </div>

      {/* 1. Compatible Wipers */}
      <div>
        <div className="flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
          <Wind className="h-4 w-4" aria-hidden="true" />
          <span>1. HỆ THỐNG GẠT MƯA TƯƠNG THÍCH ({record.wiperDriverInch}" & {record.wiperPassengerInch}")</span>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
          {recommendedWipers.map((prod) => (
            <FitmentProductRow
              key={prod.slug}
              product={prod}
              fitmentTag={`Cỡ khuyến nghị: ${record.wiperDriverInch}" (${record.wiperDriverMm} mm) + ${record.wiperPassengerInch}" (${record.wiperPassengerMm} mm)`}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>

      {/* 2. Compatible Cabin Filter */}
      {recommendedFilter && (
        <div>
          <div className="flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>2. LỌC GIÓ ĐIỀU HÒA TƯƠNG THÍCH ({record.cabinFilterCode})</span>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            <FitmentProductRow
              product={recommendedFilter}
              fitmentTag={`Quy cách: ${record.cabinFilterDimensionMm}`}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      )}

      {/* 3. Universal Glass Care */}
      {universalGlassProducts.length > 0 && (
        <div>
          <div className="flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>3. CHĂM SÓC & PHỤC HỒI KÍNH LÁI ĐỒNG BỘ (PHÙ HỢP MỌI XE Ô TÔ)</span>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            {universalGlassProducts.map((prod) => (
              <FitmentProductRow
                key={prod.slug}
                product={prod}
                fitmentTag="Phù hợp mọi xe ô tô — xem lưu ý bề mặt kính trên trang chi tiết"
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FitmentProductRow({
  product,
  fitmentTag,
  onNavigate,
}: {
  product: ReturnType<typeof useBrandHub>['products'][number];
  fitmentTag: string;
  onNavigate: (path: string) => void;
}) {
  const path = getProductPath(product);
  return (
    <article className="flex flex-col gap-5 border border-[var(--xam-nhat)] bg-[var(--trang)] p-5 sm:flex-row">
      <a
        href={path}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(path);
        }}
        className="nen-studio flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden p-4 sm:w-[180px]"
      >
        <Anh image={product.anh_tach_nen} sizes="180px" className="h-full w-auto object-contain" />
      </a>
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <span className="font-mono text-[11.5px] font-bold uppercase text-[var(--do)]">
            SKU: {product.ma}
          </span>
          <h3 className="mt-1 text-[18px] font-bold">
            <a
              href={path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(path);
              }}
              className="hover:text-[var(--do)]"
            >
              {product.ten_dong}
            </a>
          </h3>
          <p className="mt-2 border-l-2 border-[var(--den)] pl-3 text-[13.5px] font-medium text-[var(--den)]">
            {fitmentTag}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <AddToCartShopeeButton
            item={{
              slug: product.slug,
              name: product.ten_dong,
              subtitle: product.cau_ngan,
              sku: product.ma,
              image: product.anh_tach_nen,
              position: `vcf_${product.slug}`,
            }}
            className="text-[13.5px]"
          />
          <a
            href={path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(path);
            }}
            className="inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--den)] underline underline-offset-4 hover:text-[var(--do)]"
          >
            <span>Xem thông số</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
