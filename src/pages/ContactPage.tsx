import { useState } from 'react';
import { HelpCircle, ShieldCheck, Wrench } from 'lucide-react';
import { config } from '../config';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactDetails } from '../components/ContactDetails';
import { LeadForm } from '../components/LeadForm';
import { RevealBlock, SectionHeading } from '../components/MotionPrimitives';
import { WhereToBuyLinks } from '../components/WhereToBuyLinks';
import { getMapsEmbedUrl } from '../utils/contactLinks';
import { getReadyChannels, type BreadcrumbItem } from '../utils/siteLogic';

interface ContactPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

type InquiryTabKey = 'contact' | 'technical' | 'warranty' | 'dealer';

const INQUIRY_TABS: {
  key: InquiryTabKey;
  label: string;
  subtitle: string;
  submitLabel: string;
  messageLabel: string;
  placeholder: string;
  icon: typeof HelpCircle;
}[] = [
  {
    key: 'contact',
    label: 'Tư vấn chọn sản phẩm',
    subtitle: 'Hỏi thông số sản phẩm, cách chọn đúng kích thước gạt mưa / lọc gió theo đời xe.',
    submitLabel: 'Gửi câu hỏi tư vấn',
    messageLabel: 'Dòng xe, đời xe và nội dung cần tư vấn',
    placeholder: 'Ví dụ: Xe Mazda CX-5 2022 cần dùng cỡ gạt mưa AeroGlide và mã lọc gió nào...',
    icon: HelpCircle,
  },
  {
    key: 'technical',
    label: 'Kỹ thuật & Lắp đặt',
    subtitle: 'Giải đáp thao tác tự tháo lắp lọc gió, gạt mưa hoặc cách sử dụng kem tẩy ố VN-TOK an toàn.',
    submitLabel: 'Gửi câu hỏi kỹ thuật',
    messageLabel: 'Sản phẩm đang quan tâm và câu hỏi thao tác',
    placeholder: 'Ví dụ: Hỏi cách kiểm tra mặt kính trước khi dùng kem tẩy ố VN-TOK...',
    icon: Wrench,
  },
  {
    key: 'warranty',
    label: 'Bảo hành & Đơn hàng',
    subtitle: 'Hỗ trợ kiểm tra sản phẩm đã đặt mua qua các gian hàng trực tuyến chính hãng VINALSTAR.',
    submitLabel: 'Gửi yêu cầu bảo hành',
    messageLabel: 'Mã sản phẩm, kênh đặt mua và nội dung cần hỗ trợ',
    placeholder: 'Ví dụ: Đơn đặt trên Shopee, mã sản phẩm VN-GMTM và mô tả tình trạng...',
    icon: ShieldCheck,
  },
  {
    key: 'dealer',
    label: 'Hợp tác Đại lý (B2B)',
    subtitle: 'Đăng ký làm đại lý, gara đối tác hoặc nhà phân phối khu vực sản phẩm VINALSTAR.',
    submitLabel: 'Gửi đề xuất hợp tác đại lý',
    messageLabel: 'Khu vực phân phối và nhóm hàng quan tâm',
    placeholder: 'Ví dụ: Gara bảo dưỡng tại Hải Phòng, quan tâm nhập gạt mưa và lọc gió VINALSTAR...',
    icon: ShieldCheck,
  },
];

export function ContactPage({ breadcrumbs, onNavigate }: ContactPageProps) {
  const dn = config.DOANH_NGHIEP;
  const mapUrl = getMapsEmbedUrl();
  const hasOnline = getReadyChannels().filter((c) => c.loai === 'online').length > 0;
  const [activeTab, setActiveTab] = useState<InquiryTabKey>('contact');

  const currentTab = INQUIRY_TABS.find((t) => t.key === activeTab) || INQUIRY_TABS[0];

  return (
    <div className="bg-[var(--trang)]">
      <section className="pb-[clamp(44px,5vw,76px)] pt-6 md:pt-8">
        <div className="khung">
          <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />

          <div className="mt-8 grid grid-cols-1 gap-12 md:mt-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-5">
              <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--do)]">
                CUSTOMER & PARTNER CARE
              </p>
              <h1 className="mt-2">Liên hệ & Hỗ trợ</h1>
              <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.7] text-[var(--xam-chu)]">
                Chọn đúng nhóm yêu cầu bên cạnh để hệ thống VINAL AUTO phân tuyến xử lý nhanh, hoặc
                gọi trực tiếp Hotline kỹ thuật của {dn.ten_cong_ty} ({dn.ten_thuong_mai}).
              </p>
              <div className="mt-9">
                <ContactDetails position="trang_lien_he" />
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-7">
              <div
                role="tablist"
                aria-label="Chọn loại yêu cầu liên hệ"
                className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
              >
                {INQUIRY_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const selected = tab.key === activeTab;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.key)}
                      className={`flex items-start gap-2 border p-3.5 text-left transition-colors duration-[180ms] ${
                        selected
                          ? 'border-[var(--do)] bg-[#202124] text-white'
                          : 'border-[var(--xam-nhat)] bg-[var(--nen-nga)] text-[var(--den)] hover:border-[var(--den)]'
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          selected ? 'text-[#ef5362]' : 'text-[var(--do)]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="block text-[13.5px] font-bold leading-[1.35]">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-6 sm:p-9">
                <h2 className="text-[24px] md:text-[28px]">{currentTab.label}</h2>
                <p className="mt-1.5 text-[15px] text-[var(--xam-chu)]">{currentTab.subtitle}</p>
                <p className="mt-2 text-[13.5px] text-[var(--xam-chu)]">
                  Mục có dấu <span className="text-[var(--do)]">*</span> là bắt buộc.
                </p>

                <div className="mt-7" key={currentTab.key}>
                  <LeadForm
                    formType={currentTab.key}
                    submitLabel={currentTab.submitLabel}
                    messageLabel={currentTab.messageLabel}
                    messagePlaceholder={currentTab.placeholder}
                    onNavigate={onNavigate}
                  />
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {mapUrl && (
        <section aria-label="Bản đồ trụ sở VINAL AUTO" className="nhip bg-[var(--nen-nga)]">
          <div className="khung">
            <SectionHeading id="ban-do-tru-so" title="Vị trí trụ sở tại Hà Nội" />
            <iframe
              src={mapUrl}
              title={`Bản đồ tới ${dn.ten_cong_ty}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="mt-6 h-[380px] w-full border border-[var(--xam-nhat)] bg-[var(--anh-nen)] md:h-[460px]"
            />
          </div>
        </section>
      )}

      {hasOnline && (
        <section aria-labelledby="kenh" className="nhip">
          <div className="khung">
            <SectionHeading id="kenh" title="Kênh mua sắm & thông tin chính hãng" />
            <div className="mt-8">
              <WhereToBuyLinks pageCampaign="trang_lien_he" onNavigate={onNavigate} />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
