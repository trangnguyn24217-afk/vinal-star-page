import { useState } from 'react';
import { useBrandHub } from '../context/BrandHubContext';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { Anh } from '../components/Anh';
import { ContactBand } from '../components/ContactBand';
import { RevealItem, RevealStagger } from '../components/MotionPrimitives';
import { PageIntro, TextTabs } from '../components/ToiGian';

interface NewsPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export function NewsPage({ breadcrumbs, onNavigate }: NewsPageProps) {
  const { newsArticles } = useBrandHub();
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const tags = Array.from(new Set(newsArticles.map((a) => a.chuyen_muc || 'Tin thương hiệu')));

  const filtered =
    selectedTag === 'all'
      ? newsArticles
      : newsArticles.filter((a) => (a.chuyen_muc || 'Tin thương hiệu') === selectedTag);

  return (
    <div className="bg-[var(--trang)]">
      <PageIntro
        mang="dam"
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Tin tức VINALSTAR"
        description="Thông báo về sản phẩm mới, thông số kỹ thuật và hoạt động của thương hiệu."
      />
      <section className="mang mang-thep pb-20 pt-10 md:pb-28 md:pt-14" aria-label="Danh sách tin">
        <div className="khung">
          {tags.length > 1 && (
            <TextTabs
              label="Loại tin"
              items={[{ key: 'all', label: 'Tất cả' }, ...tags.map((t) => ({ key: t, label: t }))]}
              value={selectedTag}
              onChange={setSelectedTag}
            />
          )}
          <RevealStagger
            key={selectedTag}
            className="mt-10 grid grid-cols-1 gap-x-10 gap-y-14 md:mt-14 md:grid-cols-2"
          >
            {filtered.map((story) => {
              const path = `/tin-tuc/${story.slug}`;
              return (
                <RevealItem key={story.slug}>
                  <a
                    href={path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(path);
                    }}
                    className="the-anh group block"
                  >
                    <span className="nen-studio block aspect-[16/10] overflow-hidden">
                      <Anh
                        image={story.anh}
                        decorative
                        sizes="(max-width: 768px) 100vw, 560px"
                        className={`media-zoom-hover h-full w-full ${
                          story.anh.fit === 'contain' ? 'object-contain p-8' : 'object-cover'
                        }`}
                      />
                    </span>
                    <p className="mt-5 text-[15px] text-[var(--xam-chu)]">
                      {story.chuyen_muc || 'Tin thương hiệu'},{' '}
                      {story.ngay.split('-').reverse().join('/')}
                    </p>
                    <h2 className="mt-1.5 text-[22px] leading-[1.4] md:text-[25px]">
                      {story.tieu_de}
                    </h2>
                    <p className="mt-2.5 text-[17px] leading-[1.65] text-[var(--xam-chu)]">
                      {story.tom_tat}
                    </p>
                  </a>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      <ContactBand
        title="Cần tư vấn sản phẩm VINALSTAR?"
        description="Gọi hotline để được giải đáp trực tiếp hoặc đặt mua trên gian hàng Shopee chính hãng."
        position="trang_tin_tuc"
        onNavigate={onNavigate}
      />
    </div>
  );
}
