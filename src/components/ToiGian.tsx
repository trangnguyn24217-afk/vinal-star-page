import type { ReactNode } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { useBrandHub } from '../context/BrandHubContext';
import type { Product } from '../data/products';
import { getProductPath } from '../utils/catalogueLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { Anh } from './Anh';
import { Breadcrumb } from './Breadcrumb';

/** Sáu mảng nền lấy từ màu logo, định nghĩa trong index.css. */
export type Mang = 'do' | 'dam' | 'than' | 'chi' | 'thep' | 'suong';

/* Bộ khung dùng chung cho mọi trang con: đầu trang, hàng thông tin, bảng thông số, mục mở ra. */

interface PageIntroProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Màu nền của phần mở đầu */
  mang?: Mang;
}

/** Phần mở đầu của trang con: đường dẫn, tiêu đề, một đoạn giới thiệu. */
export function PageIntro({
  breadcrumbs,
  onNavigate,
  title,
  description,
  children,
  mang = 'do',
}: PageIntroProps) {
  return (
    <header className={`mang mang-${mang}`}>
      <div className="khung pb-14 pt-6 md:pb-20 md:pt-8">
        <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />
        <h1 className="mt-8 max-w-[18em] md:mt-12">{title}</h1>
        {description && (
          <p className="mt-5 max-w-[62ch] text-[18px] leading-[1.7] text-[var(--xam-chu)]">
            {description}
          </p>
        )}
        {children}
      </div>
    </header>
  );
}

interface InfoRowProps {
  id?: string;
  title: ReactNode;
  children: ReactNode;
  /** Cấp tiêu đề, mặc định h2 */
  as?: 'h2' | 'h3';
  className?: string;
  /** Màu nền của mục */
  mang?: Mang;
}

/** Một mục thông tin: mảng nền tràn màn hình, tên mục bên trái, nội dung bên phải. */
export function InfoRow({
  id,
  title,
  children,
  as: Heading = 'h2',
  className = '',
  mang = 'suong',
}: InfoRowProps) {
  return (
    <section id={id} className={`hang-thong-tin mang mang-${mang} py-12 md:py-[72px] ${className}`}>
      <div className="khung grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
        <Heading className="text-[25px] leading-[1.3] md:text-[30px] lg:col-span-4">
          {title}
        </Heading>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

/** Giữ mã sản phẩm như VN-LGDH-V trên cùng một dòng, không bị ngắt ở dấu gạch nối. */
export function keepCodesTogether(text: string): ReactNode {
  return text.split(/(VN-[A-Z]+(?:-[A-Z]+)?)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );
}

/** Giữ các cặp như "26 – 650" trên cùng một dòng. */
function keepPairs(text: string): string {
  return text.replace(/(\d) – (\d)/g, '$1\u00a0–\u2060\u00a0$2');
}

/** Bảng thông số: tên bên trái, giá trị bên phải. */
export function SpecRows({
  rows,
  narrow = false,
}: {
  rows: { label: string; value: ReactNode }[];
  /** Bảng đặt trong cột hẹp: cột tên nhỏ lại */
  narrow?: boolean;
}) {
  return (
    <dl className="divide-y divide-[var(--xam-nhat)] [&>div:first-child]:pt-0 [&>div:last-child]:pb-0">
      {rows.map((row) => (
        <div
          key={row.label}
          className={`grid gap-0.5 py-3.5 ${
            narrow
              ? 'grid-cols-[84px_minmax(0,1fr)] gap-x-4'
              : 'grid-cols-1 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-6'
          }`}
        >
          <dt className="text-[16px] text-[var(--xam-chu)]">{row.label}</dt>
          <dd className="text-[17px] leading-[1.6]">
            {typeof row.value === 'string' ? keepPairs(row.value) : row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export interface MoreItem {
  title: string;
  content: ReactNode;
  open?: boolean;
}

/** Danh sách mục bấm để mở. Dùng thẻ details nên chạy cả khi tắt JavaScript và Google vẫn đọc được. */
export function MoreList({ items, className = '' }: { items: MoreItem[]; className?: string }) {
  return (
    <div
      className={`divide-y [.hang-thong-tin_&]:border-t-0 lg:[.hang-thong-tin_&]:-mt-3.5 divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)] ${className}`}
    >
      {items.map((item) => (
        <details key={item.title} open={item.open} className="group">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[17px] font-semibold leading-[1.45] transition-colors duration-[180ms] hover:text-[var(--do)] [&::-webkit-details-marker]:hidden">
            <span>{item.title}</span>
            <Plus
              className="h-5 w-5 shrink-0 text-[var(--do)] transition-transform duration-[250ms] group-open:rotate-45"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </summary>
          <div className="max-w-[68ch] pb-7 text-[17px] leading-[1.7] text-[var(--xam-chu)]">
            {item.content}
          </div>
        </details>
      ))}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-[var(--do)]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Cuộn tới một phần trong trang mà không đổi địa chỉ. */
export function scrollToId(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

interface JumpLinksProps {
  label: string;
  items: { id: string; label: string }[];
  className?: string;
}

/** Hàng liên kết nhảy nhanh. Trên điện thoại thì vuốt ngang. */
export function JumpLinks({ label, items, className = '' }: JumpLinksProps) {
  return (
    <nav aria-label={label} className={`thanh-muc vuot-mep overflow-x-auto ${className}`}>
      <ul className="flex gap-7 whitespace-nowrap">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(item.id);
              }}
              className="nav-link-underline inline-flex min-h-[52px] items-center text-[16px] text-[var(--xam-chu)] transition-colors duration-[180ms] hover:text-[var(--den)]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

interface TextTabsProps {
  label: string;
  items: { key: string; label: string }[];
  value: string;
  onChange: (key: string) => void;
}

/** Hàng lựa chọn dạng chữ, mục đang chọn có gạch chân đỏ. */
export function TextTabs({ label, items, value, onChange }: TextTabsProps) {
  return (
    <div className="thanh-muc vuot-mep overflow-x-auto border-b border-[var(--xam-nhat)]">
      <div
        role="tablist"
        aria-label={label}
        className="flex gap-x-7 whitespace-nowrap md:flex-wrap"
      >
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={item.key === value}
            data-active={item.key === value}
            onClick={() => onChange(item.key)}
            className={`nav-link-underline min-h-[52px] text-[16px] transition-colors duration-[180ms] ${
              item.key === value
                ? 'font-semibold text-[var(--den)]'
                : 'text-[var(--xam-chu)] hover:text-[var(--den)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Ảnh sản phẩm tách nền đặt giữa khung sáng, dùng thống nhất cho mọi thẻ sản phẩm. */
export function ProductCutout({
  product,
  sizes,
  showNew = false,
}: {
  product: Product;
  sizes: string;
  showNew?: boolean;
}) {
  // THREE-GLIDE chưa có ảnh tách nền riêng nên dùng ảnh chụp thật, tránh hiện nhầm ảnh AeroGlide.
  const useCutout =
    product.slug !== 'gat-mua-three-glide' || !product.anh_tach_nen.src.includes('aeroglide');
  const image = useCutout ? product.anh_tach_nen : product.anh_dai_dien;

  return (
    <span className="nen-studio relative block aspect-square overflow-hidden">
      <Anh
        image={image}
        sizes={sizes}
        className={`media-zoom-hover h-full w-full ${
          useCutout ? cutoutFit(image.src) : 'object-cover'
        }`}
      />
      {showNew && product.san_pham_moi && (
        <span className="absolute left-4 top-4 text-[15px] font-semibold text-[var(--do)]">
          Mới
        </span>
      )}
    </span>
  );
}

/** Ảnh thân gạt AeroGlide bị cắt ở mép dưới nên đặt sát đáy khung; các ảnh khác nằm giữa. */
export function cutoutFit(src: string): string {
  if (/aeroglide-(mat-tren|luoi-cao-su)/.test(src))
    return 'object-contain object-bottom px-[10%] pt-[10%]';
  if (src.includes('nen-trang')) return 'object-contain p-[12%] mix-blend-multiply';
  return 'object-contain p-[12%]';
}

/** Dải ảnh toàn bộ sản phẩm. */
export function ProductStrip({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { products } = useBrandHub();
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-6">
      {products.map((p) => {
        const path = getProductPath(p);
        return (
          <li key={p.slug}>
            <a
              href={path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(path);
              }}
              className="the-anh group block"
            >
              <ProductCutout product={p} sizes="(max-width: 640px) 45vw, 190px" />
              <h3 className="mt-3 text-[16px] leading-[1.4] md:text-[17px]">
                {keepCodesTogether(p.ten_nhom)}
              </h3>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Liên kết tải tệp, cùng kiểu với các liên kết chữ khác. */
export function DownloadLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <a href={href} download onClick={onClick} className="lien-ket">
      <span>{children}</span>
      <ArrowUpRight className="h-[1.05em] w-[1.05em]" strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}
