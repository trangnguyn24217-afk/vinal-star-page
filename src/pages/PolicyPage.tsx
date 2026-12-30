import { Phone } from 'lucide-react';
import { config } from '../config';
import type { PolicyDocument } from '../data/site-data';
import { Breadcrumb } from '../components/Breadcrumb';
import { RevealBlock } from '../components/MotionPrimitives';
import type { BreadcrumbItem } from '../utils/siteLogic';

interface PolicyPageProps {
  policy: PolicyDocument;
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export function PolicyPage({ policy, breadcrumbs, onNavigate }: PolicyPageProps) {
  return (
    <div className="bg-[var(--trang)]">
      <header className="mang mang-dam">
        <div className="khung pb-14 pt-6 md:pb-20 md:pt-8">
          <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />

          <div className="mt-8 max-w-[760px] md:mt-12">
            <h1 className="text-[var(--den)]">{policy.title}</h1>
            <p className="mt-5 text-[16px] leading-[1.7] text-[var(--xam-chu)]">{policy.summary}</p>
          </div>
        </div>
      </header>

      <div className="mang mang-suong nhip">
        <div className="khung">
          <RevealBlock className="max-w-[760px] space-y-8">
            {policy.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="text-[22px] font-bold text-[var(--den)]">{section.heading}</h2>
                <p className="text-[17px] leading-[1.75] text-[var(--xam-chu)]">
                  {section.content}
                </p>
              </section>
            ))}
          </RevealBlock>

          <RevealBlock delay={0.12} className="mt-14 max-w-[760px]">
            <div className="mang mang-than p-7 md:p-9">
              <p className="text-[15px] text-[var(--den)]">
                Cần trao đổi về chính sách hoặc hợp tác đại lý? Gọi trực tiếp Hotline:
              </p>
              <a
                href={`tel:${config.HOTLINE_RAW}`}
                className="btn-primary mt-4 min-h-[46px] px-6 text-[14px]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{config.HOTLINE_DISPLAY}</span>
              </a>
            </div>
          </RevealBlock>
        </div>
      </div>
    </div>
  );
}
