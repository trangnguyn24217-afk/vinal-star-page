import { useState } from 'react';
import { config } from '../config';
import { ContactDetails } from '../components/ContactDetails';
import { LeadForm } from '../components/LeadForm';
import { PageIntro, TextTabs } from '../components/ToiGian';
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
}[] = [
  {
    key: 'contact',
    label: 'Chọn sản phẩm',
    subtitle: 'Hỏi thông số sản phẩm, cách chọn đúng kích thước gạt mưa / lọc gió theo đời xe.',
    submitLabel: 'Gửi câu hỏi tư vấn',
    messageLabel: 'Dòng xe, đời xe và nội dung cần tư vấn',
    placeholder: 'Ví dụ: Xe Mazda CX-5 2022 cần dùng cỡ gạt mưa AeroGlide và mã lọc gió nào...',
  },
  {
    key: 'technical',
    label: 'Lắp đặt',
    subtitle:
      'Giải đáp thao tác tự tháo lắp lọc gió, gạt mưa hoặc cách sử dụng kem tẩy ố VN-TOK an toàn.',
    submitLabel: 'Gửi câu hỏi kỹ thuật',
    messageLabel: 'Sản phẩm đang quan tâm và câu hỏi thao tác',
    placeholder: 'Ví dụ: Hỏi cách kiểm tra mặt kính trước khi dùng kem tẩy ố VN-TOK...',
  },
  {
    key: 'warranty',
    label: 'Bảo hành, đơn hàng',
    subtitle:
      'Hỗ trợ kiểm tra sản phẩm đã đặt mua qua các gian hàng trực tuyến chính hãng VINALSTAR.',
    submitLabel: 'Gửi yêu cầu bảo hành',
    messageLabel: 'Mã sản phẩm, kênh đặt mua và nội dung cần hỗ trợ',
    placeholder: 'Ví dụ: Đơn đặt trên Shopee, mã sản phẩm VN-GMTM và mô tả tình trạng...',
  },
  {
    key: 'dealer',
    label: 'Hợp tác đại lý',
    subtitle: 'Đăng ký làm đại lý, gara đối tác hoặc nhà phân phối khu vực sản phẩm VINALSTAR.',
    submitLabel: 'Gửi đề xuất hợp tác',
    messageLabel: 'Khu vực phân phối và nhóm hàng quan tâm',
    placeholder:
      'Ví dụ: Gara bảo dưỡng tại Hải Phòng, quan tâm nhập gạt mưa và lọc gió VINALSTAR...',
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
      <PageIntro
        kicker="Chúng tôi có thể giúp bạn bằng cách nào?"
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Liên hệ"
        description={`Gọi hotline để được trả lời ngay, hoặc gửi câu hỏi cho ${dn.ten_cong_ty} (${dn.ten_thuong_mai}) theo mẫu bên dưới.`}
      />

      <section className="mang mang-suong nhip">
        <div className="khung grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <ContactDetails position="trang_lien_he" />
          </div>

          <div className="lg:col-span-7">
            <TextTabs
              label="Chọn loại yêu cầu"
              items={INQUIRY_TABS.map((t) => ({ key: t.key, label: t.label }))}
              value={activeTab}
              onChange={(key) => setActiveTab(key as InquiryTabKey)}
            />
            <p className="mt-6 text-[17px] leading-[1.65]">{currentTab.subtitle}</p>
            <p className="mt-1 text-[15px] text-[var(--xam-chu)]">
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
        </div>
      </section>

      {mapUrl && (
        <section aria-label="Bản đồ trụ sở VINAL AUTO" className="mang mang-thep nhip">
          <div className="khung">
            <h2 id="ban-do-tru-so">Trụ sở tại Hà Nội</h2>
            <iframe
              src={mapUrl}
              title={`Bản đồ tới ${dn.ten_cong_ty}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="mt-7 h-[380px] w-full border-0 bg-[var(--anh-nen)] md:h-[460px]"
            />
          </div>
        </section>
      )}

      {hasOnline && (
        <section aria-labelledby="kenh" className="mang mang-suong nhip">
          <div className="khung">
            <h2 id="kenh">Kênh chính hãng</h2>
            <div className="mt-8">
              <WhereToBuyLinks pageCampaign="trang_lien_he" onNavigate={onNavigate} />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
