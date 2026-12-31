import { ExternalLink } from 'lucide-react';
import { IMAGES } from '../data/images';
import { buildUtmUrl } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { Anh } from './Anh';
import { LienKet } from './LienKet';
import { resolveProductShopeeUrl } from './ShopeeCartModal';

/** Giới thiệu chung cả sáu sản phẩm: chữ bên trái, ảnh chụp chung bên phải. */
export function GiaiPhapChung({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="khung grid grid-cols-1 items-start gap-x-12 gap-y-8 pb-14 md:pb-20 lg:grid-cols-12">
      <div className="order-2 lg:order-1 lg:col-span-5">
        <h3 className="text-[27px] leading-[1.2] tracking-[-0.02em] md:text-[36px]">
          Phụ kiện và đồ chăm sóc ô tô
        </h3>
        <p className="mt-5 max-w-[52ch] text-[18px] leading-[1.65]">
          Lưỡi gạt mòn, lọc gió bám bụi, kính ố và bình nước rửa kính cạn: xe chạy lâu rồi cũng gặp.
          VINALSTAR có món cho từng việc, gạt mưa và lọc gió có nhiều cỡ để chọn theo xe, kèm hướng
          dẫn để bạn tự thay ở nhà hoặc mang tới gara quen.
        </p>
        <div className="mt-4">
          <LienKet href="/san-pham" onNavigate={onNavigate} className="gach-chan">
            Tìm hiểu về giải pháp
          </LienKet>
        </div>
        <a
          href={buildUtmUrl(resolveProductShopeeUrl('default'), 'giai_phap_chung')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('click_kenh_phan_phoi', { vi_tri: 'giai_phap_chung', kenh: 'Shopee' })
          }
          className="btn-primary mt-6 min-h-[54px] w-full px-8 text-[17px] sm:w-auto"
        >
          <span>Mua trên Shopee</span>
          <ExternalLink className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>
      <Anh
        image={IMAGES.mau.xuong}
        sizes="(max-width: 1024px) 100vw, 760px"
        className="order-1 aspect-[16/9] w-full object-cover lg:order-2 lg:col-span-7"
      />
    </div>
  );
}
