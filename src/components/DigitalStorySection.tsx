import { ArrowRight, BellRing, Compass, FlaskConical, Truck } from 'lucide-react';
import { IMAGES } from '../data/images';
import { Anh } from './Anh';
import { MaskImageReveal, RevealBlock, RevealItem, RevealStagger } from './MotionPrimitives';

interface DigitalStorySectionProps {
  onNavigate: (path: string) => void;
}

interface StoryDomain {
  step: string;
  tag: string;
  title: string;
  line: string;
  icon: typeof Compass;
}

const STORY_DOMAINS: StoryDomain[] = [
  {
    step: '01',
    tag: 'AI Tư vấn',
    title: 'Chọn đúng chuẩn đời xe',
    line: 'Đối chiếu hàng nghìn đời xe trong vài giây để lắp vào là vừa khít ngay.',
    icon: Compass,
  },
  {
    step: '02',
    tag: 'VINALSTAR App',
    title: 'Nhớ hộ lịch chăm xe',
    line: 'Lưu bảo hành điện tử và khẽ nhắc bạn trước 10.000 km hay mùa mưa về.',
    icon: BellRing,
  },
  {
    step: '03',
    tag: 'AI Vật liệu',
    title: 'Tối ưu cho đường Việt Nam',
    line: 'Dữ liệu nắng gắt, bụi mịn giúp tinh chỉnh lưỡi gạt êm và lớp lọc sâu hơn.',
    icon: FlaskConical,
  },
  {
    step: '04',
    tag: 'Hệ sinh thái số',
    title: 'Kết nối kho & gara toàn quốc',
    line: 'Điều phối đủ cỡ gạt, mã lọc chính hãng để hàng luôn kịp trước cơn mưa.',
    icon: Truck,
  },
];

function DigitalEcosystemSketch() {
  return (
    <div className="flex h-full flex-col justify-between border border-white/12 bg-[#141619] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#EF5362]">
          HỆ SINH THÁI SỐ VINALSTAR
        </span>
        <span className="shrink-0 font-mono text-[10.5px] text-[#8E939B]">AI · APP</span>
      </div>

      <svg
        viewBox="0 0 460 228"
        role="img"
        aria-label="Sơ đồ 4 lĩnh vực ứng dụng AI và App trong doanh nghiệp VINALSTAR xoay quanh người cầm lái"
        className="my-auto mt-3 h-auto w-full"
      >
        <defs>
          <pattern id="vinalstar-story-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect x="0" y="0" width="460" height="228" fill="url(#vinalstar-story-grid)" />

        <line x1="230" y1="114" x2="104" y2="54" stroke="#EF5362" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="230" y1="114" x2="356" y2="54" stroke="#EF5362" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="230" y1="114" x2="104" y2="174" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="230" y1="114" x2="356" y2="174" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeDasharray="3 3" />

        <rect x="14" y="24" width="166" height="58" fill="#1E2126" stroke="rgba(255,255,255,0.18)" />
        <rect x="14" y="24" width="166" height="2" fill="#C8202F" />
        <text x="26" y="45" fill="#EF5362" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          01 • AI CHỌN CHUẨN
        </text>
        <text x="26" y="65" fill="#F4F4F2" fontSize="11.5" fontWeight="600">
          Tư vấn đúng đời xe
        </text>

        <rect x="280" y="24" width="166" height="58" fill="#1E2126" stroke="rgba(255,255,255,0.18)" />
        <rect x="280" y="24" width="166" height="2" fill="#C8202F" />
        <text x="292" y="45" fill="#EF5362" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          02 • APP CHĂM XE
        </text>
        <text x="292" y="65" fill="#F4F4F2" fontSize="11.5" fontWeight="600">
          Nhắc lịch &amp; Bảo hành
        </text>

        <rect x="14" y="146" width="166" height="58" fill="#1E2126" stroke="rgba(255,255,255,0.18)" />
        <text x="26" y="167" fill="#A8AAAD" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          03 • DỮ LIỆU KHÍ HẬU
        </text>
        <text x="26" y="187" fill="#F4F4F2" fontSize="11.5" fontWeight="600">
          Tinh chỉnh vật liệu
        </text>

        <rect x="280" y="146" width="166" height="58" fill="#1E2126" stroke="rgba(255,255,255,0.18)" />
        <text x="292" y="167" fill="#A8AAAD" fontSize="9.5" fontFamily="monospace" fontWeight="700">
          04 • KHO VẬN &amp; GARA
        </text>
        <text x="292" y="187" fill="#F4F4F2" fontSize="11.5" fontWeight="600">
          Kết nối đại lý toàn quốc
        </text>

        <circle cx="230" cy="114" r="44" fill="#202329" stroke="#C8202F" strokeWidth="1.8" />
        <circle cx="230" cy="114" r="37" fill="none" stroke="rgba(255,255,255,0.14)" strokeDasharray="2 3" />
        <text x="230" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="monospace" fontWeight="700">
          NGƯỜI BẠN
        </text>
        <text x="230" y="125" textAnchor="middle" fill="#EF5362" fontSize="11" fontWeight="700">
          VINALSTAR
        </text>
      </svg>

      <p className="mt-3 border-t border-white/10 pt-2.5 text-[12.5px] text-[#A8AAAD]">
        4 trụ cột số hóa xoay quanh sự an tâm của người cầm lái.
      </p>
    </div>
  );
}

export function DigitalStorySection({ onNavigate }: DigitalStorySectionProps) {
  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="hanh-trinh-so-vinalstar"
      aria-labelledby="tieu-de-hanh-trinh-so"
      className="surface-dark border-t border-white/10 bg-[#1B1D21] py-14 text-[#F4F4F2] md:py-20"
    >
      <div className="khung">
        {/* Tiêu đề gọn + Cặp hình ảnh chiến dịch & Sơ đồ hệ sinh thái */}
        <RevealBlock className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[13px] font-medium text-[#EF5362]">
              AI &amp; App · Người bạn đồng hành sau vô-lăng
            </p>
            <h2
              id="tieu-de-hanh-trinh-so"
              className="mt-1.5 text-[clamp(24px,3vw,36px)] font-bold leading-[1.2] tracking-[-0.015em] text-white"
            >
              4 mảnh ghép số hóa âm thầm chăm chiếc xe của bạn
            </h2>
          </div>
          <a
            href="/tra-cuu-xe"
            onClick={(e) => handleNav(e, '/tra-cuu-xe')}
            className="btn-primary shrink-0 px-5 text-[14.5px] whitespace-nowrap"
          >
            <span>Thử tra cứu xe ngay</span>
            <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
          </a>
        </RevealBlock>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          <MaskImageReveal className="lg:col-span-7">
            <div className="relative h-full min-h-[240px] overflow-hidden bg-[#121417]">
              <Anh
                image={IMAGES.viral.aiCompanionCockpit}
                sizes="(max-width: 1024px) 100vw, 760px"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              />
              <p className="absolute inset-x-0 bottom-0 p-5 text-[15px] font-medium text-white/95 sm:p-6">
                Hiểu xe bạn sớm hơn một nhịp — để mỗi chuyến đi luôn nhẹ nhõm.
              </p>
            </div>
          </MaskImageReveal>

          <RevealBlock className="h-full lg:col-span-5">
            <DigitalEcosystemSketch />
          </RevealBlock>
        </div>

        {/* 4 thẻ ngắn gọn — mỗi thẻ 1 tiêu đề + 1 câu súc tích */}
        <RevealStagger className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STORY_DOMAINS.map((item) => {
            const Icon = item.icon;
            return (
              <RevealItem key={item.step} className="h-full">
                <article className="flex h-full flex-col justify-between border border-white/12 bg-[#22252B] p-5 transition-colors duration-[180ms] hover:border-[#EF5362]/60">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-medium text-[#EF5362]">
                        {item.step} · {item.tag}
                      </span>
                      <Icon className="h-4 w-4 shrink-0 text-[#EF5362]" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-[17.5px] font-bold leading-[1.3] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#CFD3D9]">
                      {item.line}
                    </p>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
