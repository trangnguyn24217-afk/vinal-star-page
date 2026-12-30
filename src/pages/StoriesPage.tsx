import { Anh } from '../components/Anh';
import { ContactBand } from '../components/ContactBand';
import { StoryCard } from '../components/StoryCard';
import { PageIntro } from '../components/ToiGian';
import { TRANG_CAU_CHUYEN, getReadingMinutes } from '../data/trang-cau-chuyen';
import type { BreadcrumbItem } from '../utils/siteLogic';

interface StoriesPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

const LEAD_STORY = 'mot-buoi-sang-o-gara';

/** Chuyện được xếp theo chỗ khách gặp: trên mặt kính hoặc trong khoang xe. */
const GROUPS = [
  {
    id: 'tren-mat-kinh',
    title: 'Chuyện trên mặt kính',
    mang: 'thep',
    columns: 'md:grid-cols-2',
    slugs: [
      'con-mua-luc-nam-gio-chieu',
      'quang-sang-tren-kinh-luc-chin-gio-toi',
      'mua-nguoc-gio-tren-cao-toc',
      'bam-phun-nuoc-ma-khong-ra-giot-nao',
    ],
  },
  {
    id: 'trong-khoang-xe',
    title: 'Chuyện trong khoang xe',
    mang: 'suong',
    columns: 'md:grid-cols-2',
    slugs: ['mui-la-tren-xe-moi-sang', 'chuyen-xe-ve-sau-bua-nuong'],
  },
];

export function StoriesPage({ breadcrumbs, onNavigate }: StoriesPageProps) {
  const find = (slug: string) => TRANG_CAU_CHUYEN.find((s) => s.slug === slug)!;
  const lead = find(LEAD_STORY);
  const leadPath = `/cau-chuyen/${lead.slug}`;
  // Chuyện mới thêm mà chưa xếp nhóm thì vẫn hiện ở nhóm đầu, không bị bỏ sót.
  const placed = new Set([LEAD_STORY, ...GROUPS.flatMap((g) => g.slugs)]);
  const unplaced = TRANG_CAU_CHUYEN.filter((s) => !placed.has(s.slug)).map((s) => s.slug);

  return (
    <div className="bg-[var(--trang)]">
      <PageIntro
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Chuyện nhỏ trên đường"
        description="Một mùi lạ, một vệt nước, một quầng sáng. Mỗi chuyện kể vì sao nó xảy ra, và bạn làm được gì ngay hôm nay."
      />

      <section aria-labelledby="chuyen-mo-dau" className="mang mang-suong pb-14 md:pb-[88px]">
        <a
          href={leadPath}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(leadPath);
          }}
          className="the-anh khung group grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-16"
        >
          <span className="block aspect-[16/9] overflow-hidden lg:col-span-7">
            <Anh
              image={lead.anh}
              eager
              decorative
              sizes="(max-width: 1024px) 100vw, 660px"
              className="media-zoom-hover h-full w-full object-cover"
            />
          </span>
          <span className="block lg:col-span-5">
            <h2 id="chuyen-mo-dau">{lead.tieu_de}</h2>
            <span className="mt-4 block text-[18px] leading-[1.7] text-[var(--xam-chu)]">
              {lead.tom_tat}
            </span>
            <span className="mt-5 block text-[17px] text-[var(--do)] underline underline-offset-4">
              Đọc câu chuyện, khoảng {getReadingMinutes(lead)} phút
            </span>
          </span>
        </a>
      </section>

      {GROUPS.map((group, i) => (
        <section
          key={group.id}
          aria-labelledby={group.id}
          className={`mang mang-${group.mang} nhip-lon`}
        >
          <div className="khung">
            <h2 id={group.id}>{group.title}</h2>
            <div className={`mt-8 grid grid-cols-1 gap-6 md:mt-10 md:gap-8 ${group.columns}`}>
              {[...group.slugs, ...(i === 0 ? unplaced : [])].map((slug) => (
                <StoryCard
                  key={slug}
                  story={find(slug)}
                  onNavigate={onNavigate}
                  size="lon"
                  headingLevel="h3"
                  nen={group.mang === 'thep' ? 'suong' : 'thep'}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      <ContactBand
        title="Xe của bạn đang gặp chuyện gì?"
        description="Kể tên xe, đời xe và điều đang làm bạn khó chịu. Bên mình chỉ cách xử lý."
        position="trang_cau_chuyen"
        onNavigate={onNavigate}
      />
    </div>
  );
}
