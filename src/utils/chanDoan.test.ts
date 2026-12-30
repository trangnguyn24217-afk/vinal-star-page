import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { INITIAL_BRAND_PRODUCTS } from '../data/brandHubStore';
import { CHON_MUA } from '../data/chon-mua';
import { DAU_HIEU, chanDoan, docDauHieu, soanLoiNhan } from './chanDoan';

const slugs = (ids: Parameters<typeof chanDoan>[0]) => chanDoan(ids).map((v) => v.san_pham);

describe('Khám xe', () => {
  it('mỗi dấu hiệu đều dẫn tới ít nhất một sản phẩm có thật', () => {
    const real = new Set(INITIAL_BRAND_PRODUCTS.map((p) => p.slug));
    for (const d of DAU_HIEU) {
      const found = slugs([d.id]);
      assert.ok(found.length > 0, d.id);
      for (const slug of found) assert.ok(real.has(slug), slug);
    }
  });

  it('làm sạch kính trước rồi mới thay gạt, và chỉ gợi ý một loại gạt', () => {
    assert.deepEqual(slugs(['rit', 'cao-toc', 'loa']), ['tay-o-kinh', 'gat-mua-three-glide']);
    assert.deepEqual(slugs(['rit']), ['gat-mua-aeroglide']);
    assert.deepEqual(slugs([]), []);
  });

  it('đọc dấu hiệu từ đường dẫn, bỏ giá trị lạ', () => {
    assert.deepEqual(docDauHieu('loa, rit,abc,loa'), ['rit', 'loa']);
    assert.deepEqual(docDauHieu(null), []);
  });

  it('lời nhắn có xe, dấu hiệu và sản phẩm', () => {
    const text = soanLoiNhan('Vios 2019', ['loa'], ['Tẩy ố kính']);
    assert.ok(text.includes('Vios 2019') && text.includes('Đèn xe') && text.includes('Tẩy ố kính'));
  });

  it('phần Hợp với xe bạn có đủ sản phẩm và gợi ý đi cùng đều có thật', () => {
    const real = new Set(INITIAL_BRAND_PRODUCTS.map((p) => p.slug));
    for (const p of INITIAL_BRAND_PRODUCTS) {
      const info = CHON_MUA[p.slug];
      assert.ok(info, p.slug);
      for (const d of info.di_cung) assert.ok(real.has(d.slug) && d.slug !== p.slug, d.slug);
    }
  });
});
