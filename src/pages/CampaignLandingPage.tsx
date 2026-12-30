import { useBrandHub } from '../context/BrandHubContext';
import type { CampaignLandingPage as CampaignData } from '../data/platformData';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from '../components/Anh';
import { ArticleCard } from '../components/ArticleCard';
import { LeadForm } from '../components/LeadForm';
import { LienKet } from '../components/LienKet';
import { MaskImageReveal } from '../components/MotionPrimitives';
import { ProductTile } from '../components/ProductTile';
import { InfoRow, PageIntro, scrollToId } from '../components/ToiGian';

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
      <PageIntro
        kicker="Kiến thức chăm xe"
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title={campaign.title}
        description={campaign.heroSummary}
      >
        <button
          type="button"
          onClick={() => {
            trackEvent('campaign_cta', { chien_dich: campaign.slug, dich_den: 'tu-van' });
            scrollToId('tu-van-chien-dich');
          }}
          className="btn-primary mt-7 px-7 text-[17px]"
        >
          Nhận tư vấn đúng cỡ theo xe
        </button>
      </PageIntro>

      <MaskImageReveal>
        <Anh
          image={campaign.heroImage}
          eager
          sizes="100vw"
          className="aspect-[4/3] w-full object-cover sm:aspect-[21/9]"
        />
      </MaskImageReveal>

      <section className="mang mang-suong nhip" aria-labelledby="quy-trinh-kiem-tra">
        <div className="khung">
          <h2 id="quy-trinh-kiem-tra">{campaign.checklistTitle}</h2>
          <ol className="mt-9 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-3 md:gap-10">
            {campaign.checklistItems.map((item, i) => (
              <li key={item.step}>
                <h3 className="text-[20px]">
                  {i + 1}. {item.title}
                </h3>
                <p className="mt-2 text-[17px] leading-[1.7] text-[var(--xam-chu)]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section aria-labelledby="san-pham-chien-dich" className="mang mang-thep nhip">
          <div className="khung">
            <h2 id="san-pham-chien-dich">Sản phẩm nên dùng</h2>
            <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((p) => (
                <ProductTile key={p.slug} product={p} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        </section>
      )}

      {featuredArticles.length > 0 && (
        <section aria-labelledby="tai-lieu-chien-dich" className="mang mang-suong nhip">
          <div className="khung">
            <h2 id="tai-lieu-chien-dich">Hướng dẫn tự làm</h2>
            <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredArticles.map((art) => (
                <ArticleCard key={art.slug} article={art} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div>
        <InfoRow mang="do" id="tu-van-chien-dich" title="Gửi dòng xe để nhận đúng cỡ">
          <p className="mb-7 max-w-[62ch] text-[17px] leading-[1.7] text-[var(--xam-chu)]">
            Để lại tên xe, đời xe và số điện thoại. Bộ phận kỹ thuật VINAL AUTO sẽ đối chiếu đúng cỡ
            gạt mưa (14"–26"), kiểu ngàm nối và mã lọc gió điều hòa cho xe của bạn, đồng thời hướng
            dẫn tự thay tại nhà.
          </p>
          <LeadForm
            formType="contact"
            submitLabel="Gửi thông tin xe"
            messageLabel="Dòng xe, đời xe và nhu cầu kiểm tra"
            messagePlaceholder="Ví dụ: Toyota Corolla Cross 2023, cần tư vấn bộ gạt mưa AeroGlide và tẩy ố kính trước mùa mưa..."
            onNavigate={onNavigate}
          />
        </InfoRow>
        {otherCampaigns.length > 0 && (
          <InfoRow mang="suong" title="Mốc bảo dưỡng khác">
            <div className="flex flex-col items-start">
              {otherCampaigns.map((c) => (
                <LienKet key={c.slug} href={`/chien-dich/${c.slug}`} onNavigate={onNavigate}>
                  {c.title}
                </LienKet>
              ))}
            </div>
          </InfoRow>
        )}
      </div>
    </div>
  );
}
