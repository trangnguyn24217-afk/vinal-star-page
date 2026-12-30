import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Cpu,
  FolderTree,
  Globe,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LogOut,
  MapPin,
  Package,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
  Users,
} from 'lucide-react';
import { useBrandHub, type SeoOverrideItem } from '../context/BrandHubContext';
import type { Article } from '../data/articles';
import type { DealerRecord, ProductCategory } from '../data/brandHubStore';
import type {
  BrandMediaAsset,
  CampaignLandingPage,
  MaterialTechnology,
  VehicleFitmentRecord,
} from '../data/platformData';
import type { Product } from '../data/products';
import {
  canAccessResource,
  ROLE_DEFINITIONS,
  type AdminResource,
  type AdminRole,
} from '../utils/rbacLogic';
import { IMAGES } from '../data/images';

interface AdminPageProps {
  onNavigate: (path: string) => void;
}

interface AdminUserSession {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
}

interface StaffUserItem {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  active: boolean;
  createdAt: string;
}

interface InquiryItem {
  id: string;
  formType: 'contact' | 'technical' | 'warranty' | 'dealer';
  fullName: string;
  phone: string;
  province: string;
  companyName?: string;
  businessType?: string;
  expectedVolume?: string;
  message: string;
  status: 'new' | 'in_review' | 'contacted' | 'resolved';
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

interface OverviewPayload {
  stats: {
    products: number;
    categories: number;
    technologies: number;
    vehicleFitments: number;
    articles: number;
    dealers: number;
    inquiriesTotal: number;
    inquiriesNew: number;
    dealerApplications: number;
    mediaAssets: number;
    campaignsActive: number;
    usersActive: number;
  };
  eventCounts: Record<string, number>;
  recentEvents: {
    id: string;
    eventName: string;
    path: string;
    label: string;
    timestamp: string;
  }[];
  recentInquiries: InquiryItem[];
}

const NAV_ITEMS: { key: AdminResource; label: string; icon: typeof BarChart3 }[] = [
  { key: 'overview', label: 'Tổng quan & Chuyển đổi', icon: BarChart3 },
  { key: 'inquiries', label: 'Yêu cầu Khách hàng & B2B', icon: Inbox },
  { key: 'products', label: 'Quản lý Sản phẩm', icon: Package },
  { key: 'categories', label: 'Quản lý Danh mục', icon: FolderTree },
  { key: 'technology', label: 'Kỹ thuật & Tương thích xe', icon: Cpu },
  { key: 'articles', label: 'Bài viết & Tin tức', icon: BookOpen },
  { key: 'media', label: 'Thư viện Media', icon: ImageIcon },
  { key: 'dealers', label: 'Quản lý Đại lý', icon: MapPin },
  { key: 'seo', label: 'SEO & Chiến dịch', icon: Globe },
  { key: 'users', label: 'Phân quyền Người dùng', icon: Users },
];

const STATUS_LABELS: Record<InquiryItem['status'], string> = {
  new: 'Mới tiếp nhận',
  in_review: 'Đang kiểm tra',
  contacted: 'Đã liên hệ',
  resolved: 'Hoàn tất',
};

const INQUIRY_TYPE_LABELS: Record<InquiryItem['formType'], string> = {
  contact: 'Tư vấn sản phẩm',
  technical: 'Kỹ thuật',
  warranty: 'Bảo hành',
  dealer: 'Hợp tác Đại lý (B2B)',
};

export function AdminPage({ onNavigate }: AdminPageProps) {
  const { refreshPublicData } = useBrandHub();

  // Auth state strictly in React memory (never persisted in localStorage/sessionStorage)
  const [authChecking, setAuthChecking] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [envPasscodeConfigured, setEnvPasscodeConfigured] = useState(false);
  const [authToken, setAuthToken] = useState<string>('');
  const [currentUser, setCurrentUser] = useState<AdminUserSession | null>(null);
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Auth form fields
  const [loginEmail, setLoginEmail] = useState('admin@vinalauto.vn');
  const [loginFullName, setLoginFullName] = useState('Quản trị viên VINALSTAR');
  const [loginPassword, setLoginPassword] = useState('');

  // Workspace state
  const [activeTab, setActiveTab] = useState<AdminResource>('overview');
  const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [loadingTab, setLoadingTab] = useState(false);

  // Module datasets
  const [overview, setOverview] = useState<OverviewPayload | null>(null);
  const [adminProducts, setAdminProducts] = useState<Product[]>([]);
  const [adminCategories, setAdminCategories] = useState<ProductCategory[]>([]);
  const [adminTech, setAdminTech] = useState<MaterialTechnology[]>([]);
  const [adminFitments, setAdminFitments] = useState<VehicleFitmentRecord[]>([]);
  const [adminArticles, setAdminArticles] = useState<Article[]>([]);
  const [adminNews, setAdminNews] = useState<Article[]>([]);
  const [adminMedia, setAdminMedia] = useState<BrandMediaAsset[]>([]);
  const [adminDealers, setAdminDealers] = useState<DealerRecord[]>([]);
  const [adminInquiries, setAdminInquiries] = useState<InquiryItem[]>([]);
  const [adminSeoOverrides, setAdminSeoOverrides] = useState<SeoOverrideItem[]>([]);
  const [adminCampaigns, setAdminCampaigns] = useState<CampaignLandingPage[]>([]);
  const [adminUsers, setAdminUsers] = useState<StaffUserItem[]>([]);

  // Check initial auth status
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/admin/auth/status');
        const data = (await res.json()) as {
          needsSetup?: boolean;
          envPasscodeConfigured?: boolean;
        };
        if (active) {
          setNeedsSetup(Boolean(data.needsSetup));
          setEnvPasscodeConfigured(Boolean(data.envPasscodeConfigured));
        }
      } catch {
        if (active) setAuthError('Không thể kết nối tới máy chủ quản trị.');
      } finally {
        if (active) setAuthChecking(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const apiFetch = useCallback(
    async <T,>(path: string, init?: RequestInit): Promise<T> => {
      const res = await fetch(path, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
          ...(init?.headers || {}),
        },
      });
      const json = (await res.json().catch(() => ({}))) as T & { ok?: boolean; message?: string };
      if (!res.ok) {
        if (res.status === 401) {
          setAuthToken('');
          setCurrentUser(null);
        }
        throw new Error(json.message || 'Thao tác không thành công.');
      }
      return json;
    },
    [authToken]
  );

  const loadTabData = useCallback(
    async (tab: AdminResource) => {
      if (!authToken) return;
      setLoadingTab(true);
      try {
        if (tab === 'overview') {
          const data = await apiFetch<OverviewPayload>('/api/admin/overview');
          setOverview(data);
        } else if (tab === 'products') {
          const res = await apiFetch<{ data: Product[] }>('/api/admin/products');
          setAdminProducts(res.data || []);
        } else if (tab === 'categories') {
          const res = await apiFetch<{ data: ProductCategory[] }>('/api/admin/categories');
          setAdminCategories(res.data || []);
        } else if (tab === 'technology') {
          const res = await apiFetch<{
            technologies: MaterialTechnology[];
            vehicleFitments: VehicleFitmentRecord[];
          }>('/api/admin/technology');
          setAdminTech(res.technologies || []);
          setAdminFitments(res.vehicleFitments || []);
        } else if (tab === 'articles') {
          const res = await apiFetch<{ articles: Article[]; news: Article[] }>('/api/admin/articles');
          setAdminArticles(res.articles || []);
          setAdminNews(res.news || []);
        } else if (tab === 'media') {
          const res = await apiFetch<{ data: BrandMediaAsset[] }>('/api/admin/media');
          setAdminMedia(res.data || []);
        } else if (tab === 'dealers') {
          const res = await apiFetch<{ data: DealerRecord[] }>('/api/admin/dealers');
          setAdminDealers(res.data || []);
        } else if (tab === 'inquiries') {
          const res = await apiFetch<{ data: InquiryItem[] }>('/api/admin/inquiries');
          setAdminInquiries(res.data || []);
        } else if (tab === 'seo') {
          const res = await apiFetch<{
            seoOverrides: SeoOverrideItem[];
            campaigns: CampaignLandingPage[];
          }>('/api/admin/seo');
          setAdminSeoOverrides(res.seoOverrides || []);
          setAdminCampaigns(res.campaigns || []);
        } else if (tab === 'users') {
          const res = await apiFetch<{ data: StaffUserItem[] }>('/api/admin/users');
          setAdminUsers(res.data || []);
        }
      } catch (err) {
        setNotice({
          kind: 'err',
          text: err instanceof Error ? err.message : 'Không tải được dữ liệu mục quản trị.',
        });
      } finally {
        setLoadingTab(false);
      }
    },
    [authToken, apiFetch]
  );

  useEffect(() => {
    if (authToken && currentUser) {
      void loadTabData(activeTab);
    }
  }, [authToken, currentUser, activeTab, loadTabData]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const endpoint = needsSetup ? '/api/admin/auth/setup' : '/api/admin/auth/login';
      const body = needsSetup
        ? { email: loginEmail.trim(), fullName: loginFullName.trim(), password: loginPassword }
        : { email: loginEmail.trim(), password: loginPassword };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        user?: AdminUserSession;
        message?: string;
      };
      if (!res.ok || !data.token || !data.user) {
        setAuthError(data.message || 'Xác thực quản trị thất bại.');
        return;
      }
      setAuthToken(data.token);
      setCurrentUser(data.user);
      setNeedsSetup(false);
      setLoginPassword('');
      setActiveTab('overview');
    } catch {
      setAuthError('Không thể kết nối tới máy chủ xác thực.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    try {
      if (authToken) {
        await fetch('/api/admin/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${authToken}` },
        });
      }
    } finally {
      setAuthToken('');
      setCurrentUser(null);
      setNotice(null);
    }
  };

  const showSuccess = (text: string) => setNotice({ kind: 'ok', text });
  const showError = (err: unknown) =>
    setNotice({ kind: 'err', text: err instanceof Error ? err.message : 'Thao tác thất bại.' });

  /* ==========================================================================
   * AUTH GATE SCREEN
   * ========================================================================== */
  if (authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#181A1D] p-6 text-white">
        <p className="font-mono text-[14px] text-[#A8AAAD]">Đang kiểm tra trạng thái quản trị...</p>
      </div>
    );
  }

  if (!currentUser || !authToken) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-[#181A1D] p-6 text-[#F4F4F2]">
        <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="bg-white px-2.5 py-1.5">
              <img
                src={IMAGES.brand.logo.src}
                alt="VINALSTAR"
                className="h-6 w-auto object-contain"
              />
            </span>
            <span className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#A8AAAD]">
              BRAND HUB CMS
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-1.5 text-[14px] text-[#A8AAAD] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Về trang chủ</span>
          </button>
        </div>

        <div className="mx-auto my-10 w-full max-w-[460px] border border-white/15 bg-[#202124] p-7 md:p-9">
          <div className="flex items-center gap-2 font-mono text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#ef5362]">
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            <span>{needsSetup ? 'THIẾT LẬP QUẢN TRỊ LẦN ĐẦU' : 'ĐĂNG NHẬP HỆ THỐNG QUẢN TRỊ'}</span>
          </div>

          <h1 className="mt-3 text-[24px] font-bold text-white">
            {needsSetup ? 'Tạo mật khẩu Super Admin' : 'VINALSTAR Brand Hub Admin'}
          </h1>
          <p className="mt-2 text-[14.5px] leading-[1.6] text-[#A8AAAD]">
            {needsSetup
              ? 'Hệ thống chưa thiết lập mật khẩu quản trị. Hãy đặt mật khẩu tối thiểu 8 ký tự để kích hoạt bảng điều khiển nội bộ.'
              : envPasscodeConfigured
                ? 'Đăng nhập bằng mật khẩu quản trị đã cấu hình hoặc tài khoản nhân sự được phân quyền.'
                : 'Đăng nhập bằng email và mật khẩu tài khoản quản trị đã thiết lập.'}
          </p>

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
            {needsSetup && (
              <div>
                <label htmlFor="adm-fullname" className="block text-[13px] font-semibold text-[#D0D3D6]">
                  Họ và tên quản trị viên
                </label>
                <input
                  id="adm-fullname"
                  type="text"
                  required
                  value={loginFullName}
                  onChange={(e) => setLoginFullName(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full border border-white/20 bg-[#15171A] px-3.5 text-[15px] text-white outline-none focus:border-[#ef5362]"
                />
              </div>
            )}

            <div>
              <label htmlFor="adm-email" className="block text-[13px] font-semibold text-[#D0D3D6]">
                Email quản trị
              </label>
              <input
                id="adm-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full border border-white/20 bg-[#15171A] px-3.5 text-[15px] text-white outline-none focus:border-[#ef5362]"
              />
            </div>

            <div>
              <label htmlFor="adm-password" className="block text-[13px] font-semibold text-[#D0D3D6]">
                {needsSetup ? 'Đặt mật khẩu mới (tối thiểu 8 ký tự)' : 'Mật khẩu quản trị'}
              </label>
              <input
                id="adm-password"
                type="password"
                required
                minLength={needsSetup ? 8 : 1}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 min-h-[44px] w-full border border-white/20 bg-[#15171A] px-3.5 text-[15px] text-white outline-none focus:border-[#ef5362]"
              />
            </div>

            {authError && (
              <p role="alert" className="border border-[#ef5362] bg-[#C8202F]/15 px-3.5 py-2.5 text-[13.5px] text-[#ffb3ba]">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="btn-primary mt-2 w-full justify-center py-3 text-[15px]"
            >
              {authBusy
                ? 'Đang xác thực...'
                : needsSetup
                  ? 'Kích hoạt tài khoản Super Admin'
                  : 'Đăng nhập bảng quản trị'}
            </button>
          </form>
        </div>

        <p className="text-center font-mono text-[12px] text-[#6E7278]">
          VINALSTAR Automotive Brand Hub • Khu vực quản trị nội bộ (noindex)
        </p>
      </div>
    );
  }

  /* ==========================================================================
   * AUTHENTICATED ADMIN CONSOLE
   * ========================================================================== */
  const visibleNavItems = NAV_ITEMS.filter((item) =>
    canAccessResource(currentUser.role, item.key, 'read')
  );
  const canWrite = (res: AdminResource) => canAccessResource(currentUser.role, res, 'write');
  const canDelete = (res: AdminResource) => canAccessResource(currentUser.role, res, 'delete');

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F4F2] text-[#202124] lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full shrink-0 border-b border-white/10 bg-[#202124] text-[#F4F4F2] lg:w-[270px] lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="bg-white px-2 py-1">
              <img src={IMAGES.brand.logo.src} alt="VINALSTAR" className="h-5 w-auto" />
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#ef5362]">
              CMS
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="text-[12.5px] font-medium text-[#A8AAAD] hover:text-white"
          >
            Xem site ↗
          </button>
        </div>

        <div className="border-b border-white/10 px-5 py-4">
          <p className="text-[14px] font-bold text-white">{currentUser.fullName}</p>
          <p className="truncate font-mono text-[11.5px] text-[#A8AAAD]">{currentUser.email}</p>
          <span className="mt-2 inline-block border border-[#ef5362]/50 bg-[#C8202F]/20 px-2 py-0.5 font-mono text-[10.5px] font-bold uppercase text-[#ffb3ba]">
            {ROLE_DEFINITIONS[currentUser.role]?.label || currentUser.role}
          </span>
        </div>

        <nav aria-label="Menu quản trị hệ thống" className="flex overflow-x-auto p-2 lg:block lg:space-y-0.5">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setNotice(null);
                  setActiveTab(item.key);
                }}
                className={`flex shrink-0 items-center gap-2.5 px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors lg:w-full ${
                  active
                    ? 'bg-[#C8202F] text-white'
                    : 'text-[#C7C9CC] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 border border-white/20 px-3 py-2 text-[13.5px] font-semibold text-[#D0D3D6] hover:border-[#ef5362] hover:text-white"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 overflow-auto p-5 md:p-8">
        <div className="mx-auto max-w-[1200px]">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCDFE3] pb-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--do)]">
                VINALSTAR BRAND HUB ADMINISTRATION
              </p>
              <h1 className="mt-1 text-[24px] font-bold">
                {NAV_ITEMS.find((i) => i.key === activeTab)?.label}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => void loadTabData(activeTab)}
              disabled={loadingTab}
              className="btn-outline px-4 text-[13.5px]"
            >
              <RefreshCw className={`h-4 w-4 ${loadingTab ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Làm mới dữ liệu</span>
            </button>
          </div>

          {notice && (
            <div
              role="status"
              className={`mt-4 flex items-center justify-between border px-4 py-3 text-[14px] font-medium ${
                notice.kind === 'ok'
                  ? 'border-[#146c43] bg-[#eaf7f0] text-[#146c43]'
                  : 'border-[var(--do)] bg-[#fdf2f2] text-[var(--do)]'
              }`}
            >
              <span>{notice.text}</span>
              <button type="button" onClick={() => setNotice(null)} className="text-[12px] underline">
                Đóng
              </button>
            </div>
          )}

          {/* TAB CONTENT */}
          <div className="mt-6">
            {activeTab === 'overview' && overview && <OverviewTab data={overview} onSwitchTab={setActiveTab} />}

            {activeTab === 'inquiries' && (
              <InquiriesTab
                inquiries={adminInquiries}
                canWrite={canWrite('inquiries')}
                onUpdate={async (id, status, internalNotes) => {
                  try {
                    await apiFetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
                      method: 'PATCH',
                      body: JSON.stringify({ status, internalNotes }),
                    });
                    showSuccess(`Đã cập nhật trạng thái hồ sơ ${id}.`);
                    await loadTabData('inquiries');
                  } catch (err) {
                    showError(err);
                  }
                }}
              />
            )}

            {activeTab === 'products' && (
              <ProductsTab
                products={adminProducts}
                canWrite={canWrite('products')}
                canDelete={canDelete('products')}
                onSave={async (payload) => {
                  try {
                    await apiFetch('/api/admin/products', {
                      method: 'POST',
                      body: JSON.stringify(payload),
                    });
                    showSuccess('Đã lưu sản phẩm và đồng bộ ra trang công khai.');
                    await Promise.all([loadTabData('products'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
                onDelete={async (slug) => {
                  try {
                    await apiFetch(`/api/admin/products/${encodeURIComponent(slug)}`, {
                      method: 'DELETE',
                    });
                    showSuccess(`Đã xóa sản phẩm ${slug}.`);
                    await Promise.all([loadTabData('products'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
              />
            )}

            {activeTab === 'categories' && (
              <CategoriesTab
                categories={adminCategories}
                canWrite={canWrite('categories')}
                onSave={async (payload) => {
                  try {
                    await apiFetch('/api/admin/categories', {
                      method: 'POST',
                      body: JSON.stringify(payload),
                    });
                    showSuccess('Đã lưu danh mục sản phẩm.');
                    await Promise.all([loadTabData('categories'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
              />
            )}

            {activeTab === 'technology' && (
              <TechnologyTab
                technologies={adminTech}
                fitments={adminFitments}
                canWrite={canWrite('technology')}
                onAddFitment={async (payload) => {
                  try {
                    await apiFetch('/api/admin/technology/fitment', {
                      method: 'POST',
                      body: JSON.stringify(payload),
                    });
                    showSuccess('Đã thêm cấu hình tương thích xe vào công cụ Tra cứu xe.');
                    await Promise.all([loadTabData('technology'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
              />
            )}

            {activeTab === 'articles' && (
              <ArticlesTab
                articles={adminArticles}
                news={adminNews}
                canWrite={canWrite('articles')}
                canDelete={canDelete('articles')}
                onSave={async (payload) => {
                  try {
                    await apiFetch('/api/admin/articles', {
                      method: 'POST',
                      body: JSON.stringify(payload),
                    });
                    showSuccess('Đã xuất bản bài viết vào Trung tâm Kiến thức / Tin tức.');
                    await Promise.all([loadTabData('articles'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
                onDelete={async (slug) => {
                  try {
                    await apiFetch(`/api/admin/articles/${encodeURIComponent(slug)}`, {
                      method: 'DELETE',
                    });
                    showSuccess(`Đã xóa bài viết ${slug}.`);
                    await Promise.all([loadTabData('articles'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
              />
            )}

            {activeTab === 'media' && (
              <MediaTab
                assets={adminMedia}
                canWrite={canWrite('media')}
                onAdd={async (payload) => {
                  try {
                    await apiFetch('/api/admin/media', {
                      method: 'POST',
                      body: JSON.stringify(payload),
                    });
                    showSuccess('Đã đăng ký tài nguyên mới vào Brand Media Center.');
                    await Promise.all([loadTabData('media'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
              />
            )}

            {activeTab === 'dealers' && (
              <DealersTab
                dealers={adminDealers}
                canWrite={canWrite('dealers')}
                canDelete={canDelete('dealers')}
                onSave={async (payload) => {
                  try {
                    await apiFetch('/api/admin/dealers', {
                      method: 'POST',
                      body: JSON.stringify(payload),
                    });
                    showSuccess('Đã cập nhật đại lý và đồng bộ ra bản đồ Tìm đại lý.');
                    await Promise.all([loadTabData('dealers'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
                onDelete={async (id) => {
                  try {
                    await apiFetch(`/api/admin/dealers/${id}`, { method: 'DELETE' });
                    showSuccess('Đã gỡ bỏ điểm phân phối.');
                    await Promise.all([loadTabData('dealers'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
              />
            )}

            {activeTab === 'seo' && (
              <SeoTab
                seoOverrides={adminSeoOverrides}
                campaigns={adminCampaigns}
                canWrite={canWrite('seo')}
                onSaveSeo={async (payload) => {
                  try {
                    await apiFetch('/api/admin/seo', {
                      method: 'POST',
                      body: JSON.stringify(payload),
                    });
                    showSuccess(`Đã cập nhật thẻ SEO cho đường dẫn ${payload.routePath}.`);
                    await Promise.all([loadTabData('seo'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
                onToggleCampaign={async (slug, active) => {
                  try {
                    await apiFetch(`/api/admin/campaigns/${encodeURIComponent(slug)}`, {
                      method: 'PATCH',
                      body: JSON.stringify({ active }),
                    });
                    showSuccess('Đã cập nhật trạng thái chiến dịch.');
                    await Promise.all([loadTabData('seo'), refreshPublicData()]);
                  } catch (err) {
                    showError(err);
                  }
                }}
              />
            )}

            {activeTab === 'users' && (
              <UsersTab
                users={adminUsers}
                canWrite={canWrite('users')}
                onCreateUser={async (payload) => {
                  try {
                    await apiFetch('/api/admin/users', {
                      method: 'POST',
                      body: JSON.stringify(payload),
                    });
                    showSuccess(`Đã tạo tài khoản ${payload.email}.`);
                    await loadTabData('users');
                  } catch (err) {
                    showError(err);
                  }
                }}
                onPatchUser={async (id, patch) => {
                  try {
                    await apiFetch(`/api/admin/users/${encodeURIComponent(id)}`, {
                      method: 'PATCH',
                      body: JSON.stringify(patch),
                    });
                    showSuccess('Đã cập nhật phân quyền người dùng.');
                    await loadTabData('users');
                  } catch (err) {
                    showError(err);
                  }
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * SUB-TABS
 * ============================================================================ */

function OverviewTab({
  data,
  onSwitchTab,
}: {
  data: OverviewPayload;
  onSwitchTab: (tab: AdminResource) => void;
}) {
  const kpis = [
    { label: 'Sản phẩm SKU', value: data.stats.products, tab: 'products' as const },
    { label: 'Xe đã xác minh', value: data.stats.vehicleFitments, tab: 'technology' as const },
    { label: 'Yêu cầu mới', value: data.stats.inquiriesNew, tab: 'inquiries' as const },
    { label: 'Hồ sơ đại lý B2B', value: data.stats.dealerApplications, tab: 'inquiries' as const },
    { label: 'Điểm phân phối', value: data.stats.dealers, tab: 'dealers' as const },
    { label: 'Bài viết & Tin tức', value: data.stats.articles, tab: 'articles' as const },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {kpis.map((k) => (
          <button
            key={k.label}
            type="button"
            onClick={() => onSwitchTab(k.tab)}
            className="border border-[#DCDFE3] bg-white p-4 text-left transition-colors hover:border-[#202124]"
          >
            <p className="font-mono text-[11px] font-bold uppercase text-[#6E7278]">{k.label}</p>
            <p className="mt-2 font-mono text-[28px] font-bold text-[#202124]">{k.value}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-[#DCDFE3] bg-white p-5 lg:col-span-5">
          <h2 className="text-[17px] font-bold">Thống kê chuyển đổi nội bộ (1st-Party)</h2>
          {Object.keys(data.eventCounts).length > 0 ? (
            <dl className="mt-4 divide-y divide-[#ECEEEF]">
              {Object.entries(data.eventCounts).map(([ev, count]) => (
                <div key={ev} className="flex items-center justify-between py-2.5 text-[14px]">
                  <dt className="font-mono text-[#5F6368]">{ev}</dt>
                  <dd className="font-mono font-bold text-[#202124]">{count}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 text-[14px] text-[#5F6368]">Chưa ghi nhận sự kiện chuyển đổi nào.</p>
          )}
        </div>

        <div className="border border-[#DCDFE3] bg-white p-5 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-bold">Yêu cầu khách hàng & B2B gần nhất</h2>
            <button
              type="button"
              onClick={() => onSwitchTab('inquiries')}
              className="text-[13px] font-semibold text-[var(--do)] hover:underline"
            >
              Quản lý tất cả →
            </button>
          </div>
          {data.recentInquiries.length > 0 ? (
            <div className="mt-4 divide-y divide-[#ECEEEF]">
              {data.recentInquiries.map((inq) => (
                <div key={inq.id} className="py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[12px] font-bold text-[var(--do)]">
                      {INQUIRY_TYPE_LABELS[inq.formType]} • {inq.id}
                    </span>
                    <span className="font-mono text-[11.5px] text-[#5F6368]">
                      {STATUS_LABELS[inq.status]}
                    </span>
                  </div>
                  <p className="mt-1 text-[14.5px] font-semibold">
                    {inq.fullName} ({inq.phone}) — {inq.province}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[13.5px] text-[#5F6368]">{inq.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-[14px] text-[#5F6368]">
              Chưa có yêu cầu khách hàng mới. Các biểu mẫu gửi từ /lien-he, /ho-tro và /dai-ly sẽ tự
              động xuất hiện tại đây.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function InquiriesTab({
  inquiries,
  canWrite,
  onUpdate,
}: {
  inquiries: InquiryItem[];
  canWrite: boolean;
  onUpdate: (id: string, status: InquiryItem['status'], internalNotes: string) => Promise<void>;
}) {
  const [filterType, setFilterType] = useState<string>('all');
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});

  const visible = inquiries.filter((i) => filterType === 'all' || i.formType === filterType);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: `Tất cả (${inquiries.length})` },
          { key: 'dealer', label: 'Hợp tác Đại lý (B2B)' },
          { key: 'contact', label: 'Tư vấn sản phẩm' },
          { key: 'technical', label: 'Kỹ thuật' },
          { key: 'warranty', label: 'Bảo hành' },
        ].map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilterType(f.key)}
            className={`px-3.5 py-2 text-[13px] font-semibold ${
              filterType === f.key
                ? 'bg-[#202124] text-white'
                : 'border border-[#DCDFE3] bg-white text-[#202124]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="border border-[#DCDFE3] bg-white p-8 text-[14.5px] text-[#5F6368]">
          Chưa có hồ sơ yêu cầu nào trong nhóm này.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((inq) => (
            <div key={inq.id} className="border border-[#DCDFE3] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECEEEF] pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-[#202124] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    {inq.id}
                  </span>
                  <span className="font-mono text-[12px] font-bold text-[var(--do)]">
                    {INQUIRY_TYPE_LABELS[inq.formType]}
                  </span>
                </div>
                <span className="font-mono text-[12px] text-[#5F6368]">
                  {new Date(inq.createdAt).toLocaleString('vi-VN')}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="space-y-1.5 text-[14px] lg:col-span-7">
                  <p className="text-[16px] font-bold">
                    {inq.fullName} — <span className="tabular-nums">{inq.phone}</span> ({inq.province})
                  </p>
                  {inq.companyName && (
                    <p className="text-[#5F6368]">
                      <strong>Đơn vị:</strong> {inq.companyName}{' '}
                      {inq.businessType ? `(${inq.businessType})` : ''}
                    </p>
                  )}
                  {inq.expectedVolume && (
                    <p className="text-[#5F6368]">
                      <strong>Quy mô dự kiến:</strong> {inq.expectedVolume}
                    </p>
                  )}
                  <p className="pt-1 leading-[1.6] text-[#202124]">{inq.message}</p>
                </div>

                <div className="space-y-2.5 border-t border-[#ECEEEF] pt-3 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                  <label className="block font-mono text-[11px] font-bold uppercase text-[#5F6368]">
                    Trạng thái xử lý
                  </label>
                  <select
                    disabled={!canWrite}
                    value={inq.status}
                    onChange={(e) =>
                      void onUpdate(
                        inq.id,
                        e.target.value as InquiryItem['status'],
                        draftNotes[inq.id] ?? inq.internalNotes
                      )
                    }
                    className="min-h-[38px] w-full border border-[#DCDFE3] bg-white px-3 text-[13.5px]"
                  >
                    {Object.entries(STATUS_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    disabled={!canWrite}
                    value={draftNotes[inq.id] ?? inq.internalNotes}
                    onChange={(e) =>
                      setDraftNotes((prev) => ({ ...prev, [inq.id]: e.target.value }))
                    }
                    placeholder="Ghi chú nội bộ CSKH..."
                    className="min-h-[38px] w-full border border-[#DCDFE3] px-3 text-[13.5px]"
                  />

                  {canWrite && (
                    <button
                      type="button"
                      onClick={() =>
                        void onUpdate(inq.id, inq.status, draftNotes[inq.id] ?? inq.internalNotes)
                      }
                      className="btn-outline w-full justify-center py-1.5 text-[13px]"
                    >
                      Lưu ghi chú
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductsTab({
  products,
  canWrite,
  canDelete,
  onSave,
  onDelete,
}: {
  products: Product[];
  canWrite: boolean;
  canDelete: boolean;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
  onDelete: (slug: string) => Promise<void>;
}) {
  const [tenNhom, setTenNhom] = useState('');
  const [tenDong, setTenDong] = useState('');
  const [ma, setMa] = useState('');
  const [danhMucSlug, setDanhMucSlug] = useState('he-thong-gat-mua');
  const [cauNgan, setCauNgan] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const catName =
      danhMucSlug === 'he-thong-gat-mua'
        ? 'Hệ thống gạt mưa'
        : danhMucSlug === 'loc-khi-noi-that'
          ? 'Lọc khí khoang lái'
          : 'Chăm sóc & Phục hồi kính';
    await onSave({
      ten_nhom: tenNhom,
      ten_dong: tenDong || tenNhom,
      ma,
      danh_muc_slug: danhMucSlug,
      danh_muc_ten: catName,
      cau_ngan: cauNgan,
      mo_ta_ngan: cauNgan,
      san_pham_moi: true,
    });
    setTenNhom('');
    setTenDong('');
    setMa('');
    setCauNgan('');
  };

  return (
    <div className="space-y-6">
      {canWrite && (
        <form onSubmit={handleSubmit} className="border border-[#DCDFE3] bg-white p-5">
          <h2 className="flex items-center gap-2 text-[16px] font-bold">
            <Plus className="h-4 w-4 text-[var(--do)]" />
            <span>Thêm / Cập nhật sản phẩm SKU</span>
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <input
              required
              value={tenNhom}
              onChange={(e) => setTenNhom(e.target.value)}
              placeholder="Tên ngắn sản phẩm *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              value={tenDong}
              onChange={(e) => setTenDong(e.target.value)}
              placeholder="Tên đầy đủ dòng sản phẩm"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              required
              value={ma}
              onChange={(e) => setMa(e.target.value)}
              placeholder="Mã SKU (vd: VN-GMTM-PRO) *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 font-mono text-[14px]"
            />
            <select
              value={danhMucSlug}
              onChange={(e) => setDanhMucSlug(e.target.value)}
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            >
              <option value="he-thong-gat-mua">Hệ thống gạt mưa</option>
              <option value="loc-khi-noi-that">Lọc khí khoang lái</option>
              <option value="cham-soc-kinh-lai">Chăm sóc & Phục hồi kính</option>
            </select>
            <input
              required
              value={cauNgan}
              onChange={(e) => setCauNgan(e.target.value)}
              placeholder="Mô tả kỹ thuật ngắn *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px] md:col-span-2"
            />
          </div>
          <button type="submit" className="btn-primary mt-4 px-5 py-2 text-[14px]">
            Lưu sản phẩm
          </button>
        </form>
      )}

      <div className="overflow-x-auto border border-[#DCDFE3] bg-white">
        <table className="w-full min-w-[640px] text-left text-[14px]">
          <thead className="border-b border-[#DCDFE3] bg-[#F4F4F2] font-mono text-[11.5px] uppercase text-[#5F6368]">
            <tr>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Tên sản phẩm</th>
              <th className="px-4 py-3">Danh mục</th>
              <th className="px-4 py-3">Slug</th>
              {canDelete && <th className="px-4 py-3 text-right">Thao tác</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECEEEF]">
            {products.map((p) => (
              <tr key={p.slug}>
                <td className="px-4 py-3 font-mono font-bold text-[var(--do)]">{p.ma}</td>
                <td className="px-4 py-3 font-semibold">{p.ten_dong}</td>
                <td className="px-4 py-3 text-[#5F6368]">{p.danh_muc_ten}</td>
                <td className="px-4 py-3 font-mono text-[12.5px] text-[#5F6368]">{p.slug}</td>
                {canDelete && (
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => void onDelete(p.slug)}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--do)] hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Xóa</span>
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CategoriesTab({
  categories,
  canWrite,
  onSave,
}: {
  categories: ProductCategory[];
  canWrite: boolean;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [name, setName] = useState('');
  const [englishName, setEnglishName] = useState('');
  const [shortDescription, setShortDescription] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSave({ name, englishName, shortDescription });
    setName('');
    setEnglishName('');
    setShortDescription('');
  };

  return (
    <div className="space-y-6">
      {canWrite && (
        <form onSubmit={handleSubmit} className="border border-[#DCDFE3] bg-white p-5">
          <h2 className="text-[16px] font-bold">Thêm / Cập nhật danh mục giải pháp</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tên danh mục (Tiếng Việt) *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              value={englishName}
              onChange={(e) => setEnglishName(e.target.value)}
              placeholder="English Name"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              required
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Mô tả ngắn *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
          </div>
          <button type="submit" className="btn-primary mt-4 px-5 py-2 text-[14px]">
            Lưu danh mục
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {categories.map((cat) => (
          <div key={cat.slug} className="border border-[#DCDFE3] bg-white p-5">
            <p className="font-mono text-[11px] font-bold uppercase text-[var(--do)]">{cat.slug}</p>
            <h3 className="mt-1 text-[17px] font-bold">{cat.name}</h3>
            <p className="mt-1 text-[13.5px] text-[#5F6368]">{cat.shortDescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TechnologyTab({
  technologies,
  fitments,
  canWrite,
  onAddFitment,
}: {
  technologies: MaterialTechnology[];
  fitments: VehicleFitmentRecord[];
  canWrite: boolean;
  onAddFitment: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [yearRange, setYearRange] = useState('');
  const [version, setVersion] = useState('');
  const [driverInch, setDriverInch] = useState('24');
  const [passInch, setPassInch] = useState('16');
  const [filterDim, setFilterDim] = useState('215 × 190 × 29 mm');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const dIn = Number(driverInch) || 24;
    const pIn = Number(passInch) || 16;
    await onAddFitment({
      make,
      model,
      yearRange,
      version,
      wiperDriverInch: dIn,
      wiperDriverMm: dIn * 25,
      wiperPassengerInch: pIn,
      wiperPassengerMm: pIn * 25,
      cabinFilterCode: 'VN-LGDH',
      cabinFilterDimensionMm: filterDim,
    });
    setMake('');
    setModel('');
    setYearRange('');
    setVersion('');
  };

  return (
    <div className="space-y-6">
      <div className="border border-[#DCDFE3] bg-white p-5">
        <h2 className="text-[16px] font-bold">6 Nền tảng Vật liệu Kỹ thuật ({technologies.length})</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {technologies.map((t) => (
            <div key={t.id} className="border border-[#ECEEEF] bg-[#F4F4F2] p-3.5">
              <span className="font-mono text-[11px] font-bold text-[var(--do)]">
                {t.code} • {t.shortName}
              </span>
              <p className="mt-1 text-[14px] font-semibold">{t.name}</p>
            </div>
          ))}
        </div>
      </div>

      {canWrite && (
        <form onSubmit={handleSubmit} className="border border-[#DCDFE3] bg-white p-5">
          <h2 className="text-[16px] font-bold">Bổ sung cấu hình tương thích xe đã xác minh</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
            <input
              required
              value={make}
              onChange={(e) => setMake(e.target.value)}
              placeholder="Hãng xe (vd: Subaru) *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              required
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="Dòng xe (vd: Forester) *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              required
              value={yearRange}
              onChange={(e) => setYearRange(e.target.value)}
              placeholder="Đời xe (vd: 2019 – 2025) *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              placeholder="Phiên bản"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              value={driverInch}
              onChange={(e) => setDriverInch(e.target.value)}
              placeholder="Cỡ gạt lái (inch)"
              className="min-h-[40px] border border-[#DCDFE3] px-3 font-mono text-[14px]"
            />
            <input
              value={passInch}
              onChange={(e) => setPassInch(e.target.value)}
              placeholder="Cỡ gạt phụ (inch)"
              className="min-h-[40px] border border-[#DCDFE3] px-3 font-mono text-[14px]"
            />
            <input
              value={filterDim}
              onChange={(e) => setFilterDim(e.target.value)}
              placeholder="Cỡ lọc gió D×R×C mm"
              className="min-h-[40px] border border-[#DCDFE3] px-3 font-mono text-[14px] md:col-span-2"
            />
          </div>
          <button type="submit" className="btn-primary mt-4 px-5 py-2 text-[14px]">
            Thêm cấu hình xe
          </button>
        </form>
      )}

      <div className="overflow-x-auto border border-[#DCDFE3] bg-white">
        <table className="w-full min-w-[680px] text-left text-[13.5px]">
          <thead className="border-b border-[#DCDFE3] bg-[#F4F4F2] font-mono text-[11px] uppercase text-[#5F6368]">
            <tr>
              <th className="px-4 py-3">Hãng / Dòng xe</th>
              <th className="px-4 py-3">Đời xe</th>
              <th className="px-4 py-3">Gạt mưa</th>
              <th className="px-4 py-3">Lọc gió</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECEEEF]">
            {fitments.map((f) => (
              <tr key={f.id}>
                <td className="px-4 py-2.5 font-semibold">
                  {f.make} {f.model}
                </td>
                <td className="px-4 py-2.5 text-[#5F6368]">{f.yearRange}</td>
                <td className="px-4 py-2.5 font-mono">
                  {f.wiperDriverInch}" / {f.wiperPassengerInch}"
                </td>
                <td className="px-4 py-2.5 font-mono">
                  {f.cabinFilterCode} ({f.cabinFilterDimensionMm})
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ArticlesTab({
  articles,
  news,
  canWrite,
  canDelete,
  onSave,
  onDelete,
}: {
  articles: Article[];
  news: Article[];
  canWrite: boolean;
  canDelete: boolean;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
  onDelete: (slug: string) => Promise<void>;
}) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [loaiBai, setLoaiBai] = useState<'knowledge' | 'news'>('knowledge');
  const [chuyenMuc, setChuyenMuc] = useState('bao-duong-dinh-ky');
  const [contentText, setContentText] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSave({
      tieu_de: title,
      tom_tat: summary,
      loai_bai: loaiBai,
      chuyen_muc: loaiBai === 'news' ? 'tin-tuc-cau-chuyen' : chuyenMuc,
      contentText,
    });
    setTitle('');
    setSummary('');
    setContentText('');
  };

  const all = [...articles, ...news];

  return (
    <div className="space-y-6">
      {canWrite && (
        <form onSubmit={handleSubmit} className="border border-[#DCDFE3] bg-white p-5">
          <h2 className="text-[16px] font-bold">Xuất bản bài viết Kiến thức / Tin tức mới</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tiêu đề bài viết *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px] md:col-span-2"
            />
            <select
              value={loaiBai}
              onChange={(e) => setLoaiBai(e.target.value as 'knowledge' | 'news')}
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            >
              <option value="knowledge">Trung tâm Kiến thức (/kien-thuc)</option>
              <option value="news">Tin tức & Câu chuyện (/tin-tuc)</option>
            </select>
            <select
              value={chuyenMuc}
              onChange={(e) => setChuyenMuc(e.target.value)}
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            >
              <option value="bao-duong-dinh-ky">Bảo dưỡng định kỳ</option>
              <option value="huong-dan-gat-mua">Hướng dẫn Gạt mưa</option>
              <option value="huong-dan-loc-gio">Hướng dẫn Lọc gió</option>
              <option value="cham-soc-kinh-lai">Chăm sóc kính lái</option>
              <option value="huong-dan-tu-thao-tac">Hướng dẫn tự thao tác</option>
              <option value="bai-viet-ky-thuat">Bài viết kỹ thuật</option>
            </select>
            <input
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Tóm tắt ngắn (Meta description) *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px] md:col-span-2"
            />
            <textarea
              rows={3}
              value={contentText}
              onChange={(e) => setContentText(e.target.value)}
              placeholder="Nội dung chi tiết (ngăn đoạn bằng dòng trống)..."
              className="border border-[#DCDFE3] p-3 text-[14px] md:col-span-2"
            />
          </div>
          <button type="submit" className="btn-primary mt-4 px-5 py-2 text-[14px]">
            Xuất bản bài viết
          </button>
        </form>
      )}

      <div className="divide-y divide-[#ECEEEF] border border-[#DCDFE3] bg-white">
        {all.map((a) => (
          <div key={a.slug} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase text-[var(--do)]">
                {a.chuyen_muc || 'kiến thức'} • {a.ngay}
              </p>
              <p className="mt-0.5 text-[15px] font-semibold">{a.tieu_de}</p>
            </div>
            {canDelete && (
              <button
                type="button"
                onClick={() => void onDelete(a.slug)}
                className="text-[13px] font-semibold text-[var(--do)] hover:underline"
              >
                Xóa
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function MediaTab({
  assets,
  canWrite,
  onAdd,
}: {
  assets: BrandMediaAsset[];
  canWrite: boolean;
  onAdd: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('Ảnh studio sản phẩm');
  const [format, setFormat] = useState('WEBP');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onAdd({ title, url, category, format, description });
    setTitle('');
    setUrl('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      {canWrite && (
        <form onSubmit={handleSubmit} className="border border-[#DCDFE3] bg-white p-5">
          <h2 className="text-[16px] font-bold">Đăng ký tài nguyên vào Brand Media Center</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tên tài nguyên *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Đường dẫn hợp lệ (/images/... hoặc https://...) *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 font-mono text-[13.5px]"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            >
              <option value="Logo & Nhận diện">Logo & Nhận diện</option>
              <option value="Tài liệu kỹ thuật">Tài liệu kỹ thuật</option>
              <option value="Ảnh studio sản phẩm">Ảnh studio sản phẩm</option>
            </select>
            <input
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              placeholder="Định dạng (WEBP, PDF, PNG)"
              className="min-h-[40px] border border-[#DCDFE3] px-3 font-mono text-[14px]"
            />
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả tài nguyên"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px] md:col-span-2"
            />
          </div>
          <button type="submit" className="btn-primary mt-4 px-5 py-2 text-[14px]">
            Lưu tài nguyên
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {assets.map((m) => (
          <div key={m.id} className="border border-[#DCDFE3] bg-white p-4">
            <span className="font-mono text-[11px] font-bold uppercase text-[var(--do)]">
              {m.category} • {m.format}
            </span>
            <p className="mt-1 font-semibold">{m.title}</p>
            <p className="mt-1 truncate font-mono text-[12px] text-[#5F6368]">{m.url}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DealersTab({
  dealers,
  canWrite,
  canDelete,
  onSave,
  onDelete,
}: {
  dealers: DealerRecord[];
  canWrite: boolean;
  canDelete: boolean;
  onSave: (payload: Record<string, unknown>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}) {
  const [name, setName] = useState('');
  const [province, setProvince] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [servicesOffered, setServicesOffered] = useState('Phân phối & Lắp đặt phụ kiện VINALSTAR');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSave({ name, province, address, phone, servicesOffered });
    setName('');
    setProvince('');
    setAddress('');
    setPhone('');
  };

  return (
    <div className="space-y-6">
      {canWrite && (
        <form onSubmit={handleSubmit} className="border border-[#DCDFE3] bg-white p-5">
          <h2 className="text-[16px] font-bold">Thêm đại lý ủy quyền vào bản đồ Tìm đại lý</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tên đại lý / Gara ủy quyền *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              required
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              placeholder="Tỉnh / Thành phố (vd: TP. Hồ Chí Minh) *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Địa chỉ cụ thể *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Số điện thoại liên hệ"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              value={servicesOffered}
              onChange={(e) => setServicesOffered(e.target.value)}
              placeholder="Dịch vụ cung cấp"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px] md:col-span-2"
            />
          </div>
          <button type="submit" className="btn-primary mt-4 px-5 py-2 text-[14px]">
            Lưu đại lý
          </button>
        </form>
      )}

      <div className="divide-y divide-[#ECEEEF] border border-[#DCDFE3] bg-white">
        {dealers.map((d) => (
          <div key={d.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase text-[var(--do)]">
                {d.dealerType} • {d.province}
              </p>
              <p className="mt-0.5 text-[15px] font-bold">{d.name}</p>
              <p className="text-[13.5px] text-[#5F6368]">
                {d.address} • {d.phone}
              </p>
            </div>
            {canDelete && d.id > 3 && (
              <button
                type="button"
                onClick={() => void onDelete(d.id)}
                className="text-[13px] font-semibold text-[var(--do)] hover:underline"
              >
                Gỡ đại lý
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SeoTab({
  seoOverrides,
  campaigns,
  canWrite,
  onSaveSeo,
  onToggleCampaign,
}: {
  seoOverrides: SeoOverrideItem[];
  campaigns: CampaignLandingPage[];
  canWrite: boolean;
  onSaveSeo: (payload: { routePath: string; title: string; description: string }) => Promise<void>;
  onToggleCampaign: (slug: string, active: boolean) => Promise<void>;
}) {
  const [routePath, setRoutePath] = useState('/');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSaveSeo({ routePath, title, description });
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      {canWrite && (
        <form onSubmit={handleSubmit} className="border border-[#DCDFE3] bg-white p-5">
          <h2 className="text-[16px] font-bold">Cấu hình Dynamic Metadata SEO theo đường dẫn</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            <select
              value={routePath}
              onChange={(e) => setRoutePath(e.target.value)}
              className="min-h-[40px] border border-[#DCDFE3] px-3 font-mono text-[13.5px]"
            >
              <option value="/">/ (Trang chủ)</option>
              <option value="/san-pham">/san-pham (Danh mục sản phẩm)</option>
              <option value="/cong-nghe">/cong-nghe (Trung tâm Công nghệ)</option>
              <option value="/tra-cuu-xe">/tra-cuu-xe (Tra cứu theo xe)</option>
              <option value="/dai-ly">/dai-ly (Hệ thống đại lý)</option>
              <option value="/kien-thuc">/kien-thuc (Trung tâm Kiến thức)</option>
              <option value="/ho-tro">/ho-tro (Hỗ trợ & Bảo hành)</option>
            </select>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Meta Title tùy chỉnh *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Meta Description tùy chỉnh *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px] md:col-span-2"
            />
          </div>
          <button type="submit" className="btn-primary mt-4 px-5 py-2 text-[14px]">
            Lưu ghi đè SEO
          </button>
        </form>
      )}

      {seoOverrides.length > 0 && (
        <div className="border border-[#DCDFE3] bg-white p-5">
          <h3 className="text-[15.5px] font-bold">Các đường dẫn đang áp dụng SEO tùy chỉnh</h3>
          <div className="mt-3 divide-y divide-[#ECEEEF]">
            {seoOverrides.map((ov) => (
              <div key={ov.routePath} className="py-2.5">
                <p className="font-mono text-[12.5px] font-bold text-[var(--do)]">{ov.routePath}</p>
                <p className="text-[14px] font-semibold">{ov.title}</p>
                <p className="text-[13px] text-[#5F6368]">{ov.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="border border-[#DCDFE3] bg-white p-5">
        <h3 className="text-[16px] font-bold">Quản lý Chiến dịch Landing Page</h3>
        <div className="mt-3 divide-y divide-[#ECEEEF]">
          {campaigns.map((c) => (
            <div key={c.slug} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-mono text-[12px] text-[var(--do)]">/chien-dich/{c.slug}</p>
                <p className="text-[14.5px] font-semibold">{c.title}</p>
              </div>
              {canWrite && (
                <button
                  type="button"
                  onClick={() => void onToggleCampaign(c.slug, !c.active)}
                  className={`px-3.5 py-1.5 text-[13px] font-semibold ${
                    c.active
                      ? 'bg-[#146c43] text-white'
                      : 'border border-[#DCDFE3] bg-[#F4F4F2] text-[#5F6368]'
                  }`}
                >
                  {c.active ? 'Đang kích hoạt' : 'Đang ẩn'}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function UsersTab({
  users,
  canWrite,
  onCreateUser,
  onPatchUser,
}: {
  users: StaffUserItem[];
  canWrite: boolean;
  onCreateUser: (payload: {
    email: string;
    fullName: string;
    password: string;
    role: AdminRole;
  }) => Promise<void>;
  onPatchUser: (id: string, patch: { role?: AdminRole; active?: boolean }) => Promise<void>;
}) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<AdminRole>('content_editor');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onCreateUser({ email, fullName, password, role });
    setEmail('');
    setFullName('');
    setPassword('');
  };

  return (
    <div className="space-y-6">
      {/* Role Permission Matrix */}
      <div className="border border-[#DCDFE3] bg-white p-5">
        <h2 className="flex items-center gap-2 text-[16px] font-bold">
          <Shield className="h-4 w-4 text-[var(--do)]" />
          <span>Ma trận Phân quyền Vai trò (RBAC)</span>
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {Object.values(ROLE_DEFINITIONS).map((def) => (
            <div key={def.role} className="border border-[#ECEEEF] bg-[#F4F4F2] p-4">
              <p className="font-mono text-[11.5px] font-bold uppercase text-[var(--do)]">
                {def.role}
              </p>
              <p className="mt-1 text-[15px] font-bold">{def.label}</p>
              <p className="mt-1 text-[13.5px] text-[#5F6368]">{def.description}</p>
            </div>
          ))}
        </div>
      </div>

      {canWrite && (
        <form onSubmit={handleSubmit} className="border border-[#DCDFE3] bg-white p-5">
          <h3 className="text-[16px] font-bold">Tạo tài khoản nhân sự mới</h3>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email nhân sự *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Họ và tên *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <input
              required
              type="password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mật khẩu (>= 8 ký tự) *"
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as AdminRole)}
              className="min-h-[40px] border border-[#DCDFE3] px-3 text-[14px]"
            >
              {Object.values(ROLE_DEFINITIONS).map((r) => (
                <option key={r.role} value={r.role}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary mt-4 px-5 py-2 text-[14px]">
            Tạo tài khoản
          </button>
        </form>
      )}

      <div className="divide-y divide-[#ECEEEF] border border-[#DCDFE3] bg-white">
        {users.map((u) => (
          <div key={u.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="text-[15px] font-bold">{u.fullName}</p>
              <p className="font-mono text-[12.5px] text-[#5F6368]">{u.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                disabled={!canWrite}
                value={u.role}
                onChange={(e) => void onPatchUser(u.id, { role: e.target.value as AdminRole })}
                className="min-h-[36px] border border-[#DCDFE3] bg-white px-2.5 text-[13px]"
              >
                {Object.values(ROLE_DEFINITIONS).map((r) => (
                  <option key={r.role} value={r.role}>
                    {r.label}
                  </option>
                ))}
              </select>
              {canWrite && (
                <button
                  type="button"
                  onClick={() => void onPatchUser(u.id, { active: !u.active })}
                  className={`px-3 py-1.5 text-[12.5px] font-semibold ${
                    u.active
                      ? 'bg-[#146c43] text-white'
                      : 'border border-[#DCDFE3] bg-[#F4F4F2] text-[#5F6368]'
                  }`}
                >
                  {u.active ? 'Hoạt động' : 'Đã khóa'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
