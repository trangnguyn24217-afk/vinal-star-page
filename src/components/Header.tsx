import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Menu, Phone, Search, X } from 'lucide-react';
import { config } from '../config';
import { IMAGES } from '../data/images';
import { EASE_CURVE, MOTION_DURATION, isHeaderCompact } from '../utils/motionLogic';
import { buildUtmUrl } from '../utils/siteLogic';
import { trackEvent } from '../utils/tracking';
import { resolveProductShopeeUrl } from './ShopeeCartModal';

type DrawerRootKey = 'products' | 'company';

interface LeafNavLink {
  label: string;
  description?: string;
  href: string;
  external?: boolean;
}

interface SubGroupItem {
  id: string;
  label: string;
  href?: string;
  children?: LeafNavLink[];
}

interface PrimaryDrawerItem {
  id: string;
  label: string;
  drawerKey?: DrawerRootKey;
  href?: string;
}

const PRIMARY_DRAWER_ITEMS: PrimaryDrawerItem[] = [
  { id: 'products', label: 'Sản phẩm và dịch vụ', drawerKey: 'products' },
  { id: 'compatibility', label: 'Tra cứu tương thích xe', href: '/tra-cuu-xe' },
  { id: 'tech', label: 'Trung tâm Công nghệ & Vật liệu', href: '/cong-nghe' },
  { id: 'dealers', label: 'Đại lý & Hợp tác B2B', href: '/dai-ly' },
  { id: 'stories', label: 'Trung tâm Kiến thức', href: '/kien-thuc' },
  { id: 'support', label: 'Hỗ trợ & Bảo hành', href: '/ho-tro' },
  { id: 'company', label: 'Về công ty', drawerKey: 'company' },
  { id: 'contact', label: 'Liên hệ', href: '/lien-he' },
];

function buildProductsSubGroups(): SubGroupItem[] {
  const shopeeUrl = buildUtmUrl(resolveProductShopeeUrl('default'), 'menu_san_pham_dich_vu');
  return [
    {
      id: 'gat-mua',
      label: 'Hệ thống gạt mưa ô tô',
      children: [
        {
          label: 'Tổng quan nhóm gạt mưa',
          href: '/san-pham?danh-muc=he-thong-gat-mua',
        },
        {
          label: 'Gạt mưa thân mềm AeroGlide',
          description: 'Không khung xương, thép 14 mm liền cánh gió, phủ Graphite Nano',
          href: '/san-pham/gat-mua-aeroglide',
        },
        {
          label: 'Gạt mưa 3 khúc THREE-GLIDE',
          description: 'Khung thép nhớ SK5 tám điểm tỳ khí động học',
          href: '/san-pham/gat-mua-three-glide',
        },
        {
          label: 'Tra cứu cỡ gạt mưa theo xe',
          href: '/tra-cuu-xe',
        },
      ],
    },
    {
      id: 'loc-khi',
      label: 'Lọc khí & Không gian khoang lái',
      children: [
        {
          label: 'Tổng quan nhóm lọc khí cabin',
          href: '/san-pham?danh-muc=loc-khi-noi-that',
        },
        {
          label: 'Lọc gió điều hòa Bản Tiêu chuẩn',
          description: 'Sợi lọc cấp F6 & than hoạt tính Iodine 800, hơn 30 cỡ xe',
          href: '/san-pham/loc-gio-dieu-hoa',
        },
        {
          label: 'Lọc gió điều hòa Bản Cao cấp',
          description: 'Hoàn thiện viền trắng chuyên biệt (VN-LGDH-V)',
          href: '/san-pham/loc-gio-dieu-hoa-cao-cap',
        },
        {
          label: 'Tài liệu hướng dẫn thay lọc gió (PDF)',
          href: '/tai-lieu/huong-dan-thay-loc-gio-vinalstar.pdf',
          external: true,
        },
      ],
    },
    {
      id: 'cham-soc-kinh',
      label: 'Chăm sóc & Phục hồi kính lái',
      children: [
        {
          label: 'Tổng quan giải pháp chăm sóc kính',
          href: '/san-pham?danh-muc=cham-soc-kinh-lai',
        },
        {
          label: 'Kem tẩy ố & màng dầu kính VN-TOK',
          description: 'Hoạt chất Cerium Dioxide 100g liền tay cầm & đế chà',
          href: '/san-pham/tay-o-kinh',
        },
        {
          label: 'Viên sủi nước rửa kính cô đặc',
          description: 'Định lượng 1 viên pha 4 lít nước sạch (lọ 15 viên)',
          href: '/san-pham/vien-sui-rua-kinh',
        },
        {
          label: 'Chiến dịch Tầm nhìn Mùa mưa',
          href: '/chien-dich/an-toan-tam-nhin-mua-mua',
        },
      ],
    },
    {
      id: 'dich-vu-ho-tro',
      label: 'Công cụ khách hàng & Hỗ trợ',
      children: [
        {
          label: 'Tra cứu tương thích theo dòng xe',
          description: 'Chọn Hãng xe, Dòng xe, Đời xe & Phiên bản đã xác minh',
          href: '/tra-cuu-xe',
        },
        {
          label: 'Hệ thống đại lý & Hợp tác B2B',
          description: 'Trụ sở Hà Nội, kênh chính hãng & đăng ký đối tác',
          href: '/dai-ly',
        },
        {
          label: 'Trung tâm Hỗ trợ & Bảo hành',
          description: 'Chẩn đoán lỗi, điều kiện đổi trả & hỗ trợ kỹ thuật',
          href: '/ho-tro',
        },
        {
          label: 'Gian hàng trực tuyến Shopee chính hãng',
          href: shopeeUrl,
          external: true,
        },
      ],
    },
  ];
}

const COMPANY_SUB_GROUPS: SubGroupItem[] = [
  {
    id: 'cau-chuyen',
    label: 'Câu chuyện, Sứ mệnh & Hồ sơ công ty',
    href: '/gioi-thieu',
  },
  {
    id: 'media-center',
    label: 'Trung tâm Tư liệu (Brand Media Center)',
    href: '/gioi-thieu#media-center',
  },
  {
    id: 'cong-nghe',
    label: 'Trung tâm Công nghệ 6 vật liệu',
    href: '/cong-nghe',
  },
  {
    id: 'tin-tuc',
    label: 'Tin tức & Câu chuyện thương hiệu',
    href: '/tin-tuc',
  },
  {
    id: 'chien-dich',
    label: 'Chiến dịch An toàn & Bảo dưỡng',
    children: [
      {
        label: 'An toàn Tầm nhìn Mùa mưa',
        description: 'Quy trình 3 bước xử lý kính & gạt mưa trước mùa mưa',
        href: '/chien-dich/an-toan-tam-nhin-mua-mua',
      },
      {
        label: 'Mốc 10.000 km Không khí Khoang lái',
        description: 'Kiểm tra và thay mới lọc gió điều hòa hai lớp F6 + Carbon',
        href: '/chien-dich/khong-khi-khoang-lai-10000km',
      },
    ],
  },
  {
    id: 'chinh-sach',
    label: 'Chính sách & Cam kết dịch vụ',
    children: [
      { label: 'Trung tâm Hỗ trợ & Bảo hành', href: '/ho-tro' },
      { label: 'Chính sách bảo hành', href: '/chinh-sach/bao-hanh' },
      { label: 'Chính sách đổi trả', href: '/chinh-sach/doi-tra' },
      { label: 'Chính sách vận chuyển', href: '/chinh-sach/van-chuyen' },
      { label: 'Tiếp nhận khiếu nại', href: '/chinh-sach/khieu-nai' },
      { label: 'Chính sách bảo mật thông tin', href: '/chinh-sach/bao-mat' },
    ],
  },
];

function isTopTabActive(
  currentPath: string,
  tab: 'products' | 'technology' | 'compatibility' | 'dealers' | 'company'
): boolean {
  if (tab === 'products') {
    return currentPath === '/san-pham' || currentPath.startsWith('/san-pham/');
  }
  if (tab === 'technology') {
    return currentPath === '/cong-nghe';
  }
  if (tab === 'compatibility') {
    return currentPath === '/tra-cuu-xe';
  }
  if (tab === 'dealers') {
    return currentPath === '/dai-ly';
  }
  return (
    currentPath === '/gioi-thieu' ||
    currentPath.startsWith('/kien-thuc') ||
    currentPath.startsWith('/tin-tuc') ||
    currentPath.startsWith('/chien-dich/') ||
    currentPath === '/ho-tro' ||
    currentPath.startsWith('/chinh-sach/') ||
    currentPath === '/lien-he'
  );
}

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeRoot, setActiveRoot] = useState<DrawerRootKey>('products');
  const [activeSubGroupId, setActiveSubGroupId] = useState<string>('gat-mua');
  /** Cấp điều hướng trên di động: 'root' -> 'sub' -> 'leaf' */
  const [mobileStep, setMobileStep] = useState<'root' | 'sub' | 'leaf'>('root');
  const [compact, setCompact] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const productsSubGroups = buildProductsSubGroups();
  const currentSubGroups = activeRoot === 'products' ? productsSubGroups : COMPANY_SUB_GROUPS;
  const activeSubGroup =
    currentSubGroups.find((g) => g.id === activeSubGroupId) ||
    currentSubGroups.find((g) => g.children && g.children.length > 0) ||
    null;

  useEffect(() => {
    setDrawerOpen(false);
    setMobileStep('root');
  }, [currentPath]);

  useEffect(() => {
    const handleScroll = () => {
      setCompact(isHeaderCompact(window.scrollY));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setDrawerOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const openDrawerAt = (root: DrawerRootKey) => {
    if (drawerOpen && activeRoot === root) {
      setDrawerOpen(false);
      return;
    }
    setActiveRoot(root);
    setActiveSubGroupId(root === 'products' ? 'gat-mua' : 'chinh-sach');
    setMobileStep('sub');
    setDrawerOpen(true);
  };

  const toggleFullMenu = () => {
    if (drawerOpen) {
      setDrawerOpen(false);
      return;
    }
    setActiveRoot('products');
    setActiveSubGroupId('gat-mua');
    setMobileStep('root');
    setDrawerOpen(true);
  };

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(href);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b border-[#e6e8eb] bg-[var(--trang)] transition-shadow duration-[200ms] ${
        compact ? 'shadow-[0_4px_18px_rgba(32,33,36,0.05)]' : ''
      }`}
    >
      <div className="khung">
        <div
          className={`flex items-center justify-between gap-6 transition-[height] duration-[180ms] ${
            compact ? 'h-[64px]' : 'h-[70px] lg:h-[82px]'
          }`}
        >
          {/* Cụm Trái: Logo + 3 Tab tối giản chuẩn Bosch */}
          <div className="flex h-full items-center gap-10 xl:gap-14">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="flex shrink-0 items-center"
              aria-label="VINALSTAR — Về trang chủ"
            >
              <img
                src={IMAGES.brand.logo.src}
                alt={IMAGES.brand.logo.alt}
                width={IMAGES.brand.logo.width}
                height={IMAGES.brand.logo.height}
                decoding="async"
                className={`w-auto object-contain transition-transform duration-[180ms] ${
                  compact ? 'h-8' : 'h-8 lg:h-10'
                }`}
              />
            </a>

            {/* 5 mục điều hướng chính 1 dòng sắc nét chuẩn Bosch Brand Hub */}
            <nav
              aria-label="Điều hướng chính VINALSTAR"
              className="hidden h-full items-center gap-7 lg:flex xl:gap-9"
            >
              <button
                type="button"
                aria-expanded={drawerOpen && activeRoot === 'products'}
                data-active={
                  (drawerOpen && activeRoot === 'products') ||
                  (!drawerOpen && isTopTabActive(currentPath, 'products'))
                    ? 'true'
                    : 'false'
                }
                onClick={() => openDrawerAt('products')}
                className={`nav-link-underline inline-flex h-full items-center whitespace-nowrap text-[15.5px] font-normal tracking-[-0.005em] transition-colors duration-[180ms] ${
                  (drawerOpen && activeRoot === 'products') ||
                  (!drawerOpen && isTopTabActive(currentPath, 'products'))
                    ? 'text-[var(--do)]'
                    : 'text-[var(--den)] hover:text-[var(--do)]'
                }`}
              >
                Sản phẩm
              </button>

              <a
                href="/cong-nghe"
                onClick={(e) => handleLinkClick(e, '/cong-nghe')}
                data-active={
                  !drawerOpen && isTopTabActive(currentPath, 'technology') ? 'true' : 'false'
                }
                className={`nav-link-underline inline-flex h-full items-center whitespace-nowrap text-[15.5px] font-normal tracking-[-0.005em] transition-colors duration-[180ms] ${
                  !drawerOpen && isTopTabActive(currentPath, 'technology')
                    ? 'text-[var(--do)]'
                    : 'text-[var(--den)] hover:text-[var(--do)]'
                }`}
              >
                Công nghệ
              </a>

              <a
                href="/tra-cuu-xe"
                onClick={(e) => handleLinkClick(e, '/tra-cuu-xe')}
                data-active={
                  !drawerOpen && isTopTabActive(currentPath, 'compatibility') ? 'true' : 'false'
                }
                className={`nav-link-underline inline-flex h-full items-center whitespace-nowrap text-[15.5px] font-normal tracking-[-0.005em] transition-colors duration-[180ms] ${
                  !drawerOpen && isTopTabActive(currentPath, 'compatibility')
                    ? 'text-[var(--do)]'
                    : 'text-[var(--den)] hover:text-[var(--do)]'
                }`}
              >
                Tra cứu xe
              </a>

              <a
                href="/dai-ly"
                onClick={(e) => handleLinkClick(e, '/dai-ly')}
                data-active={
                  !drawerOpen && isTopTabActive(currentPath, 'dealers') ? 'true' : 'false'
                }
                className={`nav-link-underline inline-flex h-full items-center whitespace-nowrap text-[15.5px] font-normal tracking-[-0.005em] transition-colors duration-[180ms] ${
                  !drawerOpen && isTopTabActive(currentPath, 'dealers')
                    ? 'text-[var(--do)]'
                    : 'text-[var(--den)] hover:text-[var(--do)]'
                }`}
              >
                Đại lý
              </a>

              <button
                type="button"
                aria-expanded={drawerOpen && activeRoot === 'company'}
                data-active={
                  (drawerOpen && activeRoot === 'company') ||
                  (!drawerOpen && isTopTabActive(currentPath, 'company'))
                    ? 'true'
                    : 'false'
                }
                onClick={() => openDrawerAt('company')}
                className={`nav-link-underline inline-flex h-full items-center whitespace-nowrap text-[15.5px] font-normal tracking-[-0.005em] transition-colors duration-[180ms] ${
                  (drawerOpen && activeRoot === 'company') ||
                  (!drawerOpen && isTopTabActive(currentPath, 'company'))
                    ? 'text-[var(--do)]'
                    : 'text-[var(--den)] hover:text-[var(--do)]'
                }`}
              >
                Về công ty
              </button>
            </nav>
          </div>

          {/* Cụm Phải: Tìm kiếm + Hotline tinh gọn + Nút Menu toàn cảnh */}
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href={`tel:${config.HOTLINE_RAW}`}
              onClick={() => trackEvent('click_goi', { vi_tri: 'header_hotline' })}
              aria-label={`Gọi Hotline ${config.HOTLINE_DISPLAY}`}
              className="hidden items-center gap-1.5 text-[14.5px] font-normal text-[var(--xam-chu)] transition-colors duration-[180ms] hover:text-[var(--do)] md:inline-flex"
            >
              <Phone className="h-4 w-4 text-[var(--do)]" strokeWidth={1.75} aria-hidden="true" />
              <span className="tabular-nums">{config.HOTLINE_DISPLAY}</span>
            </a>

            <a
              href="/san-pham"
              onClick={(e) => handleLinkClick(e, '/san-pham')}
              aria-label="Tìm kiếm sản phẩm"
              title="Tìm kiếm"
              className="inline-flex h-10 w-10 items-center justify-center text-[var(--den)] transition-colors duration-[180ms] hover:text-[var(--do)]"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.65} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={toggleFullMenu}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? 'Đóng danh mục điều hướng' : 'Mở danh mục điều hướng'}
              className="inline-flex h-10 items-center gap-2 px-2 text-[15px] font-normal text-[var(--den)] transition-colors duration-[180ms] hover:text-[var(--do)]"
            >
              {drawerOpen ? (
                <>
                  <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  <span className="hidden sm:inline">Đóng</span>
                </>
              ) : (
                <>
                  <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  <span className="hidden sm:inline">Menu</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bảng Điều hướng Đa cột chuẩn Bosch (Desktop 3 cột & Mobile từng bước) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            key="bosch-navigation-drawer"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: MOTION_DURATION.hover, ease: EASE_CURVE }}
            className="absolute inset-x-0 top-full z-50 border-b border-[#dcdfe3] bg-[var(--trang)] shadow-[0_28px_56px_rgba(32,33,36,0.10)]"
          >
            {/* DESKTOP 3-COLUMN DRILL-DOWN */}
            <div className="khung hidden py-10 lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16">
              {/* Cột 1: Mục lục chính bên trái */}
              <div className="col-span-4">
                <ul className="border-t border-[#eceeef]">
                  {PRIMARY_DRAWER_ITEMS.map((item) => {
                    const isActiveBranch = item.drawerKey && item.drawerKey === activeRoot;
                    if (item.drawerKey) {
                      const targetRoot = item.drawerKey;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseEnter={() => {
                              setActiveRoot(targetRoot);
                              setActiveSubGroupId(
                                targetRoot === 'products' ? 'gat-mua' : 'chinh-sach'
                              );
                            }}
                            onClick={() => {
                              setActiveRoot(targetRoot);
                              setActiveSubGroupId(
                                targetRoot === 'products' ? 'gat-mua' : 'chinh-sach'
                              );
                            }}
                            className={`flex min-h-[56px] w-full items-center justify-between text-left text-[17px] font-normal transition-colors duration-[180ms] ${
                              isActiveBranch
                                ? 'border-b-[2px] border-[var(--do)] text-[var(--do)]'
                                : 'border-b border-[#eceeef] text-[var(--den)] hover:text-[var(--do)]'
                            }`}
                          >
                            <span>{item.label}</span>
                            <ChevronRight
                              className="h-5 w-5 shrink-0"
                              strokeWidth={1.35}
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    }

                    return (
                      <li key={item.id}>
                        <a
                          href={item.href!}
                          onClick={(e) => handleLinkClick(e, item.href!)}
                          className={`flex min-h-[56px] items-center border-b border-[#eceeef] text-[17px] font-normal transition-colors duration-[180ms] ${
                            currentPath === item.href
                              ? 'text-[var(--do)]'
                              : 'text-[var(--den)] hover:text-[var(--do)]'
                          }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Cột 2: Tổng quan & Nhóm giải pháp của nhánh đang chọn */}
              <div className="col-span-4">
                <p className="border-b border-[#eceeef] pb-4 text-[13.5px] font-bold text-[var(--den)]">
                  {activeRoot === 'products' ? 'Sản phẩm và dịch vụ' : 'Về công ty'}
                </p>

                <ul>
                  <li>
                    <a
                      href={activeRoot === 'products' ? '/san-pham' : '/gioi-thieu'}
                      onClick={(e) =>
                        handleLinkClick(
                          e,
                          activeRoot === 'products' ? '/san-pham' : '/gioi-thieu'
                        )
                      }
                      className="flex min-h-[56px] items-center border-b border-[#eceeef] text-[16.5px] font-normal text-[var(--do)] transition-colors duration-[180ms] hover:text-[var(--do-dam)]"
                    >
                      Tổng quan
                    </a>
                  </li>

                  {currentSubGroups.map((sub) => {
                    const hasChildren = Boolean(sub.children && sub.children.length > 0);
                    const isSubActive = hasChildren && activeSubGroup?.id === sub.id;

                    if (hasChildren) {
                      return (
                        <li key={sub.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveSubGroupId(sub.id)}
                            onFocus={() => setActiveSubGroupId(sub.id)}
                            onClick={() => setActiveSubGroupId(sub.id)}
                            className={`flex min-h-[56px] w-full items-center justify-between text-left text-[16.5px] font-normal transition-colors duration-[180ms] ${
                              isSubActive
                                ? 'border-b-[2px] border-[var(--do)] text-[var(--do)]'
                                : 'border-b border-[#eceeef] text-[var(--den)] hover:text-[var(--do)]'
                            }`}
                          >
                            <span>{sub.label}</span>
                            <ChevronRight
                              className="h-5 w-5 shrink-0"
                              strokeWidth={1.35}
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    }

                    return (
                      <li key={sub.id}>
                        <a
                          href={sub.href!}
                          onClick={(e) => handleLinkClick(e, sub.href!)}
                          className="flex min-h-[56px] items-center border-b border-[#eceeef] text-[16.5px] font-normal text-[var(--den)] transition-colors duration-[180ms] hover:text-[var(--do)]"
                        >
                          {sub.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Cột 3: Các dòng sản phẩm / dịch vụ chi tiết đã chắt lọc */}
              <div className="col-span-4">
                {activeSubGroup && activeSubGroup.children && (
                  <div>
                    <p className="border-b border-[#eceeef] pb-4 text-[13.5px] font-bold text-[var(--den)]">
                      {activeSubGroup.label}
                    </p>
                    <ul>
                      {activeSubGroup.children.map((leaf, idx) => (
                        <li key={leaf.href + leaf.label}>
                          {leaf.external ? (
                            <a
                              href={leaf.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setDrawerOpen(false)}
                              className="group flex min-h-[56px] items-center justify-between border-b border-[#eceeef] py-3 text-[16px] font-normal text-[var(--den)] transition-colors duration-[180ms] hover:text-[var(--do)]"
                            >
                              <span>
                                <span className="block">{leaf.label}</span>
                                {leaf.description && (
                                  <span className="mt-0.5 block text-[13px] text-[var(--xam)]">
                                    {leaf.description}
                                  </span>
                                )}
                              </span>
                              <ExternalLink
                                className="h-4 w-4 shrink-0 text-[var(--xam)] group-hover:text-[var(--do)]"
                                strokeWidth={1.6}
                                aria-hidden="true"
                              />
                            </a>
                          ) : (
                            <a
                              href={leaf.href}
                              onClick={(e) => handleLinkClick(e, leaf.href)}
                              className={`block min-h-[56px] border-b border-[#eceeef] py-3.5 text-[16px] font-normal transition-colors duration-[180ms] ${
                                idx === 0 && leaf.label.startsWith('Tổng quan')
                                  ? 'text-[var(--do)] hover:text-[var(--do-dam)]'
                                  : 'text-[var(--den)] hover:text-[var(--do)]'
                              }`}
                            >
                              <span className="block">{leaf.label}</span>
                              {leaf.description && (
                                <span className="mt-0.5 block text-[13px] text-[var(--xam)]">
                                  {leaf.description}
                                </span>
                              )}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* MOBILE & TABLET DRILL-DOWN (< 1024px) */}
            <nav
              aria-label="Menu di động VINALSTAR"
              className="max-h-[calc(100dvh-70px)] overflow-y-auto px-5 pb-24 pt-3 lg:hidden"
            >
              {mobileStep === 'root' && (
                <ul className="divide-y divide-[#eceeef] border-b border-[#eceeef]">
                  {PRIMARY_DRAWER_ITEMS.map((item) => {
                    if (item.drawerKey) {
                      const targetRoot = item.drawerKey;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveRoot(targetRoot);
                              setActiveSubGroupId(
                                targetRoot === 'products' ? 'gat-mua' : 'chinh-sach'
                              );
                              setMobileStep('sub');
                            }}
                            className="flex min-h-[58px] w-full items-center justify-between text-left text-[18px] font-normal text-[var(--den)]"
                          >
                            <span>{item.label}</span>
                            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                          </button>
                        </li>
                      );
                    }
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href!}
                          onClick={(e) => handleLinkClick(e, item.href!)}
                          className="flex min-h-[58px] items-center text-[18px] font-normal text-[var(--den)]"
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}

              {mobileStep === 'sub' && (
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileStep('root')}
                    className="flex min-h-[48px] items-center gap-1.5 text-[14.5px] font-semibold text-[var(--xam-chu)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Quay lại menu chính</span>
                  </button>
                  <p className="mt-2 border-b-2 border-[var(--do)] pb-3 text-[19px] font-bold text-[var(--den)]">
                    {activeRoot === 'products' ? 'Sản phẩm và dịch vụ' : 'Về công ty'}
                  </p>
                  <ul className="divide-y divide-[#eceeef] border-b border-[#eceeef]">
                    <li>
                      <a
                        href={activeRoot === 'products' ? '/san-pham' : '/gioi-thieu'}
                        onClick={(e) =>
                          handleLinkClick(
                            e,
                            activeRoot === 'products' ? '/san-pham' : '/gioi-thieu'
                          )
                        }
                        className="flex min-h-[56px] items-center text-[17px] font-normal text-[var(--do)]"
                      >
                        Tổng quan
                      </a>
                    </li>
                    {currentSubGroups.map((sub) => {
                      if (sub.children && sub.children.length > 0) {
                        return (
                          <li key={sub.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveSubGroupId(sub.id);
                                setMobileStep('leaf');
                              }}
                              className="flex min-h-[56px] w-full items-center justify-between text-left text-[17px] font-normal text-[var(--den)]"
                            >
                              <span>{sub.label}</span>
                              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                            </button>
                          </li>
                        );
                      }
                      return (
                        <li key={sub.id}>
                          <a
                            href={sub.href!}
                            onClick={(e) => handleLinkClick(e, sub.href!)}
                            className="flex min-h-[56px] items-center text-[17px] font-normal text-[var(--den)]"
                          >
                            {sub.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {mobileStep === 'leaf' && activeSubGroup?.children && (
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileStep('sub')}
                    className="flex min-h-[48px] items-center gap-1.5 text-[14.5px] font-semibold text-[var(--xam-chu)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>
                      {activeRoot === 'products' ? 'Sản phẩm và dịch vụ' : 'Về công ty'}
                    </span>
                  </button>
                  <p className="mt-2 border-b-2 border-[var(--do)] pb-3 text-[19px] font-bold text-[var(--den)]">
                    {activeSubGroup.label}
                  </p>
                  <ul className="divide-y divide-[#eceeef] border-b border-[#eceeef]">
                    {activeSubGroup.children.map((leaf) => (
                      <li key={leaf.href + leaf.label}>
                        {leaf.external ? (
                          <a
                            href={leaf.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setDrawerOpen(false)}
                            className="flex min-h-[56px] items-center justify-between py-3 text-[16.5px] text-[var(--den)]"
                          >
                            <span>{leaf.label}</span>
                            <ExternalLink className="h-4 w-4 text-[var(--xam)]" />
                          </a>
                        ) : (
                          <a
                            href={leaf.href}
                            onClick={(e) => handleLinkClick(e, leaf.href)}
                            className="block min-h-[56px] py-3.5 text-[16.5px] text-[var(--den)]"
                          >
                            <span className="block">{leaf.label}</span>
                            {leaf.description && (
                              <span className="mt-0.5 block text-[13px] text-[var(--xam)]">
                                {leaf.description}
                              </span>
                            )}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
