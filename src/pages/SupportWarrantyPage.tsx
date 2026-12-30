import { config } from '../config';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { LeadForm } from '../components/LeadForm';
import { LienKet } from '../components/LienKet';
import { BulletList, InfoRow, JumpLinks, MoreList, PageIntro } from '../components/ToiGian';

interface SupportWarrantyPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

const WARRANTY_CASES = [
  {
    title: 'Sản phẩm lỗi hoặc hư hại khi vận chuyển',
    steps: [
      'Giữ nguyên vỏ hộp, tem mã sản phẩm và chụp ảnh hoặc quay video ngắn phần lỗi ngay khi mở kiện.',
      `Gọi hotline ${config.HOTLINE_DISPLAY} hoặc gửi yêu cầu ở cuối trang này kèm mã đơn hàng.`,
      'Với đơn đặt trên Shopee chính hãng, bạn có thể bấm yêu cầu Trả hàng/Hoàn tiền theo thời hạn của sàn hoặc liên hệ VINAL AUTO để được xử lý nhanh.',
    ],
    note: 'Công ty TNHH VINAL tiếp nhận đối chiếu trực tiếp và đổi mới đúng quy cách khi xác nhận lỗi kỹ thuật.',
  },
  {
    title: 'Đặt nhầm cỡ gạt mưa hoặc nhầm mã lọc gió',
    steps: [
      'Giữ sản phẩm chưa qua sử dụng, còn nguyên bao bì và thanh bảo vệ lưỡi hoặc seal niêm phong.',
      'Gọi hotline, đọc tên xe và đời xe để kiểm tra lại cỡ đúng.',
      'Liên hệ VINAL AUTO trong thời hạn của chính sách đổi trả để được hướng dẫn đổi sang đúng cỡ.',
    ],
    note: 'Nên đo kích thước bằng thước dây hoặc gọi hotline hỏi trước khi mở seal lắp lên xe.',
  },
  {
    title: 'Cần hướng dẫn tháo lắp hoặc sử dụng an toàn',
    steps: [
      'Xem phần Cách dùng trên trang sản phẩm hoặc các bài trong mục Kiến thức.',
      'Với gạt mưa: luôn lót khăn dày lên kính chắn gió trước khi tháo thanh cũ để tránh cần gạt bật vào kính.',
      `Gọi hotline kỹ thuật ${config.HOTLINE_DISPLAY} nếu cần hướng dẫn theo loại ngàm cần gạt của xe.`,
    ],
    note: 'Hỗ trợ kỹ thuật miễn phí cho tất cả khách hàng dùng sản phẩm VINALSTAR.',
  },
];

const TROUBLES = [
  {
    symptom: 'Gạt mưa mới thay vẫn kêu rít hoặc giật cục',
    causes: [
      'Bề mặt kính lái đang bám màng dầu giao thông hoặc cặn canxi lâu ngày.',
      'Chưa tháo thanh bảo vệ mép lưỡi cao su hoặc lắp ngược chiều cánh gió.',
      'Cần gạt kim loại nguyên bản của xe bị vặn xoắn góc ép (góc nghiêng lưỡi không vuông kính).',
    ],
    action:
      'Làm sạch kính ngoài bằng kem tẩy ố VN-TOK, vệ sinh mép lưỡi bằng khăn ẩm sạch (không dùng xăng/cồn), kiểm tra lại khớp khóa cần gạt.',
    href: '/kien-thuc/gat-mua-keu-rit-de-lai-vet',
    linkLabel: 'Hướng dẫn xử lý gạt mưa kêu rít',
  },
  {
    symptom: 'Bật quạt cao nhưng gió ra yếu hoặc có mùi ẩm mốc',
    causes: [
      'Tấm lọc đã sử dụng quá 8.000 – 10.000 km hoặc 6 tháng, bụi mịn và lá khô bít kín nếp gấp.',
      'Lắp tấm lọc ngược chiều mũi tên lưu lượng gió (AIR FLOW).',
      'Từng giặt nước hoặc xịt khí nén áp suất cao làm hỏng lớp giấy F6 và than hoạt tính.',
    ],
    action:
      'Thay tấm lọc gió mới đúng kích thước D×R×C của xe. Nếu thay lọc mới vẫn còn mùi nặng, kiểm tra vệ sinh dàn lạnh điều hòa tại gara.',
    href: '/kien-thuc/cach-thay-loc-gio-dieu-hoa-tai-nha',
    linkLabel: 'Quy trình 4 bước thay lọc gió',
  },
  {
    symptom: 'Kính lái lóa đèn xe ngược chiều khi đi mưa đêm',
    causes: [
      'Màng dầu từ khí thải, nhựa đường và sáp rửa xe bám chặt trên mặt kính ngoài.',
      'Vết cặn canxi nước mưa đọng khô lâu ngày mà nước rửa kính thông thường không hòa tan hết.',
    ],
    action:
      'Dùng kem tẩy ố kính VN-TOK (Cerium Dioxide) trên mặt kính ngoài theo quy trình 4 bước, đeo găng tay bảo hộ. Không áp dụng trên kính có phim cách nhiệt mặt trong hoặc kính phủ gương.',
    href: '/kien-thuc/mang-dau-va-can-canxi-tren-kinh-o-to',
    linkLabel: 'Phân biệt màng dầu và cặn canxi',
  },
];

const POLICIES = [
  { label: 'Chính sách bảo hành', href: '/chinh-sach/bao-hanh' },
  { label: 'Chính sách đổi trả', href: '/chinh-sach/doi-tra' },
  { label: 'Vận chuyển và giao nhận', href: '/chinh-sach/van-chuyen' },
  { label: 'Tiếp nhận khiếu nại', href: '/chinh-sach/khieu-nai' },
];

export function SupportWarrantyPage({ breadcrumbs, onNavigate }: SupportWarrantyPageProps) {
  return (
    <div className="bg-[var(--trang)] pb-10">
      <PageIntro
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Hỗ trợ và bảo hành"
        description="Cách xử lý các lỗi thường gặp, quy trình bảo hành, đổi trả và nơi gửi yêu cầu tới bộ phận kỹ thuật của Công ty TNHH VINAL."
      >
        <p className="mt-7 text-[16px] text-[var(--xam-chu)]">Hotline kỹ thuật</p>
        <a
          href={`tel:${config.HOTLINE_RAW}`}
          onClick={() => trackEvent('click_goi', { vi_tri: 'support_hero' })}
          className="inline-block font-display text-[34px] font-bold tabular-nums leading-[1.3] text-[var(--do)] hover:text-[var(--do-dam)] md:text-[42px]"
        >
          {config.HOTLINE_DISPLAY}
        </a>
      </PageIntro>

      <div className="sticky top-[64px] z-30 border-y border-[var(--xam-nhat)] bg-[var(--trang)]">
        <div className="khung">
          <JumpLinks
            label="Các phần trong trang hỗ trợ"
            items={[
              { id: 'chan-doan-su-co', label: 'Lỗi thường gặp' },
              { id: 'tro-ly-bao-hanh', label: 'Bảo hành và đổi trả' },
              { id: 'chinh-sach-ho-tro', label: 'Chính sách' },
              { id: 'gui-yeu-cau-ho-tro', label: 'Gửi yêu cầu' },
            ]}
          />
        </div>
      </div>

      <div className="khung [&>section:first-child]:border-t-0">
        <InfoRow id="chan-doan-su-co" title="Lỗi thường gặp">
          <MoreList
            items={TROUBLES.map((t, i) => ({
              title: t.symptom,
              open: i === 0,
              content: (
                <>
                  <p className="font-semibold text-[var(--den)]">Nguyên nhân thường gặp</p>
                  <div className="mt-2">
                    <BulletList items={t.causes} />
                  </div>
                  <p className="mt-5 font-semibold text-[var(--den)]">Cách xử lý</p>
                  <p className="mt-1">{t.action}</p>
                  <LienKet href={t.href} onNavigate={onNavigate} className="mt-2">
                    {t.linkLabel}
                  </LienKet>
                </>
              ),
            }))}
          />
        </InfoRow>

        <InfoRow id="tro-ly-bao-hanh" title="Bảo hành và đổi trả">
          <MoreList
            items={WARRANTY_CASES.map((c, i) => ({
              title: c.title,
              open: i === 0,
              content: (
                <>
                  <ol className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-[var(--do)]">
                    {c.steps.map((step) => (
                      <li key={step} className="pl-1">
                        {step}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-4 text-[var(--den)]">{c.note}</p>
                </>
              ),
            }))}
          />
        </InfoRow>

        <InfoRow id="chinh-sach-ho-tro" title="Chính sách">
          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {POLICIES.map((p) => (
              <LienKet key={p.href} href={p.href} onNavigate={onNavigate}>
                {p.label}
              </LienKet>
            ))}
          </div>
        </InfoRow>

        <InfoRow id="gui-yeu-cau-ho-tro" title="Gửi yêu cầu hỗ trợ">
          <p className="mb-7 max-w-[62ch] text-[17px] leading-[1.7] text-[var(--xam-chu)]">
            Ghi rõ mã sản phẩm (VN-GMTM, VN-GM, VN-LGDH, VN-TOK...), dòng xe, đời xe và nơi đặt mua để
            được phản hồi nhanh.
          </p>
          <LeadForm
            formType="warranty"
            submitLabel="Gửi yêu cầu hỗ trợ"
            messageLabel="Mã sản phẩm, nơi đặt mua và tình trạng"
            messagePlaceholder="Ví dụ: Mua gạt mưa AeroGlide cỡ 24 và 16 trên Shopee cho xe Mazda CX-5 2022, cần hướng dẫn tháo chốt nút bấm..."
            onNavigate={onNavigate}
          />
        </InfoRow>
      </div>
    </div>
  );
}
