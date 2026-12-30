import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ARTICLES } from '../data/articles';
import { INITIAL_CAMPAIGNS } from '../data/platformData';
import { PRODUCTS } from '../data/products';
import { getMapsEmbedUrl, getZaloUrl } from './contactLinks';
import {
  buildRobotsTxt,
  buildSitemapXml,
  buildUtmUrl,
  getRouteSeo,
  resolveRedirect,
  resolveRoute,
  validateVietnamPhone,
} from './siteLogic';

describe('siteLogic — định tuyến & SEO công ty VINAL AUTO', () => {
  it('định tuyến đủ các trang nền tảng Brand Hub, sản phẩm, khách hàng và chính sách', () => {
    assert.equal(resolveRoute('/').page, 'home');
    assert.equal(resolveRoute('/gioi-thieu').page, 'about');
    assert.equal(resolveRoute('/san-pham').page, 'products');
    assert.equal(resolveRoute('/san-pham/gat-mua').page, 'product-detail');
    assert.equal(resolveRoute('/san-pham/loc-gio-dieu-hoa').page, 'product-detail');
    assert.equal(resolveRoute('/san-pham/tay-o-kinh').page, 'product-detail');
    assert.equal(resolveRoute('/cong-nghe').page, 'technology');
    assert.equal(resolveRoute('/cau-chuyen').page, 'stories');
    assert.equal(resolveRoute('/kham-xe').page, 'checkup');
    assert.equal(resolveRoute('/cau-chuyen/mui-la-tren-xe-moi-sang').page, 'story');
    assert.equal(resolveRoute('/cau-chuyen/khong-co').page, 'not-found');
    assert.equal(resolveRoute('/tra-cuu-xe').page, 'compatibility');
    assert.equal(resolveRoute('/dai-ly').page, 'dealers');
    assert.equal(resolveRoute('/ho-tro').page, 'support');
    assert.equal(resolveRoute(`/chien-dich/${INITIAL_CAMPAIGNS[0].slug}`).page, 'campaign');
    assert.equal(resolveRoute('/admin').page, 'admin');
    assert.equal(resolveRoute('/lien-he').page, 'contact');
    assert.equal(resolveRoute('/chinh-sach/bao-hanh').page, 'policy');
    assert.equal(resolveRoute('/chinh-sach/doi-tra').page, 'policy');
    assert.equal(resolveRoute('/chinh-sach/van-chuyen').page, 'policy');
    assert.equal(resolveRoute('/chinh-sach/bao-mat').page, 'policy');
  });

  it('chuyển hướng 301 sạch từ các URL tra cứu và slug cũ', () => {
    assert.equal(resolveRedirect('/san-pham/gat-mua-o-to'), '/san-pham/gat-mua');
    assert.equal(resolveRedirect('/san-pham/loc-gio-dieu-hoa-o-to'), '/san-pham/loc-gio-dieu-hoa');
    assert.equal(resolveRedirect('/san-pham/tay-o-kinh-o-to'), '/san-pham/tay-o-kinh');
    assert.equal(resolveRedirect('/tra-theo-xe'), '/tra-cuu-xe');
    assert.equal(resolveRedirect('/tra-theo-xe/toyota-vios-2019-2024'), '/tra-cuu-xe');
    assert.equal(resolveRedirect('/dai-ly'), null);
    assert.equal(resolveRedirect('/bao-hanh'), '/chinh-sach/bao-hanh');
  });

  it('SEO gắn Organization/WebSite cho Trang chủ, FAQPage cho Hỗ trợ, noindex cho Admin và Product không có giá', () => {
    const homeSeo = getRouteSeo('/');
    assert.ok(homeSeo.jsonLdBlocks.some((b) => b['@type'] === 'Organization'));
    assert.ok(homeSeo.jsonLdBlocks.some((b) => b['@type'] === 'WebSite'));

    const aboutSeo = getRouteSeo('/gioi-thieu');
    assert.ok(aboutSeo.jsonLdBlocks.some((b) => b['@type'] === 'Organization'));
    assert.ok(aboutSeo.jsonLdBlocks.some((b) => b['@type'] === 'BreadcrumbList'));

    const supportSeo = getRouteSeo('/ho-tro');
    assert.ok(supportSeo.jsonLdBlocks.some((b) => b['@type'] === 'FAQPage'));

    const adminSeo = getRouteSeo('/admin');
    assert.equal(adminSeo.robots, 'noindex, nofollow');

    const productSeo = getRouteSeo('/san-pham/tay-o-kinh');
    const productLd = productSeo.jsonLdBlocks.find((b) => b['@type'] === 'Product');
    assert.ok(productLd);
    assert.equal('offers' in productLd, false);
    assert.equal('price' in productLd, false);

    const sitemap = buildSitemapXml();
    assert.ok(sitemap.includes('/gioi-thieu'));
    assert.ok(sitemap.includes('/san-pham/gat-mua'));
    assert.ok(sitemap.includes('/tra-cuu-xe'));
    assert.ok(sitemap.includes('/dai-ly'));
    assert.ok(sitemap.includes('/ho-tro'));
    assert.ok(sitemap.includes(`/chien-dich/${INITIAL_CAMPAIGNS[0].slug}`));
    assert.ok(!sitemap.includes('/tra-theo-xe'));
    assert.ok(!sitemap.includes('/admin'));

    const robots = buildRobotsTxt();
    assert.ok(robots.includes('Disallow: /admin'));
  });

  it('SEO overrides từ Admin ghi đè chính xác title và description', () => {
    const custom = getRouteSeo('/san-pham', PRODUCTS, {
      seoOverrides: {
        '/san-pham': {
          title: 'Danh mục Sản phẩm VINALSTAR — Tùy chỉnh SEO',
          description: 'Mô tả SEO động từ hệ thống quản trị VINALSTAR.',
        },
      },
    });
    assert.equal(custom.title, 'Danh mục Sản phẩm VINALSTAR — Tùy chỉnh SEO');
    assert.equal(custom.description, 'Mô tả SEO động từ hệ thống quản trị VINALSTAR.');
  });

  it('trang Kiến thức và từng bài viết mở được, có trong sitemap và có dữ liệu Article', () => {
    assert.equal(resolveRoute('/kien-thuc').page, 'articles');
    assert.equal(resolveRedirect('/kien-thuc'), null);
    assert.equal(resolveRoute('/kien-thuc/khong-co-bai-nay').page, 'not-found');
    const sitemap = buildSitemapXml();
    for (const article of ARTICLES) {
      const path = `/kien-thuc/${article.slug}`;
      assert.equal(resolveRoute(path).page, 'article');
      assert.ok(sitemap.includes(path));
      assert.ok(getRouteSeo(path).jsonLdBlocks.some((b) => b['@type'] === 'Article'));
    }
  });

  it('nút Zalo chỉ hiện khi số điện thoại hợp lệ', () => {
    assert.equal(getZaloUrl(''), '');
    assert.equal(getZaloUrl('123'), '');
    assert.equal(getZaloUrl('0912 345 678'), 'https://zalo.me/0912345678');
    assert.equal(getZaloUrl('+84912345678'), 'https://zalo.me/0912345678');
    assert.equal(getMapsEmbedUrl(''), '');
    assert.equal(getMapsEmbedUrl('abc'), '');
    assert.ok(getMapsEmbedUrl('21.0425448, 105.9274345').includes('21.0425448%2C105.9274345'));
  });

  it('buildUtmUrl và kiểm tra số điện thoại Việt Nam hoạt động chuẩn', () => {
    const url = buildUtmUrl('https://shopee.vn/vinalstar', 'trang_chu');
    assert.ok(url.includes('utm_source=website'));
    assert.ok(url.includes('utm_campaign=trang_chu'));
    assert.equal(validateVietnamPhone('0964 277 628'), true);
    assert.equal(validateVietnamPhone('12345'), false);
  });
});
