import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileText,
  HelpCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { config } from '../config';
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

interface SupportWarrantyPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

const TROUBLESHOOTING_MATRIX = [
  {
    id: 'wiper-chatter',
    category: 'GẠT MƯA',
    symptom: 'Gạt mưa mới thay vẫn kêu rít hoặc giật cục trên kính',
    causes: [
      'Bề mặt kính lái đang bám màng dầu giao thông hoặc cặn canxi lâu ngày.',
      'Chưa tháo thanh bảo vệ mép lưỡi cao su hoặc lắp ngược chiều cánh gió.',
      'Cần gạt kim loại nguyên bản của xe bị vặn xoắn góc ép (góc nghiêng lưỡi không vuông kính).',
    ],
    action:
      'Làm sạch kính ngoài bằng kem tẩy ố VN-TOK, vệ sinh mép lưỡi bằng khăn ẩm sạch (không dùng xăng/cồn), kiểm tra lại khớp khóa cần gạt.',
    linkHref: '/kien-thuc/gat-mua-keu-rit-de-lai-vet',
    linkLabel: 'Đọc hướng dẫn xử lý gạt mưa kêu rít',
  },
  {
    id: 'filter-airflow',
    category: 'LỌC GIÓ ĐIỀU HÒA',
    symptom: 'Bật quạt gió mức cao nhưng gió ra yếu hoặc có mùi ẩm mốc',
    causes: [
      'Tấm lọc đã sử dụng quá 8.000 – 10.000 km hoặc 6 tháng, bụi mịn và lá khô bít kín nếp gấp.',
      'Lắp tấm lọc ngược chiều mũi tên lưu lượng gió (AIR FLOW).',
      'Từng giặt nước hoặc xịt khí nén áp suất cao làm hỏng lớp giấy F6 và than hoạt tính.',
    ],
    action:
      'Thay tấm lọc gió mới đúng kích thước D×R×C của xe. Nếu thay lọc mới vẫn còn mùi nặng, kiểm tra vệ sinh dàn lạnh điều hòa tại gara.',
    linkHref: '/kien-thuc/cach-thay-loc-gio-dieu-hoa-tai-nha',
    linkLabel: 'Xem quy trình 4 bước thay lọc gió',
  },
  {
    id: 'glass-haze',
    category: 'CHĂM SÓC KÍNH',
    symptom: 'Kính lái vẫn lóa đèn xe ngược chiều khi đi mưa đêm',
    causes: [
      'Màng dầu từ khí thải, nhựa đường và sáp rửa xe bám chặt trên mặt kính ngoài.',
      'Vết cặn canxi nước mưa đọng khô lâu ngày mà nước rửa kính thông thường không hòa tan hết.',
    ],
    action:
      'Dùng kem tẩy ố kính VN-TOK (Cerium Dioxide) trên mặt kính ngoài theo quy trình 4 bước, đeo găng tay bảo hộ. Không áp dụng trên kính có phim cách nhiệt mặt trong hoặc kính phủ gương.',
    linkHref: '/kien-thuc/mang-dau-va-can-canxi-tren-kinh-o-to',
    linkLabel: 'Phân biệt màng dầu & cặn canxi',
  },
];

const WARRANTY_GUIDANCE: Record<
  string,
  { title: string; steps: string[]; note: string }
> = {
  'loi-nha-san-xuat': {
    title: 'Trường hợp sản phẩm có lỗi kỹ thuật từ nhà sản xuất / hư hại khi vận chuyển',
    steps: [
      'Giữ nguyên vỏ hộp, tem mã sản phẩm và chụp ảnh/quay video ngắn phần lỗi ngay khi mở kiện.',
      'Liên hệ Hotline 0964 277 628 hoặc gửi mục Hỗ trợ Bảo hành bên dưới kèm mã đơn hàng.',
      'Với đơn hàng đặt trên Shopee chính hãng, bạn có thể nhấn yêu cầu Trả hàng/Hoàn tiền trực tiếp theo thời hạn của sàn hoặc liên hệ VINAL AUTO hỗ trợ xử lý nhanh.',
    ],
    note: 'Công ty TNHH VINAL tiếp nhận đối chiếu trực tiếp và đổi mới đúng quy cách khi xác nhận lỗi kỹ thuật.',
  },
  'nham-kich-thuoc': {
    title: 'Trường hợp đặt nhầm cỡ gạt mưa hoặc nhầm quy cách lọc gió',
    steps: [
      'Giữ sản phẩm chưa qua sử dụng, còn nguyên bao bì và thanh bảo vệ lưỡi/seal niêm phong.',
      'Tra cứu lại cỡ chuẩn tại công cụ Tra cứu xe (/tra-cuu-xe) hoặc gọi Hotline đọc tên xe & đời xe.',
      'Liên hệ bộ phận hỗ trợ VINAL AUTO trong thời hạn chính sách đổi trả để được hướng dẫn đổi sang đúng quy cách.',
    ],
    note: 'Khuyến nghị kiểm tra kích thước bằng thước dây hoặc tra cứu trên /tra-cuu-xe trước khi mở seal lắp lên xe.',
  },
  'huong-dan-lap-dat': {
    title: 'Cần hỗ trợ thao tác tháo lắp hoặc sử dụng sản phẩm an toàn',
    steps: [
      'Kiểm tra mục Hướng dẫn sử dụng từng bước trên trang chi tiết sản phẩm hoặc Trung tâm Kiến thức.',
      'Với gạt mưa: luôn lót khăn dày lên kính chắn gió trước khi tháo thanh cũ để tránh cần gạt bật vào kính.',
      'Gọi trực tiếp Hotline kỹ thuật 0964 277 628 nếu cần hướng dẫn trực tiếp theo loại ngàm cần gạt của xe.',
    ],
    note: 'Hỗ trợ kỹ thuật miễn phí cho tất cả khách hàng sử dụng sản phẩm VINALSTAR.',
  },
};

export function SupportWarrantyPage({ breadcrumbs, onNavigate }: SupportWarrantyPageProps) {
  const [selectedCase, setSelectedCase] = useState<string>('loi-nha-san-xuat');
  const activeGuidance = WARRANTY_GUIDANCE[selectedCase] || WARRANTY_GUIDANCE['loi-nha-san-xuat'];

  return (
    <div className="bg-[var(--trang)]">
      {/* Hero */}
      <section className="surface-dark bg-[#202124] pb-14 pt-8 text-[#F4F4F2] md:pb-20 md:pt-10">
        <div className="khung">
          <div className="[&_a]:text-[#A8AAAD] [&_a:hover]:text-white [&_span]:text-white">
            <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />
          </div>

          <RevealBlock className="mt-8 max-w-[860px] md:mt-12">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#ef5362]">
              PRODUCT SUPPORT & WARRANTY HUB
            </p>
            <h1 className="mt-3 text-white">Trung tâm Hỗ trợ Sản phẩm & Thông tin Bảo hành</h1>
            <p className="mt-4 max-w-[66ch] text-[16.5px] leading-[1.7] text-[#D0D3D6]">
              Chẩn đoán nhanh sự cố tầm nhìn và điều hòa cabin, hướng dẫn bảo hành – đổi trả minh
              bạch và kết nối trực tiếp bộ phận kỹ thuật Công ty TNHH VINAL.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`tel:${config.HOTLINE_RAW}`}
                onClick={() => trackEvent('click_goi', { vi_tri: 'support_hero' })}
                className="btn-primary px-6 text-[15px]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">Hotline kỹ thuật {config.HOTLINE_DISPLAY}</span>
              </a>
              <a
                href="/tra-cuu-xe"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/tra-cuu-xe');
                }}
                className="inline-flex min-h-[46px] items-center gap-2 border border-white/30 px-5 text-[14.5px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <span>Tra cứu tương thích xe</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Interactive Warranty & Return Assistant */}
      <section aria-labelledby="tro-ly-bao-hanh" className="nhip">
        <div className="khung">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
            WARRANTY & RETURN ASSISTANT
          </p>
          <SectionHeading
            id="tro-ly-bao-hanh"
            title="Tra cứu nhanh quy trình hỗ trợ & bảo hành"
          />

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-4" role="tablist" aria-label="Chọn tình huống cần hỗ trợ">
              {[
                { key: 'loi-nha-san-xuat', label: 'Sản phẩm lỗi kỹ thuật / Hư hại vận chuyển', icon: ShieldCheck },
                { key: 'nham-kich-thuoc', label: 'Cần đổi sang đúng cỡ gạt mưa / lọc gió', icon: Wrench },
                { key: 'huong-dan-lap-dat', label: 'Hỗ trợ thao tác lắp đặt & an toàn', icon: HelpCircle },
              ].map((item) => {
                const Icon = item.icon;
                const active = selectedCase === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCase(item.key)}
                    className={`flex w-full items-start gap-3 border p-4 text-left transition-colors ${
                      active
                        ? 'border-[var(--do)] bg-[#202124] text-white'
                        : 'border-[var(--xam-nhat)] bg-[var(--nen-nga)] text-[var(--den)] hover:border-[var(--den)]'
                    }`}
                  >
                    <Icon
                      className={`mt-0.5 h-5 w-5 shrink-0 ${active ? 'text-[#ef5362]' : 'text-[var(--do)]'}`}
                      aria-hidden="true"
                    />
                    <span className="text-[15px] font-semibold leading-[1.4]">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="border border-[var(--xam-nhat)] border-t-2 border-t-[var(--do)] bg-[var(--nen-nga)] p-6 md:p-8 lg:col-span-8">
              <h3 className="text-[21px] font-bold">{activeGuidance.title}</h3>
              <ol className="mt-5 space-y-3.5">
                {activeGuidance.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-[15.5px] leading-[1.65] text-[var(--den)]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#202124] font-mono text-[12px] font-bold text-white">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 flex items-start gap-2.5 border-t border-[var(--xam-nhat)] pt-4 text-[14.5px] leading-[1.6] text-[var(--xam-chu)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--do)]" aria-hidden="true" />
                <span>{activeGuidance.note}</span>
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  { label: 'Chính sách bảo hành', href: '/chinh-sach/bao-hanh' },
                  { label: 'Chính sách đổi trả', href: '/chinh-sach/doi-tra' },
                  { label: 'Vận chuyển & Giao nhận', href: '/chinh-sach/van-chuyen' },
                  { label: 'Tiếp nhận khiếu nại', href: '/chinh-sach/khieu-nai' },
                ].map((pol) => (
                  <a
                    key={pol.href}
                    href={pol.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(pol.href);
                    }}
                    className="inline-flex items-center gap-1 border border-[var(--xam-nhat)] bg-[var(--trang)] px-3.5 py-2 text-[13.5px] font-semibold text-[var(--den)] hover:border-[var(--do)] hover:text-[var(--do)]"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{pol.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Troubleshooting Matrix */}
      <section aria-labelledby="chan-doan-su-co" className="nhip bg-[var(--nen-nga)]">
        <div className="khung">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
            TECHNICAL TROUBLESHOOTING MATRIX
          </p>
          <SectionHeading
            id="chan-doan-su-co"
            title="Bảng chẩn đoán nhanh các tình huống thường gặp"
          />

          <RevealStagger className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TROUBLESHOOTING_MATRIX.map((item) => (
              <RevealItem
                key={item.id}
                className="flex flex-col justify-between border border-[var(--xam-nhat)] bg-[var(--trang)] p-6 md:p-7"
              >
                <div>
                  <span className="font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--do)]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 text-[19px] leading-[1.35]">{item.symptom}</h3>

                  <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--xam)]">
                    NGUYÊN NHÂN PHỔ BIẾN
                  </p>
                  <ul className="mt-2 space-y-1.5 text-[14px] leading-[1.6] text-[var(--xam-chu)]">
                    {item.causes.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <AlertTriangle className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--do)]" aria-hidden="true" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 border-t border-[var(--xam-nhat)] pt-4 text-[14.5px] leading-[1.6] text-[var(--den)]">
                    <strong>Khuyến nghị xử lý:</strong> {item.action}
                  </p>
                </div>

                <a
                  href={item.linkHref}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.linkHref);
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--do)] hover:underline"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Embedded Warranty & Technical Support Ticket Form */}
      <section aria-labelledby="gui-yeu-cau-ho-tro" className="nhip">
        <div className="khung grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
              SUBMIT SUPPORT TICKET
            </p>
            <SectionHeading
              id="gui-yeu-cau-ho-tro"
              title="Gửi yêu cầu bảo hành hoặc hỗ trợ kỹ thuật"
            />
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[var(--xam-chu)]">
              Ghi rõ mã sản phẩm (VN-GMTM, VN-GM, VN-LGDH, VN-TOK...), dòng xe – đời xe và kênh đặt
              mua để đội ngũ kỹ thuật VINAL AUTO phản hồi nhanh nhất.
            </p>
          </div>
          <div className="border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-6 md:p-9 lg:col-span-8">
            <LeadForm
              formType="warranty"
              submitLabel="Gửi yêu cầu hỗ trợ bảo hành"
              messageLabel="Mã sản phẩm, kênh đặt mua & mô tả tình trạng"
              messagePlaceholder="Ví dụ: Mua gạt mưa AeroGlide cỡ 24 và 16 trên Shopee cho xe Mazda CX-5 2022, cần hướng dẫn tháo chốt nút bấm..."
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
