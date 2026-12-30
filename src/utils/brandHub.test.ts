import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  INITIAL_BRAND_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_NEWS,
  getProductsByCategorySlug,
} from '../data/brandHubStore';
import { CORE_TECHNOLOGIES, INITIAL_DEALERS, VERIFIED_VEHICLE_FITMENTS } from '../data/platformData';
import { buildSitemapXml, getRouteSeo, resolveRedirect, resolveRoute } from './siteLogic';

describe('brandHub — 6 nền tảng VINALSTAR Brand Hub & hệ danh mục sản phẩm', () => {
  it('định tuyến đầy đủ Công nghệ, Tin tức, Tra cứu xe, Đại lý, Hỗ trợ và 6 trang chi tiết sản phẩm', () => {
    assert.equal(resolveRoute('/cong-nghe').page, 'technology');
    assert.equal(resolveRoute('/tin-tuc').page, 'news');
    assert.equal(resolveRoute('/tra-cuu-xe').page, 'compatibility');
    assert.equal(resolveRoute('/dai-ly').page, 'dealers');
    assert.equal(resolveRoute('/ho-tro').page, 'support');
    assert.equal(
      resolveRoute(`/tin-tuc/${INITIAL_NEWS[0].slug}`).page,
      'news-detail'
    );

    for (const prod of INITIAL_BRAND_PRODUCTS) {
      const res = resolveRoute(`/san-pham/${prod.slug}`);
      assert.equal(res.page, 'product-detail', `Route /san-pham/${prod.slug} phải mở được`);
    }
  });

  it('hệ phân loại 6 danh mục và 6 công nghệ cốt lõi được chuẩn hóa đầy đủ', () => {
    assert.equal(INITIAL_CATEGORIES.length, 6);
    assert.equal(CORE_TECHNOLOGIES.length, 6);
    assert.ok(VERIFIED_VEHICLE_FITMENTS.length >= 12);
    assert.ok(INITIAL_DEALERS.length >= 2);

    assert.equal(getProductsByCategorySlug('all').length, 6);
    assert.equal(getProductsByCategorySlug('he-thong-gat-mua').length, 2);
    assert.equal(getProductsByCategorySlug('cham-soc-kinh-lai').length, 2);
    assert.equal(getProductsByCategorySlug('loc-khi-noi-that').length, 2);
    assert.equal(getProductsByCategorySlug('cham-soc-be-mat').length, 1);
    assert.equal(getProductsByCategorySlug('cham-soc-ngoai-that').length, 0);
    assert.equal(resolveRedirect('/dai-ly'), null);
  });

  it('SEO & Sitemap bao phủ chuyên trang Công nghệ, Đại lý, Tra cứu xe, Tin tức (NewsArticle) và các SKU mới', () => {
    const techSeo = getRouteSeo('/cong-nghe');
    assert.ok(techSeo.title.includes('VINALSTAR'));

    const newsDetailSeo = getRouteSeo(`/tin-tuc/${INITIAL_NEWS[0].slug}`);
    assert.ok(newsDetailSeo.jsonLdBlocks.some((b) => b['@type'] === 'NewsArticle'));

    const sitemap = buildSitemapXml();
    assert.ok(sitemap.includes('/cong-nghe'));
    assert.ok(sitemap.includes('/tin-tuc'));
    assert.ok(sitemap.includes('/dai-ly'));
    assert.ok(sitemap.includes('/tra-cuu-xe'));
    assert.ok(sitemap.includes('/san-pham/gat-mua-aeroglide'));
    assert.ok(sitemap.includes('/san-pham/gat-mua-three-glide'));
  });
});
