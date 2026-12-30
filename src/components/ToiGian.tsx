import type { ReactNode } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import { mauSanPham } from '../data/mau-san-pham';
import type { Product } from '../data/products';
import { getProductPath } from '../utils/catalogueLogic';
import type { BreadcrumbItem } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from './Anh';
import { Breadcrumb } from './Breadcrumb';

/** Sáu mảng nền lấy từ màu logo, định nghĩa trong index.css. */
export type Mang = 'do' | 'dam' | 'than' | 'chi' | 'thep' | 'suong';

/* Bộ khung dùng chung cho mọi trang con: đầu trang, hàng thông tin, bảng thông số, mục mở ra. */

/** Hàng nhỏ dưới thanh đầu trang: đường dẫn bên trái, hotline bên phải. */
export function SubBar({
  breadcrumbs,
  onNavigate,
}: {
  breadcrumbs?: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}) {
  return (
    <div className="khung flex min-h-[44px] items-start justify-between gap-6 pt-4 md:pt-5">
      <div className="min-w-0">
        {breadcrumbs && <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />}
      </div>
      <a
        href={`tel:${config.HOTLINE_RAW}`}
        onClick={() => trackEvent('click_goi', { vi_tri: 'dau_trang' })}
        className="hidden min-h-[40px] shrink-0 items-center text-[16px] font-bold tabular-nums hover:text-[var(--do)] md:inline-flex"
      >
        Hotline {config.HOTLINE_DISPLAY}
      </a>
    </div>
  );
}

interface PageIntroProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (path: string) => void;
  /** Dòng nhỏ phía trên tiêu đề */
  kicker?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}

/** Phần mở đầu của trang con: đường dẫn, dòng dẫn nhỏ, tiêu đề lớn, một đoạn giới thiệu. */
export function PageIntro({
  breadcrumbs,
  onNavigate,
  kicker,
  title,
  description,
  children,
}: PageIntroProps) {
  return (
    <header>
      <SubBar breadcrumbs={breadcrumbs} onNavigate={onNavigate} />
      <div className="khung pb-9 pt-7 md:pb-14 md:pt-12">
        {kicker && <p className="mb-2 text-[17px]">{kicker}</p>}
        <h1 className="max-w-[17em]">{title}</h1>
        {description && (
          <p className="mt-5 max-w-[66ch] text-[18px] leading-[1.65] md:mt-6 md:text-[20px]">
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

/** Một mục thông tin: tiêu đề lớn ở trên, nội dung bên dưới. */
export function InfoRow({
  id,
  title,
  children,
  as: Heading = 'h2',
  className = '',
  mang = 'suong',
}: InfoRowProps) {
  return (
    <section id={id} className={`hang-thong-tin mang mang-${mang} nhip ${className}`}>
      <div className="khung">
        <Heading>{title}</Heading>
        <div className="mt-6 md:mt-8">{children}</div>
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
      className={`divide-y divide-[var(--xam-input)] border-y border-[var(--xam-input)] ${className}`}
    >
      {items.map((item) => (
        <details key={item.title} open={item.open} className="group">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[17px] font-semibold leading-[1.45] transition-colors duration-[180ms] hover:text-[var(--do)] [&::-webkit-details-marker]:hidden">
            <span>{item.title}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 transition-transform duration-[250ms] group-open:rotate-180"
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
  const [activeId, setActiveId] = useState('');
  const ids = items.map((item) => item.id).join(' ');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    // Mục nào đang nằm ngang phần trên màn hình thì ô của mục đó sáng lên.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          if (entry.isIntersecting) setActiveId(id);
          else setActiveId((current) => (current === id ? '' : current));
        }
      },
      { rootMargin: '-160px 0px -78% 0px' }
    );
    for (const id of ids.split(' ')) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return (
    <nav aria-label={label} className={`thanh-muc vuot-mep overflow-x-auto ${className}`}>
      <ul className="flex whitespace-nowrap">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={item.id === activeId ? 'location' : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(item.id);
              }}
              className={`inline-flex min-h-[60px] items-center px-4 text-[16px] transition-colors duration-[180ms] hover:text-[var(--do)] ${
                item.id === activeId ? 'bg-[#eeeff1] text-[var(--do)]' : ''
              }`}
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
            className={`min-h-[60px] px-4 text-[16px] transition-colors duration-[180ms] ${
              item.key === value
                ? 'bg-[#eeeff1] text-[var(--do)]'
                : 'text-[var(--den)] hover:text-[var(--do)]'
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
    <span
      style={{ background: mauSanPham(product.slug) }}
      className="nen-studio relative block aspect-square overflow-hidden"
    >
      <Anh
        image={image}
        sizes={sizes}
        className={`media-zoom-hover h-full w-full ${
          useCutout ? cutoutFit(image.src) : 'object-cover'
        }`}
      />
      {showNew && product.san_pham_moi && (
        <span className="absolute left-4 top-4 bg-white px-2 py-0.5 text-[15px] font-semibold text-[#161617]">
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
