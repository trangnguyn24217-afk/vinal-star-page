import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Layers,
  Shield,
  ShieldCheck,
  Sparkles,
  Wind,
} from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import { getProductPath } from '../utils/catalogueLogic';
import { getVisibleHotspots } from '../utils/catalogueLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from '../components/Anh';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactBand } from '../components/ContactBand';
import { MaterialEngineeringDiagram } from '../components/MaterialEngineeringDiagram';
import {
  RevealBlock,
  RevealItem,
  RevealStagger,
  SectionHeading,
} from '../components/MotionPrimitives';
import { ProductHotspotExplorer } from '../components/ProductHotspotExplorer';

interface TechnologyPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

const DIAGRAM_ICONS = {
  'graphite-nano': Wind,
  'spring-steel-14mm': Layers,
  'sk5-steel': Layers,
  'f6-composite': Shield,
  'activated-carbon': ShieldCheck,
  'cerium-dioxide': Sparkles,
};

const QUALITY_DISCIPLINES = [
  {
    step: '01',
    title: 'Công bố đúng vật liệu cấu thành',
    body: 'Mọi thông số vật liệu — từ cấp giấy lọc F6, chỉ số Iodine 800 mg/g, thanh thép 14 mm, mác thép SK5 đến hoạt chất Cerium Dioxide — đều được ghi nhận trực tiếp từ hồ sơ sản phẩm chính thức.',
  },
  {
    step: '02',
    title: 'Không bịa đặt chứng nhận hay số chu kỳ',
    body: 'VINALSTAR giữ nguyên tắc trung thực kỹ thuật: chỉ trích dẫn tiêu chuẩn thực tế (như Q/LDKj76-2024 trên VN-TOK) và không tự gắn nhãn kiểm định chưa phát hành.',
  },
  {
    step: '03',
    title: 'Minh bạch giới hạn an toàn vận hành',
    body: 'Mỗi nền tảng vật liệu đều đi kèm danh mục giới hạn bề mặt và hướng dẫn bảo vệ xe (ví dụ VN-TOK chỉ dùng kính ngoài, lọc gió không giặt nước tái sử dụng).',
  },
];

export function TechnologyPage({ breadcrumbs, onNavigate }: TechnologyPageProps) {
  const { technologies, products } = useBrandHub();
  const aeroProduct = products.find((p) => p.slug === 'gat-mua-aeroglide') || products[0];

  return (
    <div className="bg-[var(--trang)]">
      {/* Editorial Dark Technical Hero */}
      <section className="surface-dark bg-[#202124] pb-16 pt-8 text-[#F4F4F2] md:pb-24 md:pt-10">
        <div className="khung">
          <div className="[&_a]:text-[#A8AAAD] [&_a:hover]:text-white [&_span]:text-white">
            <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />
          </div>

          <RevealBlock className="mt-10 max-w-[920px] md:mt-14">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#ef5362]">
              VINALSTAR ENGINEERING & TECHNOLOGY CENTER
            </p>
            <h1 className="mt-3 text-white">
              Sáu nền tảng vật liệu cho tầm nhìn và không khí khoang lái.
            </h1>
            <p className="mt-6 max-w-[66ch] text-[17px] leading-[1.7] text-[#d0d3d6] md:text-[18.5px]">
              Trung tâm Kỹ thuật VINALSTAR hệ thống hóa toàn bộ 6 vật liệu cốt lõi được ứng dụng
              trong hệ sinh thái sản phẩm — bao gồm nguyên lý cơ học/hóa học, sơ đồ cấu trúc, sản
              phẩm áp dụng, cơ sở kiểm chứng minh bạch và giới hạn an toàn khi sử dụng.
            </p>
          </RevealBlock>

          {/* 6-material quick navigation matrix */}
          <RevealStagger className="mt-12 grid grid-cols-2 gap-4 border-t border-white/15 pt-8 md:grid-cols-3 lg:grid-cols-6">
            {technologies.map((tech) => (
              <RevealItem key={tech.id} className="h-full">
                <a
                  href={`#tech-${tech.slug}`}
                  className="group flex h-full flex-col justify-between border border-white/15 bg-white/[0.03] p-4 transition-colors hover:border-[#ef5362] hover:bg-white/[0.07]"
                >
                  <div>
                    <span className="font-mono text-[11px] font-bold text-[#ef5362]">
                      {tech.code}
                    </span>
                    <p className="mt-1.5 text-[15px] font-bold text-white group-hover:text-[#ef5362]">
                      {tech.shortName}
                    </p>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[12px] leading-[1.45] text-[#A8AAAD]">
                    {tech.eyebrow}
                  </p>
                </a>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* 6 Comprehensive Engineering & Material Modules */}
      <section aria-labelledby="nen-tang-vat-lieu" className="nhip">
        <div className="khung">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
            CORE MATERIAL PLATFORMS (01 – 06)
          </p>
          <SectionHeading
            id="nen-tang-vat-lieu"
            title="Hồ sơ kỹ thuật 6 công nghệ vật liệu VINALSTAR"
          />

          <div className="mt-12 space-y-20 md:mt-16 md:space-y-24">
            {technologies.map((tech) => {
              const Icon = DIAGRAM_ICONS[tech.diagramType] || Layers;
              const appliedProducts = tech.appliedProductSlugs
                .map((slug) => products.find((p) => p.slug === slug))
                .filter((p): p is NonNullable<typeof p> => Boolean(p));

              return (
                <article
                  id={`tech-${tech.slug}`}
                  key={tech.id}
                  className="scroll-mt-24 border-t-2 border-[var(--den)] pt-10"
                >
                  {/* Header row */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-[#202124] px-2.5 py-1 font-mono text-[12px] font-bold text-white">
                      {tech.code}
                    </span>
                    <span className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
                      {tech.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-3 flex items-start gap-2.5 text-[24px] leading-[1.3] md:text-[30px]">
                    <Icon className="mt-1 h-6 w-6 shrink-0 text-[var(--do)]" aria-hidden="true" />
                    <span>{tech.name}</span>
                  </h3>

                  {/* Top Grid: Material Explanation + CAD Engineering Diagram */}
                  <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="space-y-5 lg:col-span-6">
                      <div>
                        <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--xam)]">
                          GIẢI THÍCH VẬT LIỆU
                        </p>
                        <p className="mt-2 text-[15.5px] leading-[1.72] text-[var(--den)]">
                          {tech.materialExplanation}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--xam)]">
                          NGUYÊN LÝ HOẠT ĐỘNG KỸ THUẬT
                        </p>
                        <p className="mt-2 text-[15.5px] leading-[1.72] text-[var(--xam-chu)]">
                          {tech.engineeringPrinciple}
                        </p>
                      </div>

                      {/* Key Specs */}
                      <dl className="divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
                        {tech.keySpecs.map((row) => (
                          <div
                            key={row.label}
                            className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4"
                          >
                            <dt className="text-[14px] text-[var(--xam-chu)]">{row.label}</dt>
                            <dd className="text-[14.5px] font-semibold text-[var(--den)]">
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <div className="space-y-5 lg:col-span-6">
                      <MaterialEngineeringDiagram
                        type={tech.diagramType}
                        title={`Minh họa kỹ thuật cấu trúc ${tech.shortName} trong hệ sản phẩm VINALSTAR.`}
                      />

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="overflow-hidden border border-[var(--xam-nhat)] bg-[var(--nen-nga)]">
                          <Anh
                            image={tech.image}
                            sizes="(max-width: 768px) 100vw, 320px"
                            className="aspect-[16/10] w-full object-cover"
                          />
                        </div>

                        {/* Applied products */}
                        <div className="flex flex-col justify-between border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-4">
                          <div>
                            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--xam)]">
                              SẢN PHẨM ỨNG DỤNG
                            </p>
                            <ul className="mt-2.5 space-y-2">
                              {appliedProducts.map((prod) => (
                                <li key={prod.slug}>
                                  <a
                                    href={getProductPath(prod)}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      onNavigate(getProductPath(prod));
                                    }}
                                    className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[var(--den)] hover:text-[var(--do)]"
                                  >
                                    <span>
                                      {prod.ten_nhom} ({prod.ma})
                                    </span>
                                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <a
                            href="/tra-cuu-xe"
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate('/tra-cuu-xe');
                            }}
                            className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--do)] hover:underline"
                          >
                            <span>Kiểm tra tương thích theo xe</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Grid: Testing Evidence, Technical Docs & Safety Limitations */}
                  <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Testing Evidence (Honest Scope) */}
                    <div className="border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-5">
                      <p className="flex items-center gap-2 font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--den)]">
                        <CheckCircle2 className="h-4 w-4 text-[var(--do)]" aria-hidden="true" />
                        <span>CƠ SỞ KIỂM CHỨNG & CÔNG BỐ</span>
                      </p>
                      <ul className="mt-3 space-y-2 text-[14px] leading-[1.6] text-[var(--den)]">
                        {tech.testingEvidence.verifiedStandards.map((std) => (
                          <li key={std} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--den)]" />
                            <span>{std}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 border-t border-[var(--xam-nhat)] pt-3 text-[13.5px] leading-[1.6] text-[var(--xam-chu)]">
                        {tech.testingEvidence.honestyNote}
                      </p>
                    </div>

                    {/* Safety Limitations */}
                    <div className="border border-[var(--xam-nhat)] border-t-2 border-t-[var(--do)] bg-[var(--trang)] p-5">
                      <p className="flex items-center gap-2 font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--do)]">
                        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                        <span>GIỚI HẠN AN TOÀN & LƯU Ý</span>
                      </p>
                      <ul className="mt-3 space-y-2 text-[14px] leading-[1.6] text-[var(--xam-chu)]">
                        {tech.safetyLimitations.map((lim) => (
                          <li key={lim} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--do)]" />
                            <span>{lim}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technical Documents */}
                    <div className="border border-[var(--xam-nhat)] bg-[var(--trang)] p-5">
                      <p className="flex items-center gap-2 font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--den)]">
                        <FileText className="h-4 w-4 text-[var(--do)]" aria-hidden="true" />
                        <span>TÀI LIỆU KỸ THUẬT LIÊN QUAN</span>
                      </p>
                      <ul className="mt-3 space-y-3">
                        {tech.technicalDocuments.map((doc) => (
                          <li key={doc.title} className="border-b border-[var(--xam-nhat)] pb-3 last:border-b-0 last:pb-0">
                            {doc.url && doc.type === 'pdf' ? (
                              <a
                                href={doc.url}
                                download
                                onClick={() =>
                                  trackEvent('download_document', {
                                    tai_lieu: tech.slug,
                                    dinh_dang: 'PDF',
                                  })
                                }
                                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[var(--do)] hover:underline"
                              >
                                <span>{doc.title} (PDF)</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </a>
                            ) : doc.url ? (
                              <a
                                href={doc.url}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate(doc.url!);
                                }}
                                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[var(--den)] hover:text-[var(--do)]"
                              >
                                <span>{doc.title}</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <p className="text-[14.5px] font-semibold text-[var(--den)]">
                                {doc.title}
                              </p>
                            )}
                            <p className="mt-1 text-[13.5px] leading-[1.55] text-[var(--xam-chu)]">
                              {doc.summary}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Anatomy Teardown */}
      {aeroProduct && (
        <ProductHotspotExplorer
          productName="Giải phẫu kỹ thuật Gạt mưa VINALSTAR AeroGlide (VN-GMTM)"
          image={aeroProduct.anh_diem_cham}
          hotspots={getVisibleHotspots(aeroProduct)}
        />
      )}

      {/* Quality Standards & Honest Verification Principles */}
      <section aria-labelledby="tieu-chuan-chat-luong" className="nhip bg-[var(--nen-nga)]">
        <div className="khung">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
            ENGINEERING INTEGRITY
          </p>
          <SectionHeading
            id="tieu-chuan-chat-luong"
            title="Nguyên tắc công bố thông số và an toàn kỹ thuật"
          />

          <RevealStagger className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {QUALITY_DISCIPLINES.map((item) => (
              <RevealItem
                key={item.step}
                className="border border-[var(--xam-nhat)] border-t-2 border-t-[var(--do)] bg-[var(--trang)] p-7 md:p-8"
              >
                <span className="font-mono text-[12px] font-bold text-[var(--do)]">
                  NGUYÊN TẮC {item.step}
                </span>
                <h3 className="mt-3 text-[20px]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[var(--xam-chu)]">{item.body}</p>
              </RevealItem>
            ))}
          </RevealStagger>

          <RevealBlock className="mt-10 flex flex-col items-start justify-between gap-6 border border-[var(--xam-nhat)] bg-[var(--trang)] p-6 md:flex-row md:items-center md:p-8">
            <div className="flex items-start gap-4">
              <FileText className="mt-1 h-6 w-6 shrink-0 text-[var(--do)]" aria-hidden="true" />
              <div>
                <h3 className="text-[19px]">Tài liệu hướng dẫn kỹ thuật chính hãng (PDF)</h3>
                <p className="mt-1 text-[15px] text-[var(--xam-chu)]">
                  Tải tài liệu hướng dẫn quy trình kiểm tra và thay thế lọc gió điều hòa VINALSTAR
                  dành cho chủ xe và kỹ thuật viên.
                </p>
              </div>
            </div>
            <a
              href="/tai-lieu/huong-dan-thay-loc-gio-vinalstar.pdf"
              download
              onClick={() =>
                trackEvent('download_document', {
                  tai_lieu: 'huong-dan-thay-loc-gio-vinalstar',
                  dinh_dang: 'PDF',
                })
              }
              className="btn-outline shrink-0 px-6 text-[15px]"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Tải PDF hướng dẫn lọc gió</span>
            </a>
          </RevealBlock>
        </div>
      </section>

      <ContactBand
        title="Cần tư vấn thông số kỹ thuật theo dòng xe của bạn?"
        description="Bộ phận kỹ thuật VINALSTAR sẵn sàng hướng dẫn chọn đúng kích thước gạt mưa, mã lọc gió điều hòa và quy trình chăm sóc kính an toàn."
        position="trang_cong_nghe"
        onNavigate={onNavigate}
      />
    </div>
  );
}
