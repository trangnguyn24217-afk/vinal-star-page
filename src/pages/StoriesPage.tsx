import { ContactBand } from '../components/ContactBand';
import { StoryCard } from '../components/StoryCard';
import { PageIntro } from '../components/ToiGian';
import { TRANG_CAU_CHUYEN } from '../data/trang-cau-chuyen';
import type { BreadcrumbItem } from '../utils/siteLogic';

interface StoriesPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

/** Thứ tự trên trang: hai chuyện lớn ở hàng đầu, bốn chuyện còn lại ở hàng dưới. */
const ORDER = [
  'quang-sang-tren-kinh-luc-chin-gio-toi',
  'mui-la-tren-xe-moi-sang',
  'con-mua-luc-nam-gio-chieu',
  'bam-phun-nuoc-ma-khong-ra-giot-nao',
  'mua-nguoc-gio-tren-cao-toc',
  'chuyen-xe-ve-sau-bua-nuong',
];

export function StoriesPage({ breadcrumbs, onNavigate }: StoriesPageProps) {
  const stories = [...TRANG_CAU_CHUYEN].sort(
    (a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug)
  );

  return (
    <div className="bg-[var(--trang)]">
      <PageIntro
        kicker="Kính trong. Xe thoáng."
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Câu chuyện"
        description="Những chuyện nhỏ ai lái xe cũng từng gặp: một mùi lạ, một vệt nước, một quầng sáng. Mỗi chuyện kể vì sao nó xảy ra và cách gỡ."
      />

      <section className="mang mang-suong pb-12 md:pb-16" aria-label="Danh sách câu chuyện">
        <div className="khung">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {stories.slice(0, 2).map((story) => (
              <StoryCard key={story.slug} story={story} onNavigate={onNavigate} size="lon" />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-8 md:gap-8 lg:grid-cols-4">
            {stories.slice(2).map((story) => (
              <StoryCard key={story.slug} story={story} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>

      <ContactBand
        title="Xe của bạn đang gặp chuyện gì?"
        description="Kể cho VINALSTAR nghe tên xe, đời xe và điều đang làm bạn khó chịu. Bộ phận kỹ thuật sẽ tư vấn cách xử lý."
        position="trang_cau_chuyen"
        onNavigate={onNavigate}
      />
    </div>
  );
}
