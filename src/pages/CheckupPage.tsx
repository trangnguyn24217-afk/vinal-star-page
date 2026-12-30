import { ContactBand } from '../components/ContactBand';
import { KhamXe } from '../components/KhamXe';
import { InfoRow, PageIntro } from '../components/ToiGian';
import { DAU_HIEU } from '../utils/chanDoan';
import type { BreadcrumbItem } from '../utils/siteLogic';

interface CheckupPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

/** Trang riêng cho phần khám xe, làm trang đích cho quảng cáo và mã QR. */
export function CheckupPage({ breadcrumbs, onNavigate }: CheckupPageProps) {
  return (
    <div className="bg-[var(--trang)]">
      <PageIntro
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Khám xe trong một phút"
        description="Chọn điều xe đang gặp. Bên mình chỉ việc cần làm trước, việc làm sau, và cả lúc bạn chưa cần mua gì."
      />
      <KhamXe
        onNavigate={onNavigate}
        position="trang_kham_xe"
        title="Xe bạn đang gặp chuyện gì?"
        docDuongDan
      />
      <InfoRow mang="thep" title="Tự kiểm tra cho chắc">
        <dl className="grid grid-cols-1 gap-x-16 gap-y-9 md:grid-cols-2">
          {DAU_HIEU.map((d) => (
            <div key={d.id}>
              <dt className="text-[20px] font-bold leading-[1.4]">{d.ten}</dt>
              <dd className="mt-2 max-w-[56ch] text-[17px] leading-[1.7] text-[var(--xam-chu)]">
                {d.tu_kiem}
              </dd>
            </div>
          ))}
        </dl>
      </InfoRow>
      <ContactBand
        title="Xe có dấu hiệu khác?"
        description="Gọi hotline, kể tên xe, đời xe và điều bạn thấy."
        position="trang_kham_xe"
        onNavigate={onNavigate}
      />
    </div>
  );
}
