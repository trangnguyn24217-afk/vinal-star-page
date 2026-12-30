import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PRODUCTS } from '../data/products';
import {
  getProductBySlug,
  getProductHotspots,
  getProductPath,
  getProductSpecs,
  getReadyDocuments,
  getRelatedProducts,
  getVisibleHotspots,
  getVisibleSpecs,
  shouldShowVerificationBlock,
} from './catalogueLogic';

describe('catalogueLogic — danh mục sản phẩm tĩnh VINALSTAR', () => {
  it('có đủ 4 dòng sản phẩm với URL rõ ràng', () => {
    assert.deepEqual(
      PRODUCTS.map((p) => p.slug),
      ['gat-mua', 'loc-gio-dieu-hoa', 'tay-o-kinh', 'vien-sui-rua-kinh']
    );
    assert.equal(getProductPath(PRODUCTS[0]), '/san-pham/gat-mua');
    assert.equal(getProductBySlug('tay-o-kinh')?.ma, 'VN-TOK');
    assert.equal(getProductBySlug('tay-o-kinh')?.san_pham_moi, true);
  });

  it('bảng thông số kỹ thuật đủ đúng các dòng yêu cầu cho từng sản phẩm', () => {
    const wiperSpecs = getProductSpecs(getProductBySlug('gat-mua')!).map((s) => s.nhan);
    assert.equal(wiperSpecs.length, 9);
    assert.ok(wiperSpecs.some((s) => s.includes('Kiểu gạt')));
    assert.ok(wiperSpecs.some((s) => s.includes('Kích thước')));
    assert.ok(wiperSpecs.includes('Chất liệu lưỡi'));
    assert.ok(wiperSpecs.includes('Lớp phủ'));
    assert.ok(wiperSpecs.includes('Kiểu ngàm'));
    assert.ok(wiperSpecs.includes('Độ bền'));
    assert.ok(wiperSpecs.includes('Bảo hành'));
    assert.ok(wiperSpecs.includes('Xuất xứ'));

    const filterSpecs = getProductSpecs(getProductBySlug('loc-gio-dieu-hoa')!).map((s) => s.nhan);
    assert.equal(filterSpecs.length, 9);
    assert.ok(filterSpecs.some((s) => s.includes('D×R×C')));
    assert.ok(filterSpecs.includes('Vật liệu lọc'));
    assert.ok(filterSpecs.includes('Số lớp lọc'));
    assert.ok(filterSpecs.includes('Than hoạt tính'));
    assert.ok(filterSpecs.includes('Hiệu suất lọc bụi'));
    assert.ok(filterSpecs.includes('Chu kỳ thay'));

    const glassSpecs = getProductSpecs(getProductBySlug('tay-o-kinh')!).map((s) => s.nhan);
    assert.equal(glassSpecs.length, 10);
    assert.ok(glassSpecs.some((s) => s.includes('Dạng')));
    assert.ok(glassSpecs.includes('Khối lượng tịnh'));
    assert.ok(glassSpecs.includes('Thành phần chính'));
    assert.ok(glassSpecs.includes('Công dụng'));
    assert.ok(glassSpecs.includes('Bề mặt sử dụng'));
    assert.ok(glassSpecs.includes('Hạn sử dụng'));
    assert.ok(glassSpecs.includes('Xuất xứ'));
  });

  it('mỗi sản phẩm có 3-4 điểm chạm ảnh và đủ 3 tài liệu PDF', () => {
    for (const product of PRODUCTS) {
      const spots = getProductHotspots(product);
      assert.ok(spots.length >= 3 && spots.length <= 4, `${product.slug} cần 3-4 điểm chạm`);
      assert.equal(product.tai_lieu.length, 3, `${product.slug} cần 3 tài liệu PDF`);
    }
    assert.equal(getRelatedProducts('gat-mua').length, 3);
  });

  it('link trang riêng là https và không mang mã theo dõi QR', () => {
    for (const { trang_rieng } of PRODUCTS) {
      if (!trang_rieng) continue;
      assert.ok(trang_rieng.url.startsWith('https://vinalstar.store/'));
      assert.ok(!trang_rieng.url.includes('utm_'));
    }
    assert.equal(PRODUCTS.filter((p) => p.trang_rieng).length, 3);
  });

  it('khách không bao giờ nhìn thấy ô [CẦN ĐIỀN] trong thông số, điểm chạm và tài liệu', () => {
    for (const product of PRODUCTS) {
      const specs = getVisibleSpecs(product);
      assert.ok(specs.length >= 5, `${product.slug} cần ít nhất 5 dòng thông số thật`);
      assert.ok(specs.every((row) => !row.gia_tri.includes('CẦN ĐIỀN')));
      assert.ok(getVisibleHotspots(product).every((spot) => !spot.mo_ta.includes('CẦN ĐIỀN')));
      assert.ok(getReadyDocuments(product).every((doc) => doc.url.length > 0));
    }
  });

  it('Khối Kiểm chứng chỉ hiển thị khi đã điền đủ số liệu thật (không còn [CẦN ĐIỀN])', () => {
    for (const product of PRODUCTS) {
      assert.equal(shouldShowVerificationBlock(product.kiem_chung), false);
    }
    assert.equal(
      shouldShowVerificationBlock({
        tieu_de: 'Đạt 500.000 chu kỳ gạt thử nghiệm',
        doan_1: 'Thử nghiệm liên tục trên kính ướt tiêu chuẩn.',
        doan_2: 'Kiểm tra sau chu kỳ nhiệt độ môi trường.',
      }),
      true
    );
    assert.equal(
      shouldShowVerificationBlock({
        tieu_de: 'Đạt chuẩn',
        doan_1: '[CẦN ĐIỀN]',
        doan_2: 'Mô tả cách thử.',
      }),
      false
    );
  });
});
