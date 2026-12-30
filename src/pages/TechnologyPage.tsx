import { useBrandHub } from '../context/BrandHubContext';
import { getProductPath } from '../utils/catalogueLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from '../components/Anh';
import { ContactBand } from '../components/ContactBand';
import { LienKet } from '../components/LienKet';
import { MaskImageReveal } from '../components/MotionPrimitives';
import {
  BulletList,
  DownloadLink,
  InfoRow,
  JumpLinks,
  MoreList,
  PageIntro,
  SpecRows,
  type Mang,
} from '../components/ToiGian';

interface TechnologyPageProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

/** Tên ngắn tiếng Việt trên thanh mục */
const SHORT_NAMES: Record<string, string> = {
  'graphite-nano': 'Graphite Nano',
  'spring-steel-14mm': 'Thép đàn hồi 14 mm',
  'sk5-steel': 'Thép SK5',
  'f6-composite-filter': 'Giấy lọc F6',
  'activated-carbon': 'Than hoạt tính',
  'cerium-dioxide': 'Cerium Dioxide',
};

const PRINCIPLES = [
  {
    title: 'Công bố đúng vật liệu cấu thành',
    body: 'Mọi thông số vật liệu, từ cấp giấy lọc F6, chỉ số Iodine 800 mg/g, thanh thép 14 mm, mác thép SK5 đến hoạt chất Cerium Dioxide, đều được ghi nhận trực tiếp từ hồ sơ sản phẩm chính thức.',
  },
  {
    title: 'Không bịa đặt chứng nhận hay số chu kỳ',
    body: 'VINALSTAR chỉ trích dẫn tiêu chuẩn thực tế (như Q/LDKj76-2024 trên VN-TOK) và không tự gắn nhãn kiểm định chưa phát hành.',
  },
  {
    title: 'Nói rõ giới hạn an toàn khi sử dụng',
    body: 'Mỗi vật liệu đều đi kèm giới hạn bề mặt và hướng dẫn bảo vệ xe. Ví dụ VN-TOK chỉ dùng cho kính ngoài, lọc gió không giặt nước để tái sử dụng.',
  },
];

/** Màu nền lần lượt của sáu vật liệu. */
const TECH_MANG: Mang[] = ['suong', 'chi', 'thep', 'dam', 'suong', 'than'];

export function TechnologyPage({ breadcrumbs, onNavigate }: TechnologyPageProps) {
  const { technologies, products } = useBrandHub();

  return (
    <div className="bg-[var(--trang)]">
      <PageIntro
        mang="do"
        breadcrumbs={breadcrumbs}
        onNavigate={onNavigate}
        title="Sáu vật liệu cho tầm nhìn và không khí khoang lái"
        description="Mỗi vật liệu có phần giải thích, thông số, sản phẩm đang dùng và những lưu ý an toàn khi sử dụng."
      />

      <div className="thanh-dinh mang mang-than">
        <div className="khung">
          <JumpLinks
            label="Sáu vật liệu"
            items={technologies.map((t) => ({
              id: `tech-${t.slug}`,
              label: SHORT_NAMES[t.slug] || t.shortName,
            }))}
          />
        </div>
      </div>

      <div>
        {technologies.map((tech, index) => {
          const applied = tech.appliedProductSlugs
            .map((slug) => products.find((p) => p.slug === slug))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          return (
            <article
              id={`tech-${tech.slug}`}
              key={tech.id}
              className={`cho-neo mang mang-${TECH_MANG[index % TECH_MANG.length]} py-14 md:py-20`}
            >
              <div className="khung grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <MaskImageReveal className="lg:sticky lg:top-[140px]">
                    <Anh
                      image={tech.image}
                      sizes="(max-width: 1024px) 100vw, 460px"
                      className={`nen-studio aspect-[4/3] w-full ${
                        tech.image.fit === 'contain' || tech.image.src.includes('tach-nen')
                          ? 'object-contain p-6'
                          : 'object-cover'
                      }`}
                    />
                  </MaskImageReveal>
                </div>

                <div className="lg:col-span-7">
                  <h2>{tech.name}</h2>
                  <p className="mb-8 mt-4 max-w-[68ch] text-[17px] leading-[1.7]">
                    {tech.materialExplanation}
                  </p>
                  <SpecRows rows={tech.keySpecs} />

                  <MoreList
                    className="mt-8"
                    items={[
                      { title: 'Nguyên lý hoạt động', content: <p>{tech.engineeringPrinciple}</p> },
                      {
                        title: 'Lưu ý an toàn',
                        content: <BulletList items={tech.safetyLimitations} />,
                      },
                      {
                        title: 'Cơ sở công bố thông số',
                        content: (
                          <>
                            <BulletList items={tech.testingEvidence.verifiedStandards} />
                            <p className="mt-4">{tech.testingEvidence.honestyNote}</p>
                          </>
                        ),
                      },
                      {
                        title: 'Tài liệu liên quan',
                        content: (
                          <ul className="space-y-4">
                            {tech.technicalDocuments.map((doc) => (
                              <li key={doc.title}>
                                {doc.url && doc.type === 'pdf' ? (
                                  <DownloadLink
                                    href={doc.url}
                                    onClick={() =>
                                      trackEvent('download_document', {
                                        tai_lieu: tech.slug,
                                        dinh_dang: 'PDF',
                                      })
                                    }
                                  >
                                    {doc.title.includes('(PDF)') ? doc.title : `${doc.title} (PDF)`}
                                  </DownloadLink>
                                ) : doc.url ? (
                                  <LienKet href={doc.url} onNavigate={onNavigate}>
                                    {doc.title}
                                  </LienKet>
                                ) : (
                                  <p className="text-[var(--den)]">{doc.title}</p>
                                )}
                                <p>{doc.summary}</p>
                              </li>
                            ))}
                          </ul>
                        ),
                      },
                    ]}
                  />

                  <p className="mt-7 text-[16px] text-[var(--xam-chu)]">Có trong sản phẩm</p>
                  <div className="flex flex-wrap gap-x-8">
                    {applied.map((p) => (
                      <LienKet key={p.slug} href={getProductPath(p)} onNavigate={onNavigate}>
                        {p.ten_nhom}
                      </LienKet>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        <InfoRow mang="thep" title="Nguyên tắc công bố thông số">
          <div className="space-y-7">
            {PRINCIPLES.map((item) => (
              <div key={item.title}>
                <h3 className="text-[19px]">{item.title}</h3>
                <p className="mt-1.5 max-w-[68ch] text-[17px] leading-[1.7] text-[var(--xam-chu)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </InfoRow>
        <InfoRow mang="suong" title="Tài liệu hướng dẫn">
          <p className="max-w-[68ch] text-[17px] leading-[1.7]">
            Quy trình kiểm tra và thay lọc gió điều hòa VINALSTAR, dành cho chủ xe và kỹ thuật viên.
          </p>
          <DownloadLink
            href="/tai-lieu/huong-dan-thay-loc-gio-vinalstar.pdf"
            onClick={() =>
              trackEvent('download_document', {
                tai_lieu: 'huong-dan-thay-loc-gio-vinalstar',
                dinh_dang: 'PDF',
              })
            }
          >
            Tải hướng dẫn thay lọc gió (PDF)
          </DownloadLink>
        </InfoRow>
      </div>

      <ContactBand
        title="Cần tư vấn thông số theo xe của bạn?"
        description="Bộ phận kỹ thuật hướng dẫn chọn đúng cỡ gạt mưa, mã lọc gió và cách chăm sóc kính an toàn."
        position="trang_cong_nghe"
        onNavigate={onNavigate}
      />
    </div>
  );
}
