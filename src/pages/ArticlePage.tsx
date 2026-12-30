import { ArrowRight, TriangleAlert } from 'lucide-react';
import { ActionLinks } from '../components/ActionLinks';
import { AddToCartShopeeButton } from '../components/ShopeeCartModal';
import { Anh } from '../components/Anh';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumb } from '../components/Breadcrumb';
import { SectionHeading } from '../components/MotionPrimitives';
import { useBrandHub } from '../context/BrandHubContext';
import type { Article, ArticleBlock } from '../data/articles';
import { getProductPath } from '../utils/catalogueLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';

interface ArticlePageProps {
  article: Article;
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.loai) {
    case 'h2':
      return <h2 className="!mt-12 text-[26px] md:text-[30px]">{block.chu}</h2>;
    case 'ds':
      return (
        <ul className="list-disc space-y-2.5 pl-6 marker:text-[var(--do)]">
          {block.muc.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      );
    case 'buoc':
      return (
        <ol className="list-decimal space-y-4 pl-6 marker:font-bold marker:text-[var(--do)]">
          {block.muc.map((m) => (
            <li key={m} className="pl-1.5">
              {m}
            </li>
          ))}
        </ol>
      );
    case 'luuy':
      return (
        <p className="flex gap-3.5 border-t-2 border-[var(--do)] bg-[var(--nen-nga)] p-5 md:p-6">
          <TriangleAlert
            className="mt-1 h-5 w-5 shrink-0 text-[var(--do)]"
            aria-hidden="true"
          />
          <span>{block.chu}</span>
        </p>
      );
    default:
      return <p>{block.chu}</p>;
  }
}

export function ArticlePage({ article, breadcrumbs, onNavigate }: ArticlePageProps) {
  const { products, knowledgeArticles } = useBrandHub();
  const product = products.find((p) => p.slug === article.san_pham);
  const others = knowledgeArticles
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => Number(b.san_pham === article.san_pham) - Number(a.san_pham === article.san_pham))
    .slice(0, 3);
  const [y, m, d] = article.ngay.split('-');

  return (
    <div className="bg-[var(--trang)]">
      <article className="khung pb-[clamp(40px,4.6vw,66px)] pt-6 md:pt-8">
        <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />

        <div className="mt-8 grid grid-cols-1 gap-12 md:mt-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(30px,3.7vw,48px)]">{article.tieu_de}</h1>
            <p className="mt-5 text-[15px] text-[var(--xam-chu)]">
              VINAL AUTO, <time dateTime={article.ngay}>{`${d}/${m}/${y}`}</time>
            </p>
            <Anh
              image={article.anh}
              eager
              sizes="(max-width: 1024px) 100vw, 820px"
              className="mt-8 aspect-[16/9] w-full object-cover"
            />
            <div className="mt-10 max-w-[68ch] space-y-5 text-[17px] leading-[1.8] md:text-[18px]">
              {article.noi_dung.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
            {article.nguon && (
              <div className="mt-12 max-w-[68ch] border-t border-[var(--xam-nhat)] pt-5 text-[15px] text-[var(--xam-chu)]">
                <p className="font-semibold text-[var(--den)]">Nguồn tham khảo</p>
                <ul className="mt-2 space-y-1.5">
                  {article.nguon.map((n) => (
                    <li key={n.url}>
                      <a
                        href={n.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-[var(--do)]"
                      >
                        {n.ten}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {product && (
            <aside className="lg:col-span-4">
              <div className="nen-studio p-7 lg:sticky lg:top-28">
                <div className="flex h-[240px] items-center justify-center">
                  <Anh
                    image={product.anh_tach_nen}
                    decorative
                    sizes="260px"
                    className="bong-san-pham h-full w-auto object-contain"
                  />
                </div>
                <h2 className="mt-7 text-[24px]">{product.ten_nhom} VINALSTAR</h2>
                <p className="mt-2 text-[16px] leading-[1.65] text-[var(--xam-chu)]">
                  {product.cau_ngan}
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <AddToCartShopeeButton
                    item={{
                      slug: product.slug,
                      name: product.ten_dong,
                      subtitle: product.cau_ngan,
                      sku: product.ma,
                      image: product.anh_tach_nen,
                      position: `bai_viet_${article.slug}`,
                    }}
                    className="min-h-[52px] w-full"
                  />
                  <a
                    href={getProductPath(product)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(getProductPath(product));
                    }}
                    className="btn-outline min-h-[48px] px-6 text-[15px]"
                  >
                    <span>Xem thông số kỹ thuật</span>
                    <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                  </a>
                  <ActionLinks
                    position={`bai_viet_${article.slug}`}
                    withLookup={product.tra_theo_xe}
                    product={product}
                  />
                </div>
              </div>
            </aside>
          )}
        </div>
      </article>

      <section aria-labelledby="bai-khac" className="nhip">
        <div className="khung">
          <SectionHeading id="bai-khac" title="Đọc thêm" />
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:mt-9 md:grid-cols-3">
            {others.map((a) => (
              <ArticleCard key={a.slug} article={a} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
