import { config, type DistributionChannel } from '../config';
import { IMAGES } from '../data/images';
import { PRODUCTS, type Product } from '../data/products';
import { ARTICLES, getArticleBySlug, type Article } from '../data/articles';
import { INITIAL_BRAND_PRODUCTS, INITIAL_NEWS, findBrandProductBySlug } from '../data/brandHubStore';
import { POLICY_DOCUMENTS, type PolicyDocument } from '../data/site-data';
import { TRANG_CAU_CHUYEN, getStoryBySlug, type TrangCauChuyen } from '../data/trang-cau-chuyen';
import { INITIAL_CAMPAIGNS, type CampaignLandingPage } from '../data/platformData';
import {
  getProductBySlug,
  hasRealImage,
  hasRealText,
  isPlaceholderValue,
} from './catalogueLogic';

export type ResolvedRoute =
  | { page: 'home'; statusCode: 200 }
  | { page: 'checkup'; statusCode: 200 }
  | { page: 'about'; statusCode: 200 }
  | { page: 'technology'; statusCode: 200 }
  | { page: 'stories'; statusCode: 200 }
  | { page: 'story'; story: TrangCauChuyen; statusCode: 200 }
  | { page: 'products'; statusCode: 200 }
  | { page: 'product-detail'; product: Product; statusCode: 200 }
  | { page: 'compatibility'; statusCode: 200 }
  | { page: 'dealers'; statusCode: 200 }
  | { page: 'support'; statusCode: 200 }
  | { page: 'campaign'; campaign: CampaignLandingPage; statusCode: 200 }
  | { page: 'articles'; statusCode: 200 }
  | { page: 'article'; article: Article; statusCode: 200 }
  | { page: 'news'; statusCode: 200 }
  | { page: 'news-detail'; article: Article; statusCode: 200 }
  | { page: 'contact'; statusCode: 200 }
  | { page: 'policy'; policy: PolicyDocument; statusCode: 200 }
  | { page: 'admin'; statusCode: 200 }
  | { page: 'not-found'; statusCode: 404 };

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export interface RouteSeoData {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website';
  ogImage: string;
  robots: string;
  breadcrumbs: BreadcrumbItem[];
  jsonLdBlocks: Record<string, unknown>[];
}

export function getCanonicalOrigin(): string {
  const raw = (config.SITE_URL || 'https://vinalauto.vn').trim().replace(/\/+$/, '');
  if (!raw || /run\.app|ai\.studio|localhost|127\.0\.0\.1/i.test(raw)) {
    return 'https://vinalauto.vn';
  }
  return raw;
}

export function normalizePathname(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].split('#')[0];
  if (!withoutQuery || withoutQuery === '/') return '/';
  return withoutQuery.replace(/\/+$/, '');
}

/** Chuyển hướng 301 từ URL cũ hoặc URL đã đổi sang URL chính thức mới */
export function resolveRedirect(rawPathname: string): string | null {
  const path = normalizePathname(rawPathname);
  if (path === '/san-pham/gat-mua-o-to') return '/san-pham/gat-mua';
  if (path === '/san-pham/loc-gio-dieu-hoa-o-to') return '/san-pham/loc-gio-dieu-hoa';
  if (path === '/san-pham/tay-o-kinh-o-to') return '/san-pham/tay-o-kinh';
  if (path === '/san-pham/vien-sui') return '/san-pham/vien-sui-rua-kinh';
  if (path === '/tra-theo-xe' || path.startsWith('/tra-theo-xe/')) return '/tra-cuu-xe';
  if (path === '/bao-hanh') return '/chinh-sach/bao-hanh';
  if (path === '/bao-mat') return '/chinh-sach/bao-mat';
  return null;
}

export function resolveRoute(
  rawPathname: string,
  products: Product[] = PRODUCTS,
  extraArticles: Article[] = INITIAL_NEWS,
  knowledgeList: Article[] = ARTICLES,
  campaigns: CampaignLandingPage[] = INITIAL_CAMPAIGNS
): ResolvedRoute {
  const path = normalizePathname(rawPathname);

  if (path === '/') return { page: 'home', statusCode: 200 };
  if (path === '/kham-xe') return { page: 'checkup', statusCode: 200 };
  if (path === '/gioi-thieu') return { page: 'about', statusCode: 200 };
  if (path === '/cong-nghe') return { page: 'technology', statusCode: 200 };
  if (path === '/cau-chuyen') return { page: 'stories', statusCode: 200 };
  if (path === '/san-pham') return { page: 'products', statusCode: 200 };
  if (path === '/tra-cuu-xe') return { page: 'compatibility', statusCode: 200 };
  if (path === '/dai-ly') return { page: 'dealers', statusCode: 200 };
  if (path === '/ho-tro') return { page: 'support', statusCode: 200 };
  if (path === '/kien-thuc') return { page: 'articles', statusCode: 200 };
  if (path === '/tin-tuc') return { page: 'news', statusCode: 200 };
  if (path === '/lien-he') return { page: 'contact', statusCode: 200 };
  if (path === '/admin' || path.startsWith('/admin/')) return { page: 'admin', statusCode: 200 };

  if (path.startsWith('/chien-dich/')) {
    const slug = path.slice('/chien-dich/'.length);
    const campaign = campaigns.find((c) => c.slug === slug);
    if (campaign) return { page: 'campaign', campaign, statusCode: 200 };
  }

  if (path.startsWith('/cau-chuyen/')) {
    const story = getStoryBySlug(path.slice('/cau-chuyen/'.length));
    if (story) return { page: 'story', story, statusCode: 200 };
  }

  if (path.startsWith('/san-pham/')) {
    const slug = path.slice('/san-pham/'.length);
    const product =
      getProductBySlug(slug, products) ||
      findBrandProductBySlug(slug, [...products, ...INITIAL_BRAND_PRODUCTS]);
    if (product) return { page: 'product-detail', product, statusCode: 200 };
  }

  if (path.startsWith('/kien-thuc/')) {
    const slug = path.slice('/kien-thuc/'.length);
    const article =
      knowledgeList.find((a) => a.slug === slug) ||
      getArticleBySlug(slug) ||
      extraArticles.find((a) => a.slug === slug);
    if (article) return { page: 'article', article, statusCode: 200 };
  }

  if (path.startsWith('/tin-tuc/')) {
    const slug = path.slice('/tin-tuc/'.length);
    const story =
      extraArticles.find((a) => a.slug === slug) ||
      knowledgeList.find((a) => a.slug === slug) ||
      getArticleBySlug(slug);
    if (story) return { page: 'news-detail', article: story, statusCode: 200 };
  }

  if (path.startsWith('/chinh-sach/')) {
    const slug = path.slice('/chinh-sach/'.length) as PolicyDocument['slug'];
    const policy = POLICY_DOCUMENTS[slug];
    if (policy) return { page: 'policy', policy, statusCode: 200 };
  }

  return { page: 'not-found', statusCode: 404 };
}

export function getDistributionChannels(): DistributionChannel[] {
  return config.KENH_PHAN_PHOI || [];
}

/** Kênh đã có đường dẫn thật (kênh trực tuyến chưa điền url thì không hiện cho khách). */
export function getReadyChannels(): DistributionChannel[] {
  return getDistributionChannels().filter((c) => c.loai === 'internal' || hasExternalUrl(c.url));
}

export function hasExternalUrl(url: string | undefined | null): boolean {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}

export function buildUtmUrl(rawUrl: string, campaign: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (!/^https?:\/\//i.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (!parsed.searchParams.has('utm_source')) {
      parsed.searchParams.set('utm_source', 'website');
    }
    if (!parsed.searchParams.has('utm_medium')) {
      parsed.searchParams.set('utm_medium', 'referral');
    }
    if (!parsed.searchParams.has('utm_campaign')) {
      parsed.searchParams.set('utm_campaign', campaign || 'vinalauto');
    }
    return parsed.toString();
  } catch {
    return trimmed;
  }
}

export function validateVietnamPhone(rawPhone: string): boolean {
  const cleaned = rawPhone.replace(/[\s.\-()]/g, '');
  return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(cleaned) || /^(0|\+84)2\d{9}$/.test(cleaned);
}

export interface LeadFormInput {
  fullName: string;
  phone: string;
  province: string;
  message: string;
  consent: boolean;
  website?: string;
}

export interface LeadFormErrors {
  fullName?: string;
  phone?: string;
  province?: string;
  message?: string;
  consent?: string;
}

export function validateLeadForm(input: LeadFormInput): LeadFormErrors {
  const errors: LeadFormErrors = {};

  const fullName = input.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Vui lòng nhập họ và tên.';
  } else if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = 'Họ và tên cần từ 2 đến 100 ký tự.';
  }

  const phone = input.phone.trim();
  if (!phone) {
    errors.phone = 'Vui lòng nhập số điện thoại.';
  } else if (!validateVietnamPhone(phone)) {
    errors.phone = 'Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0964277628).';
  }

  const province = input.province.trim();
  if (!province) {
    errors.province = 'Vui lòng chọn tỉnh / thành phố.';
  }

  const message = input.message.trim();
  if (!message) {
    errors.message = 'Vui lòng nhập nội dung cần trao đổi.';
  } else if (message.length < 10) {
    errors.message = 'Vui lòng nhập ít nhất 10 ký tự để VINAL AUTO hỗ trợ chính xác hơn.';
  } else if (message.length > 2000) {
    errors.message = 'Nội dung không vượt quá 2.000 ký tự.';
  }

  if (!input.consent) {
    errors.consent = 'Vui lòng đánh dấu đồng ý để VINAL AUTO liên hệ với bạn.';
  }

  return errors;
}

function buildOrganizationSchema(origin: string): Record<string, unknown> {
  const dn = config.DOANH_NGHIEP;
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: dn.ten_thuong_mai,
    alternateName: dn.ten_thuong_hieu,
    url: origin,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+84-${config.HOTLINE_RAW.replace(/^0/, '')}`,
        contactType: 'customer service',
        areaServed: 'VN',
        availableLanguage: ['Vietnamese'],
      },
    ],
  };

  if (!isPlaceholderValue(dn.ten_cong_ty)) {
    schema.legalName = dn.ten_cong_ty;
  }
  if (!isPlaceholderValue(dn.dia_chi)) {
    schema.address = {
      '@type': 'PostalAddress',
      streetAddress: dn.dia_chi,
      addressCountry: 'VN',
    };
  }
  if (hasExternalUrl(config.GOOGLE_MAPS_URL)) {
    schema.location = {
      '@type': 'Place',
      name: dn.ten_thuong_mai,
      hasMap: config.GOOGLE_MAPS_URL.trim(),
      ...(schema.address ? { address: schema.address } : {}),
    };
  }
  if (!isPlaceholderValue(dn.email)) {
    schema.email = dn.email;
  }
  if (!isPlaceholderValue(dn.ma_so_thue)) {
    schema.taxID = dn.ma_so_thue;
  }
  if (!isPlaceholderValue(dn.nam_thanh_lap)) {
    schema.foundingDate = dn.nam_thanh_lap;
  }
  if (hasRealImage(IMAGES.brand.logo)) {
    schema.logo = new URL(IMAGES.brand.logo.src, origin).toString();
  }
  const sameAs = getDistributionChannels()
    .filter((c) => c.loai === 'online' && hasExternalUrl(c.url))
    .map((c) => c.url.trim());
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

function buildBreadcrumbSchema(origin: string, items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.path ? { item: `${origin}${item.path === '/' ? '' : item.path}` } : {}),
    })),
  };
}

function resolveOgJpgUrl(origin: string, slug?: string): string {
  const path =
    (slug && config.OG_IMAGES[slug]) || config.OG_IMAGES.default || '/og/trang-chu.jpg';
  return new URL(path, origin).toString();
}

export interface SeoOverrideItem {
  title?: string;
  description?: string;
  robots?: string;
}

export interface RouteSeoOptions {
  extraArticles?: Article[];
  knowledgeList?: Article[];
  campaigns?: CampaignLandingPage[];
  seoOverrides?: Record<string, SeoOverrideItem>;
}

function buildWebSiteSchema(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${config.DOANH_NGHIEP.ten_thuong_mai} – ${config.DOANH_NGHIEP.ten_thuong_hieu}`,
    alternateName: config.DOANH_NGHIEP.ten_thuong_hieu,
    url: origin,
    inLanguage: 'vi-VN',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${origin}/san-pham?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildSitemapXml(
  products: Product[] = PRODUCTS,
  campaigns: CampaignLandingPage[] = INITIAL_CAMPAIGNS
): string {
  const origin = getCanonicalOrigin();
  const seenLocs = new Set<string>();
  const urls: { loc: string; changefreq: string; priority: string }[] = [
    { loc: `${origin}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${origin}/kham-xe`, changefreq: 'monthly', priority: '0.9' },
    { loc: `${origin}/gioi-thieu`, changefreq: 'monthly', priority: '0.9' },
    { loc: `${origin}/cong-nghe`, changefreq: 'monthly', priority: '0.9' },
    { loc: `${origin}/san-pham`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${origin}/tra-cuu-xe`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${origin}/dai-ly`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${origin}/ho-tro`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${origin}/tin-tuc`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${origin}/lien-he`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${origin}/chinh-sach/bao-hanh`, changefreq: 'yearly', priority: '0.5' },
    { loc: `${origin}/chinh-sach/doi-tra`, changefreq: 'yearly', priority: '0.5' },
    { loc: `${origin}/chinh-sach/van-chuyen`, changefreq: 'yearly', priority: '0.5' },
    { loc: `${origin}/chinh-sach/bao-mat`, changefreq: 'yearly', priority: '0.5' },
    { loc: `${origin}/chinh-sach/khieu-nai`, changefreq: 'yearly', priority: '0.5' },
    { loc: `${origin}/kien-thuc`, changefreq: 'weekly', priority: '0.7' },
    { loc: `${origin}/cau-chuyen`, changefreq: 'monthly', priority: '0.8' },
    ...TRANG_CAU_CHUYEN.map((s) => ({
      loc: `${origin}/cau-chuyen/${s.slug}`,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    ...campaigns
      .filter((c) => c.active)
      .map((c) => ({
        loc: `${origin}/chien-dich/${c.slug}`,
        changefreq: 'weekly',
        priority: '0.8',
      })),
    ...ARTICLES.map((a) => ({
      loc: `${origin}/kien-thuc/${a.slug}`,
      changefreq: 'monthly',
      priority: '0.7',
    })),
    ...INITIAL_NEWS.map((n) => ({
      loc: `${origin}/tin-tuc/${n.slug}`,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  ];

  for (const product of [...products, ...INITIAL_BRAND_PRODUCTS]) {
    urls.push({
      loc: `${origin}/san-pham/${product.slug}`,
      changefreq: 'weekly',
      priority: '0.9',
    });
  }

  const deduped = urls.filter((u) => {
    if (seenLocs.has(u.loc)) return false;
    seenLocs.add(u.loc);
    return true;
  });

  const body = deduped
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function buildRobotsTxt(): string {
  const origin = getCanonicalOrigin();
  return `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\n\nSitemap: ${origin}/sitemap.xml\n`;
}

export function getRouteSeo(
  rawPathname: string,
  products: Product[] = PRODUCTS,
  options: RouteSeoOptions = {}
): RouteSeoData {
  const origin = getCanonicalOrigin();
  const path = normalizePathname(rawPathname);
  const resolved = resolveRoute(
    path,
    products,
    options.extraArticles || INITIAL_NEWS,
    options.knowledgeList || ARTICLES,
    options.campaigns || INITIAL_CAMPAIGNS
  );
  const defaultOgImage = resolveOgJpgUrl(origin);

  const applyOverride = (base: RouteSeoData): RouteSeoData => {
    const ov = options.seoOverrides?.[path];
    if (!ov) return base;
    return {
      ...base,
      title: ov.title?.trim() ? ov.title.trim() : base.title,
      description: ov.description?.trim() ? ov.description.trim() : base.description,
      robots: ov.robots?.trim() ? ov.robots.trim() : base.robots,
    };
  };

  switch (resolved.page) {
    case 'home': {
      const breadcrumbs: BreadcrumbItem[] = [{ label: 'Trang chủ', path: '/' }];
      return applyOverride({
        title: 'VINALSTAR: gạt mưa, lọc gió, tẩy ố kính ô tô | VINAL AUTO',
        description:
          'Gạt mưa kêu rít, kính lóa ban đêm, điều hòa có mùi? Tìm nguyên nhân và cách xử lý với gạt mưa, lọc gió điều hòa, kem tẩy ố kính và viên sủi VINALSTAR.',
        canonicalUrl: `${origin}/`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildOrganizationSchema(origin), buildWebSiteSchema(origin)],
      });
    }

    case 'checkup': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Khám xe', path: '/kham-xe' },
      ];
      return applyOverride({
        title: 'Khám xe trong một phút: gạt mưa, kính lái, lọc gió | VINALSTAR',
        description:
          'Gạt mưa kêu rít, đèn loang trên kính, điều hòa có mùi, vòi phun nước im? Chọn dấu hiệu để biết việc nên làm trước, làm sau và cách tự kiểm tra tại nhà.',
        canonicalUrl: `${origin}/kham-xe`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'about': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Về VINALSTAR', path: '/gioi-thieu' },
      ];
      return applyOverride({
        title: 'Về VINALSTAR | Công ty TNHH VINAL (VINAL AUTO)',
        description:
          'Vì sao VINALSTAR chọn làm bốn món nhỏ trên xe, cách làm việc, thông tin Công ty TNHH VINAL tại Hà Nội và logo, ảnh sản phẩm cho đối tác.',
        canonicalUrl: `${origin}/gioi-thieu`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [
          buildOrganizationSchema(origin),
          buildBreadcrumbSchema(origin, breadcrumbs),
        ],
      });
    }

    case 'technology': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Công nghệ vật liệu', path: '/cong-nghe' },
      ];
      return applyOverride({
        title: 'Trung Tâm Kỹ Thuật & Công Nghệ Vật Liệu | VINALSTAR',
        description:
          'Khám phá 6 nền tảng vật liệu VINALSTAR: Graphite Nano, Thép đàn hồi 14 mm, Thép SK5, Lọc composite F6, Than hoạt tính Iodine 800 và Cerium Dioxide.',
        canonicalUrl: `${origin}/cong-nghe`,
        ogType: 'website',
        ogImage: resolveOgJpgUrl(origin, 'gat-mua'),
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'stories': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Câu chuyện', path: '/cau-chuyen' },
      ];
      return applyOverride({
        title: 'Câu chuyện trên đường | VINALSTAR',
        description:
          'Mùi lạ trong xe, gạt mưa kêu rít, kính lóa ban đêm: những chuyện nhỏ ai lái xe cũng từng gặp, vì sao xảy ra và cách VINALSTAR giải quyết.',
        canonicalUrl: `${origin}/cau-chuyen`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'story': {
      const { story } = resolved;
      const productGroup = Object.keys(config.OG_IMAGES).find(
        (key) => key !== 'default' && story.san_pham?.startsWith(key)
      );
      const ogImage = resolveOgJpgUrl(origin, productGroup);
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Câu chuyện', path: '/cau-chuyen' },
        { label: story.tieu_de, path: `/cau-chuyen/${story.slug}` },
      ];
      return applyOverride({
        title: `${story.tieu_de} | Câu chuyện VINALSTAR`,
        description: `${story.nhom}: ${story.tom_tat}`,
        canonicalUrl: `${origin}/cau-chuyen/${story.slug}`,
        ogType: 'website',
        ogImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [
          buildBreadcrumbSchema(origin, breadcrumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: story.tieu_de,
            description: story.tom_tat,
            image: new URL(story.anh.src, origin).toString(),
            inLanguage: 'vi-VN',
            mainEntityOfPage: `${origin}/cau-chuyen/${story.slug}`,
            author: { '@type': 'Organization', name: config.DOANH_NGHIEP.ten_thuong_hieu },
            publisher: { '@type': 'Organization', name: config.DOANH_NGHIEP.ten_cong_ty },
          },
        ],
      });
    }

    case 'compatibility': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Tra cứu tương thích theo xe', path: '/tra-cuu-xe' },
      ];
      return applyOverride({
        title: 'Tra Cứu Tương Thích Theo Xe – Gạt Mưa & Lọc Gió | VINALSTAR',
        description:
          'Công cụ tra cứu cỡ gạt mưa (14"–26"), kiểu móc nối và mã lọc gió điều hòa VINALSTAR tương thích đã xác minh theo Hãng xe, Dòng xe, Đời xe và Phiên bản.',
        canonicalUrl: `${origin}/tra-cuu-xe`,
        ogType: 'website',
        ogImage: resolveOgJpgUrl(origin, 'gat-mua'),
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'dealers': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Điểm bán và đại lý', path: '/dai-ly' },
      ];
      return applyOverride({
        title: 'Tìm Đại Lý, Kênh Phân Phối Chính Hãng & Đăng Ký Hợp Tác | VINALSTAR',
        description:
          'Tra cứu trụ sở VINAL AUTO Hà Nội, kênh phân phối chính hãng Shopee/TikTok Shop và đăng ký hợp tác đại lý, gara, nhà phân phối toàn quốc.',
        canonicalUrl: `${origin}/dai-ly`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildOrganizationSchema(origin), buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'support': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Hỗ trợ và bảo hành', path: '/ho-tro' },
      ];
      return applyOverride({
        title: 'Trung Tâm Hỗ Trợ Sản Phẩm & Thông Tin Bảo Hành | VINALSTAR',
        description:
          'Hướng dẫn xử lý sự cố gạt mưa, lọc gió điều hòa, tẩy ố kính, tra cứu điều kiện bảo hành và đổi trả chính hãng từ Công ty TNHH VINAL.',
        canonicalUrl: `${origin}/ho-tro`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [
          buildBreadcrumbSchema(origin, breadcrumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Sản phẩm VINALSTAR được bảo hành và đổi trả như thế nào?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sản phẩm phụ kiện VINALSTAR do Công ty TNHH VINAL phân phối được hỗ trợ đổi trả theo chính sách công bố khi phát sinh lỗi sản xuất, giao nhầm kích thước hoặc bao bì hư hại lúc nhận hàng.',
                },
              },
              {
                '@type': 'Question',
                name: 'Làm sao chọn đúng kích thước gạt mưa hoặc lọc gió điều hòa theo xe?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Quý khách gọi Hotline 0964 277 628, cung cấp tên xe và đời xe để kỹ thuật viên đối chiếu đúng chuẩn lắp đặt.',
                },
              },
              {
                '@type': 'Question',
                name: 'Dùng dung dịch tẩy ố kính Cerium Dioxide cần lưu ý an toàn gì?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Chỉ dùng trên bề mặt kính lái và kính cửa sổ thông thường, thao tác nơi râm mát khi kính nguội. Không dùng trên kính phủ lớp chống chói, kính dán phim mặt ngoài, bề mặt sơn hoặc chi tiết nhựa.',
                },
              },
            ],
          },
        ],
      });
    }

    case 'campaign': {
      const { campaign } = resolved;
      const campaignPath = `/chien-dich/${campaign.slug}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Tự chăm xe', path: '/kien-thuc' },
        { label: campaign.title, path: campaignPath },
      ];
      return applyOverride({
        title: `${campaign.title} | Chiến dịch VINALSTAR`,
        description: campaign.subtitle,
        canonicalUrl: `${origin}${campaignPath}`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'admin': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Quản trị hệ thống', path: '/admin' },
      ];
      return {
        title: 'VINALSTAR Brand Hub – Quản trị hệ thống',
        description: 'Khu vực quản trị nội dung, dữ liệu sản phẩm, đại lý và yêu cầu khách hàng nội bộ.',
        canonicalUrl: `${origin}/admin`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'noindex, nofollow',
        breadcrumbs,
        jsonLdBlocks: [],
      };
    }

    case 'news': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Tin tức', path: '/tin-tuc' },
      ];
      return applyOverride({
        title: 'Tin Tức & Câu Chuyện Thương Hiệu | VINALSTAR',
        description:
          'Cập nhật thông báo sản phẩm mới, chuẩn hóa dữ liệu kỹ thuật và tin tức chính thức từ thương hiệu VINALSTAR.',
        canonicalUrl: `${origin}/tin-tuc`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'news-detail': {
      const { article } = resolved;
      const storyUrl = `${origin}/tin-tuc/${article.slug}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Tin tức', path: '/tin-tuc' },
        { label: article.tieu_de, path: `/tin-tuc/${article.slug}` },
      ];
      return applyOverride({
        title: `${article.tieu_de} | VINALSTAR`,
        description: article.tom_tat,
        canonicalUrl: storyUrl,
        ogType: 'website',
        ogImage: resolveOgJpgUrl(origin, article.san_pham),
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [
          buildBreadcrumbSchema(origin, breadcrumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            headline: article.tieu_de,
            description: article.tom_tat,
            datePublished: article.ngay,
            dateModified: article.ngay,
            mainEntityOfPage: storyUrl,
            author: { '@type': 'Organization', name: 'VINALSTAR', url: origin },
            publisher: { '@type': 'Organization', name: config.DOANH_NGHIEP.ten_thuong_mai },
          },
        ],
      });
    }

    case 'products': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Sản phẩm', path: '/san-pham' },
      ];
      return applyOverride({
        title: 'Sản phẩm và dịch vụ VINALSTAR – Gạt mưa, Lọc gió điều hòa & Chăm sóc kính',
        description:
          'Khám phá, lọc theo vật liệu và so sánh hệ sinh thái sản phẩm VINALSTAR: gạt mưa AeroGlide & THREE-GLIDE, lọc gió điều hòa, kem tẩy ố kính VN-TOK và viên sủi rửa kính.',
        canonicalUrl: `${origin}/san-pham`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'product-detail': {
      const { product } = resolved;
      const productPath = `/san-pham/${product.slug}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Sản phẩm', path: '/san-pham' },
        { label: product.ten_nhom, path: productPath },
      ];
      const productOgImage = resolveOgJpgUrl(origin, product.slug);
      const productImages = (product.bo_anh || [])
        .filter((img) => hasRealImage(img))
        .map((img) => new URL(img.src, origin).toString());

      // Schema Product chuẩn SEO (không có offers / giá bán)
      const productSchema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.ten_dong,
        description: product.mo_ta_ngan,
        image: productImages.length > 0 ? productImages : [productOgImage],
        brand: {
          '@type': 'Brand',
          name: config.DOANH_NGHIEP.ten_thuong_hieu,
        },
        url: `${origin}${productPath}`,
      };
      if (!isPlaceholderValue(product.ma)) {
        productSchema.sku = product.ma;
      }

      const jsonLdBlocks: Record<string, unknown>[] = [
        buildBreadcrumbSchema(origin, breadcrumbs),
        productSchema,
      ];

      if (product.hoi_dap && product.hoi_dap.length > 0) {
        jsonLdBlocks.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: product.hoi_dap.map((faq) => ({
            '@type': 'Question',
            name: faq.hoi,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.dap,
            },
          })),
        });
      }

      return applyOverride({
        title: `${product.ten_dong} – Thông số kỹ thuật | VINAL AUTO`,
        description: product.mo_ta_ngan,
        canonicalUrl: `${origin}${productPath}`,
        ogType: 'website',
        ogImage: productOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks,
      });
    }

    case 'articles': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Tự chăm xe', path: '/kien-thuc' },
      ];
      return applyOverride({
        title: 'Trung Tâm Kiến Thức Chăm Sóc Xe Ô Tô | VINALSTAR',
        description:
          'Hướng dẫn bảo dưỡng định kỳ, chọn cỡ gạt mưa, thay lọc gió điều hòa, chăm sóc kính lái và bài viết kỹ thuật chuyên sâu từ VINALSTAR.',
        canonicalUrl: `${origin}/kien-thuc`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'article': {
      const { article } = resolved;
      const articleUrl = `${origin}/kien-thuc/${article.slug}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Tự chăm xe', path: '/kien-thuc' },
        { label: article.tieu_de, path: `/kien-thuc/${article.slug}` },
      ];
      const articleOgImage = resolveOgJpgUrl(origin, article.san_pham);
      return applyOverride({
        title: `${article.tieu_de} | VINAL AUTO`,
        description: article.tom_tat,
        canonicalUrl: articleUrl,
        ogType: 'website',
        ogImage: articleOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [
          buildBreadcrumbSchema(origin, breadcrumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.tieu_de,
            description: article.tom_tat,
            datePublished: article.ngay,
            dateModified: article.ngay,
            image: [new URL(article.anh.src, origin).toString(), articleOgImage],
            mainEntityOfPage: articleUrl,
            author: { '@type': 'Organization', name: config.DOANH_NGHIEP.ten_thuong_mai, url: origin },
            publisher: { '@type': 'Organization', name: config.DOANH_NGHIEP.ten_thuong_mai },
          },
        ],
      });
    }

    case 'contact': {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Liên hệ', path: '/lien-he' },
      ];
      return applyOverride({
        title: `Liên hệ VINALSTAR – Hotline ${config.HOTLINE_DISPLAY}`,
        description: `Liên hệ tư vấn sản phẩm, hỗ trợ kỹ thuật, bảo hành và hợp tác đại lý VINALSTAR qua Hotline ${config.HOTLINE_DISPLAY}.`,
        canonicalUrl: `${origin}/lien-he`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'policy': {
      const { policy } = resolved;
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: policy.title, path: `/chinh-sach/${policy.slug}` },
      ];
      return applyOverride({
        title: `${policy.title} – VINAL AUTO`,
        description: policy.summary,
        canonicalUrl: `${origin}/chinh-sach/${policy.slug}`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'index, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      });
    }

    case 'not-found':
    default: {
      const breadcrumbs: BreadcrumbItem[] = [
        { label: 'Trang chủ', path: '/' },
        { label: 'Không tìm thấy trang' },
      ];
      return {
        title: 'Không tìm thấy trang (404) – VINAL AUTO',
        description: 'Trang bạn tìm kiếm không tồn tại trên website VINAL AUTO.',
        canonicalUrl: `${origin}/`,
        ogType: 'website',
        ogImage: defaultOgImage,
        robots: 'noindex, follow',
        breadcrumbs,
        jsonLdBlocks: [buildBreadcrumbSchema(origin, breadcrumbs)],
      };
    }
  }
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function buildHeadHtml(seo: RouteSeoData): string {
  const tags: string[] = [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta property="og:locale" content="vi_VN" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:site_name" content="VINAL AUTO – VINALSTAR" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
  ];

  if (config.GOOGLE_SITE_VERIFICATION.trim()) {
    tags.push(
      `<meta name="google-site-verification" content="${escapeHtmlAttr(config.GOOGLE_SITE_VERIFICATION.trim())}" />`
    );
  }

  const isHomeCanonical = /^https?:\/\/[^/]+\/?$/.test(seo.canonicalUrl);
  if (isHomeCanonical) {
    // Tải trước đúng tấm ảnh mà HomeHero dùng: bản dọc cho điện thoại, bản ngang cho máy tính
    const taiTruoc = [
      { image: IMAGES.mau.gatTachDoc, media: '(max-width: 767px)' },
      { image: IMAGES.mau.gatTach, media: '(min-width: 768px)' },
    ];
    for (const { image, media } of taiTruoc) {
      if (!hasRealImage(image)) continue;
      const srcSetAttr = image.srcSet
        ? ` imagesrcset="${escapeHtmlAttr(image.srcSet)}" imagesizes="100vw"`
        : '';
      tags.push(
        `<link rel="preload" as="image" href="${escapeHtmlAttr(image.src)}"${srcSetAttr} media="${media}" fetchpriority="high" />`
      );
    }
  }

  for (const block of seo.jsonLdBlocks) {
    tags.push(
      `<script type="application/ld+json" data-vinal-ld="true">${safeJsonLd(block)}</script>`
    );
  }

  return tags.join('\n    ');
}

export { hasRealText };
