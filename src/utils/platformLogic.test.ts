import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { INITIAL_BRAND_PRODUCTS } from '../data/brandHubStore';
import { INITIAL_DEALERS, VERIFIED_VEHICLE_FITMENTS } from '../data/platformData';
import {
  findVehicleCompatibility,
  getModelsByMake,
  getUniqueMakes,
  getVersionsByYear,
  getYearsByModel,
  searchVehiclesByKeyword,
} from './compatibilityLogic';
import { buildDealerMapEmbedUrl, filterDealers, getDealerProvinces } from './dealerLogic';
import {
  buildComparisonMatrix,
  filterCatalogProducts,
  MATERIAL_FILTERS,
} from './productCompareLogic';
import { canAccessResource, isSafePublicUrl } from './rbacLogic';

describe('compatibilityLogic — Tra cứu phụ tùng theo dòng xe (Make/Model/Year/Version)', () => {
  it('lọc phân tầng hãng xe -> dòng xe -> đời xe -> phiên bản chính xác', () => {
    const makes = getUniqueMakes(VERIFIED_VEHICLE_FITMENTS);
    assert.ok(makes.includes('Toyota'));
    assert.ok(makes.includes('Mazda'));
    assert.ok(makes.includes('VinFast'));

    const toyotaModels = getModelsByMake(VERIFIED_VEHICLE_FITMENTS, 'Toyota');
    assert.ok(toyotaModels.includes('Vios'));

    const viosYears = getYearsByModel(VERIFIED_VEHICLE_FITMENTS, 'Toyota', 'Vios');
    assert.ok(viosYears.length >= 1);

    const viosVersions = getVersionsByYear(
      VERIFIED_VEHICLE_FITMENTS,
      'Toyota',
      'Vios',
      viosYears[0]
    );
    assert.ok(viosVersions.length >= 1);

    const matches = findVehicleCompatibility(VERIFIED_VEHICLE_FITMENTS, {
      make: 'Toyota',
      model: 'Vios',
      yearRange: viosYears[0],
      version: viosVersions[0],
    });
    assert.equal(matches.length, 1);
    assert.equal(matches[0].wiperDriverInch, 24);
    assert.equal(matches[0].wiperPassengerInch, 14);
  });

  it('tìm kiếm từ khóa trả đúng dòng xe tương thích', () => {
    const matches = searchVehiclesByKeyword(VERIFIED_VEHICLE_FITMENTS, 'vf 8');
    assert.ok(matches.some((m) => m.model === 'VF 8' || m.id.includes('vf8')));
  });
});

describe('productCompareLogic — Lọc đa tầng vật liệu & So sánh thông số sản phẩm', () => {
  it('lọc sản phẩm theo vật liệu cốt lõi (Graphite Nano, Cerium Dioxide, F6)', () => {
    assert.ok(MATERIAL_FILTERS.length >= 6);
    const graphiteProducts = filterCatalogProducts(INITIAL_BRAND_PRODUCTS, {
      categorySlug: 'all',
      material: 'graphite-nano',
      query: '',
    });
    assert.ok(graphiteProducts.length >= 2);

    const ceriumProducts = filterCatalogProducts(INITIAL_BRAND_PRODUCTS, {
      categorySlug: 'all',
      material: 'cerium-dioxide',
      query: '',
    });
    assert.equal(ceriumProducts.length, 1);
    assert.equal(ceriumProducts[0].slug, 'tay-o-kinh');
  });

  it('tạo bảng so sánh thông số kỹ thuật chuẩn xác cho 2 sản phẩm', () => {
    const selected = INITIAL_BRAND_PRODUCTS.slice(0, 2);
    const matrix = buildComparisonMatrix(selected);
    assert.ok(matrix.length >= 4);
    for (const row of matrix) {
      assert.equal(row.values.length, 2);
    }
  });
});

describe('dealerLogic — Tìm kiếm đại lý & bản đồ điểm phân phối', () => {
  it('lọc đúng theo tỉnh/thành, loại hình và tạo URL nhúng bản đồ an toàn', () => {
    const provinces = getDealerProvinces(INITIAL_DEALERS);
    assert.ok(provinces.includes('Hà Nội'));

    const hanoiDealers = filterDealers(INITIAL_DEALERS, {
      province: 'Hà Nội',
      dealerType: 'all',
      query: '',
    });
    assert.ok(hanoiDealers.length >= 1);

    const mapUrl = buildDealerMapEmbedUrl(hanoiDealers[0]);
    assert.ok(mapUrl.includes('https://maps.google.com') || mapUrl.includes('https://www.google.com/maps'));
  });
});

describe('rbacLogic — Phân quyền quản trị RBAC & kiểm tra URL an toàn', () => {
  it('áp đúng quyền truy cập theo từng vai trò super_admin, content_editor, dealer_manager, analyst', () => {
    assert.equal(canAccessResource('super_admin', 'users', 'write'), true);
    assert.equal(canAccessResource('content_editor', 'articles', 'write'), true);
    assert.equal(canAccessResource('content_editor', 'users', 'read'), false);
    assert.equal(canAccessResource('dealer_manager', 'dealers', 'write'), true);
    assert.equal(canAccessResource('dealer_manager', 'seo', 'write'), false);
    assert.equal(canAccessResource('analyst', 'overview', 'read'), true);
    assert.equal(canAccessResource('analyst', 'products', 'write'), false);
  });

  it('chặn các URL độc hại và chỉ chấp nhận đường dẫn tương đối hoặc http/https hợp lệ', () => {
    assert.equal(isSafePublicUrl('/images/gat-mua/aeroglide-mat-tren.webp'), true);
    assert.equal(isSafePublicUrl('https://shopee.vn/vinalstar'), true);
    assert.equal(isSafePublicUrl('javascript:alert(1)'), false);
    assert.equal(isSafePublicUrl('data:text/html,<script>alert(1)</script>'), false);
    assert.equal(isSafePublicUrl('//evil.example.com/payload'), false);
  });
});
