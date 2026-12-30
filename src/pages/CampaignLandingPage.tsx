import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import type { CampaignLandingPage as CampaignData } from '../data/platformData';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from '../components/Anh';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumb } from '../components/Breadcrumb';
import { LeadForm } from '../components/LeadForm';
import {
  RevealBlock,
  RevealItem,
  RevealStagger,
  SectionHeading,
} from '../components/MotionPrimitives';
import { ProductTile } from '../components/ProductTile';

interface CampaignLandingPageProps {
  campaign: CampaignData;
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export function CampaignLandingPage({
  campaign,
  breadcrumbs,
  onNavigate,
}: CampaignLandingPageProps) {
  const { products, knowledgeArticles, campaigns } = useBrandHub();

  const featuredProducts = campaign.featuredProductSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const featuredArticles = campaign.featuredArticleSlugs
    .map((slug) => knowledgeArticles.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const otherCampaigns = campaigns.filter((c) => c.slug !== campaign.slug && c.active);

  return (
    <div className="bg-[var(--trang)]">
      {/* Campaign Hero */}
      <section className="surface-dark bg-[#202124] pb-16 pt-8 text-[#F4F4F2] md:pb-24 md:pt-10">
        <div className="khung">
          <div className="[&_a]:text-[#A8AAAD] [&_a:hover]:text-white [&_span]:text-white">
            <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <RevealBlock className="lg:col-span-7">
              <p className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#ef5362]">
                {campaign.eyebrow}
              </p>
              <h1 className="mt-3 text-white">{campaign.title}</h1>
              <p className="mt-5 text-[17px] leading-[1.7] text-[#D0D3D6]">
                {campaign.heroSummary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={campaign.ctaHref}
                  onClick={(e) => {
                    e.preventDefault();
                    trackEvent('campaign_cta', {
                      chien_dich: campaign.slug,
                      dich_den: campaign.ctaHref,
                    });
                    onNavigate(campaign.ctaHref);
                  }}
                  className="btn-primary px-6 text-[15px]"
                >
                  <span>{campaign.ctaLabel}</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#tu-van-chien-dich"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-white/30 px-5 text-[14.5px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  <span>Nhận tư vấn đúng cỡ theo xe</span>
                </a>
              </div>
            </RevealBlock>

            <div className="overflow-hidden border border-white/15 bg-[#181A1D] lg:col-span-5">
              <Anh
                image={campaign.heroImage}
                eager
                sizes="(max-width: 1024px) 100vw, 520px"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Checklist Steps */}
      <section aria-labelledby="quy-trinh-kiem-tra" className="nhip bg-[var(--nen-nga)]">
        <div className="khung">
          <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
            INSPECTION CHECKLIST
          </p>
          <SectionHeading id="quy-trinh-kiem-tra" title={campaign.checklistTitle} />

          <RevealStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {campaign.checklistItems.map((item) => (
              <RevealItem
                key={item.step}
                className="border border-[var(--xam-nhat)] border-t-2 border-t-[var(--do)] bg-[var(--trang)] p-7"
              >
                <span className="font-mono text-[13px] font-bold text-[var(--do)]">
                  BƯỚC {item.step}
                </span>
                <h3 className="mt-2.5 text-[20px] leading-[1.35]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[var(--xam-chu)]">
                  {item.detail}
                </p>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section aria-labelledby="san-pham-chien-dich" className="nhip">
          <div className="khung">
            <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
              RECOMMENDED VINALSTAR SOLUTIONS
            </p>
            <SectionHeading
              id="san-pham-chien-dich"
              title="Giải pháp VINALSTAR phù hợp trong chương trình"
            />
            <div className="mt-9 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((p) => (
                <ProductTile key={p.slug} product={p} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Guides */}
      {featuredArticles.length > 0 && (
        <section aria-labelledby="tai-lieu-chien-dich" className="nhip bg-[var(--nen-nga)]">
          <div className="khung">
            <SectionHeading
              id="tai-lieu-chien-dich"
              title="Cẩm nang kỹ thuật hỗ trợ thực hiện"
            />
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredArticles.map((art) => (
                <ArticleCard key={art.slug} article={art} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Conversion Lead Form */}
      <section id="tu-van-chien-dich" aria-labelledby="form-chien-dich" className="nhip">
        <div className="khung grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>TƯ VẤN QUY CÁCH MIỄN PHÍ</span>
            </div>
            <SectionHeading
              id="form-chien-dich"
              title="Gửi dòng xe để nhận combo quy cách chuẩn"
            />
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[var(--xam-chu)]">
              Để lại tên xe, đời xe và số điện thoại — bộ phận kỹ thuật VINAL AUTO sẽ đối chiếu đúng
              cỡ gạt mưa (14"–26") và mã lọc gió điều hòa cho xe của bạn.
            </p>
            <ul className="mt-5 space-y-2 text-[14.5px] text-[var(--den)]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--do)]" />
                <span>Không tư vấn sai kích thước hay sai ngàm nối</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--do)]" />
                <span>Hỗ trợ hướng dẫn tự thao tác tại nhà</span>
              </li>
            </ul>

            {otherCampaigns.length > 0 && (
              <div className="mt-8 border-t border-[var(--xam-nhat)] pt-6">
                <p className="font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--xam)]">
                  CHIẾN DỊCH BẢO DƯỠNG KHÁC
                </p>
                <ul className="mt-2.5 space-y-2">
                  {otherCampaigns.map((c) => (
                    <li key={c.slug}>
                      <a
                        href={`/chien-dich/${c.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/chien-dich/${c.slug}`);
                        }}
                        className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[var(--den)] hover:text-[var(--do)]"
                      >
                        <span>{c.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="border border-[var(--xam-nhat)] bg-[var(--nen-nga)] p-6 md:p-9 lg:col-span-8">
            <LeadForm
              formType="contact"
              submitLabel="Nhận tư vấn quy cách theo xe"
              messageLabel="Dòng xe, đời xe & nhu cầu kiểm tra"
              messagePlaceholder="Ví dụ: Toyota Corolla Cross 2023, cần tư vấn bộ gạt mưa AeroGlide và tẩy ố kính trước mùa mưa..."
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
