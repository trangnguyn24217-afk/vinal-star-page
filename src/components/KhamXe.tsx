import { useEffect, useState, type ReactNode } from 'react';
import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { config } from '../config';
import { useBrandHub } from '../context/BrandHubContext';
import { IMAGES } from '../data/images';
import { getStoryPathByProduct } from '../data/trang-cau-chuyen';
import { getProductPath } from '../utils/catalogueLogic';
import { DAU_HIEU, chanDoan, docDauHieu, soanLoiNhan, type DauHieuId } from '../utils/chanDoan';
import { getMainChat } from '../utils/contactLinks';
import { trackEvent } from '../utils/tracking';
import { Anh } from './Anh';
import { LienKet } from './LienKet';
import { AddToCartShopeeButton } from './ShopeeCartModal';
import { cutoutFit, keepCodesTogether, scrollToId } from './ToiGian';

interface KhamXeProps {
  onNavigate: (path: string) => void;
  position: string;
  title: ReactNode;
  description?: ReactNode;
  /** Trang riêng thì đọc sẵn dấu hiệu từ đường dẫn, dùng cho link quảng cáo */
  docDuongDan?: boolean;
  mang?: 'suong' | 'thep';
}

/**
 * Khách chọn điều đang gặp trên xe, web trả lời nên làm gì trước, làm gì sau, và soạn sẵn
 * lời nhắn để hỏi cỡ.
 */
export function KhamXe({
  onNavigate,
  position,
  title,
  description,
  docDuongDan = false,
  mang = 'suong',
}: KhamXeProps) {
  const { products } = useBrandHub();
  const [chon, setChon] = useState<DauHieuId[]>([]);
  const [xe, setXe] = useState('');
  const [daChep, setDaChep] = useState(false);
  const chat = getMainChat();

  useEffect(() => {
    if (!docDuongDan) return;
    const found = docDauHieu(new URLSearchParams(window.location.search).get('dau-hieu'));
    if (found.length > 0) setChon(found);
  }, [docDuongDan]);

  const viec = chanDoan(chon).flatMap((v) => {
    const product = products.find((p) => p.slug === v.san_pham);
    return product ? [{ ...v, product }] : [];
  });

  const doi = (id: DauHieuId) => {
    setDaChep(false);
    setChon((cu) => (cu.includes(id) ? cu.filter((x) => x !== id) : [...cu, id]));
    if (!chon.includes(id)) trackEvent('kham_xe', { vi_tri: position, dau_hieu: id });
  };

  const loiNhan = soanLoiNhan(xe, chon, viec.map((v) => v.product.ten_nhom));
  const chep = async () => {
    try {
      await navigator.clipboard.writeText(loiNhan);
      setDaChep(true);
    } catch {
      setDaChep(false);
    }
    trackEvent('chep_loi_nhan', { vi_tri: position });
  };

  return (
    <section
      id="kham-xe"
      aria-labelledby="tieu-de-kham-xe"
      className={`cho-neo mang mang-${mang} nhip-lon`}
    >
      <div className="khung">
        <h2 id="tieu-de-kham-xe">{title}</h2>
        {description && (
          <p className="mt-4 max-w-[60ch] text-[18px] leading-[1.65]">{description}</p>
        )}

        <div className="mt-8 grid grid-cols-1 gap-8 md:mt-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div role="group" aria-labelledby="tieu-de-kham-xe" className="lg:col-span-5">
            <ul className="border-t border-[var(--xam-nhat)]">
              {DAU_HIEU.map((d) => {
                const on = chon.includes(d.id);
                return (
                  <li key={d.id} className="border-b border-[var(--xam-nhat)]">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => doi(d.id)}
                      className={`dau-hieu flex min-h-[64px] w-full items-center gap-4 py-3 text-left text-[18px] font-semibold leading-[1.4] md:min-h-[72px] md:text-[21px] ${
                        on ? 'text-[var(--do)]' : 'hover:text-[var(--do)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center border transition-colors duration-[180ms] ${
                          on
                            ? 'border-[var(--do)] bg-[var(--do)] text-white'
                            : 'border-[var(--xam-input)] text-transparent'
                        }`}
                      >
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                      {d.ten}
                    </button>
                  </li>
                );
              })}
            </ul>
            {viec.length > 0 && (
              <button
                type="button"
                onClick={() => scrollToId('ket-qua-kham-xe')}
                className="btn-primary mt-5 w-full px-6 text-[17px] lg:hidden"
              >
                Xem {viec.length === 1 ? 'việc cần làm' : `${viec.length} việc cần làm`}
              </button>
            )}
          </div>

          <div id="ket-qua-kham-xe" aria-live="polite" className="cho-neo lg:sticky lg:top-[96px] lg:col-span-7">
            {viec.length === 0 ? (
              <Anh
                image={IMAGES.viral.nhomSanPham}
                sizes="(max-width: 1024px) 100vw, 660px"
                className="aspect-[16/9] w-full object-cover"
              />
            ) : (
              <div className="mang mang-than p-5 md:p-8">
                <h3 className="text-[22px] md:text-[26px]">
                  {viec.length === 1 ? 'Bạn chỉ cần một món' : `Làm theo thứ tự này, ${viec.length} việc`}
                </h3>
                <ol className="mt-5 divide-y divide-[var(--xam-nhat)] border-y border-[var(--xam-nhat)]">
                  {viec.map((v, i) => {
                    const rieng = v.product.slug === 'gat-mua-three-glide';
                    const image = rieng ? v.product.anh_dai_dien : v.product.anh_tach_nen;
                    const story = getStoryPathByProduct(v.product.slug);
                    return (
                      <li
                        key={v.product.slug}
                        className="ket-qua grid grid-cols-[72px_minmax(0,1fr)] gap-4 py-5 md:grid-cols-[112px_minmax(0,1fr)] md:gap-6"
                      >
                        <span className="nen-studio block aspect-square self-start overflow-hidden">
                          <Anh
                            image={image}
                            decorative
                            sizes="112px"
                            className={`h-full w-full ${rieng ? 'object-cover' : cutoutFit(image.src)}`}
                          />
                        </span>
                        <div>
                          <h4 className="text-[19px] font-bold leading-[1.35] md:text-[21px]">
                            {viec.length > 1 && `${i + 1}. `}
                            {keepCodesTogether(v.product.ten_nhom)}
                          </h4>
                          <p className="mt-1.5 text-[16px] leading-[1.6] md:text-[17px]">{v.vi_sao}</p>
                          <p className="mt-1.5 text-[16px] leading-[1.6] text-[var(--xam-chu)]">
                            {v.luu_y}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
                            <AddToCartShopeeButton
                              className="!min-h-[44px] !px-5"
                              item={{
                                slug: v.product.slug,
                                name: v.product.ten_dong,
                                subtitle: v.product.cau_ngan,
                                sku: v.product.ma,
                                image: v.product.anh_tach_nen,
                                position: `${position}_${v.product.slug}`,
                              }}
                            />
                            <LienKet href={getProductPath(v.product)} onNavigate={onNavigate}>
                              Chi tiết
                            </LienKet>
                            {story && (
                              <LienKet href={story} onNavigate={onNavigate}>
                                Vì sao lại thế
                              </LienKet>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <label htmlFor={`xe-${position}`} className="mt-6 block text-[17px] font-semibold">
                  Xe của bạn
                </label>
                <input
                  id={`xe-${position}`}
                  type="text"
                  value={xe}
                  maxLength={60}
                  autoComplete="off"
                  onChange={(e) => {
                    setXe(e.target.value);
                    setDaChep(false);
                  }}
                  placeholder="Ví dụ: Vios 2019"
                  className="giay mt-2 min-h-[50px] w-full px-4 text-[17px] text-[#1c1c1e] outline-none"
                />
                <p className="mt-2 text-[15px] leading-[1.55] text-[var(--xam-chu)]">
                  Bên mình soạn sẵn lời nhắn từ những gì bạn vừa chọn. Chép rồi dán vào{' '}
                  {chat ? chat.ten : 'tin nhắn'} để hỏi đúng cỡ.
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button type="button" onClick={chep} className="btn-outline px-5 text-[16px]">
                    {daChep ? (
                      <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    {daChep ? 'Đã chép lời nhắn' : 'Chép lời nhắn'}
                  </button>
                  {chat && (
                    <a
                      href={chat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('click_nhan_tin', { vi_tri: position, kenh: chat.ten })}
                      className="btn-outline px-5 text-[16px]"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      Mở {chat.ten}
                    </a>
                  )}
                  <a
                    href={`tel:${config.HOTLINE_RAW}`}
                    onClick={() => trackEvent('click_goi', { vi_tri: position })}
                    className="btn-outline px-5 text-[16px]"
                  >
                    <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span className="tabular-nums">{config.HOTLINE_DISPLAY}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
