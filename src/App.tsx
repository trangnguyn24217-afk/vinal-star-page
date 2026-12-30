import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ConsentBanner } from './components/ConsentBanner';
import { FloatingContactBar } from './components/FloatingContactBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { BackToTopButton } from './components/MotionPrimitives';
import { ProductCompareBar } from './components/ProductCompareBar';
import { ShopeeCartProvider } from './components/ShopeeCartModal';
import { BrandHubProvider, useBrandHub } from './context/BrandHubContext';
import { AboutPage } from './pages/AboutPage';
import { ArticlePage } from './pages/ArticlePage';
import { ArticlesPage } from './pages/ArticlesPage';
import { CampaignLandingPage } from './pages/CampaignLandingPage';
import { CheckupPage } from './pages/CheckupPage';
import { ContactPage } from './pages/ContactPage';
import { DealersPage } from './pages/DealersPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PolicyPage } from './pages/PolicyPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsOverviewPage } from './pages/ProductsOverviewPage';
import { StoriesPage } from './pages/StoriesPage';
import { StoryPage } from './pages/StoryPage';
import { SupportWarrantyPage } from './pages/SupportWarrantyPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { VehicleCompatibilityPage } from './pages/VehicleCompatibilityPage';
import { chuyenCanh } from './utils/chuyenCanh';
import {
  getRouteSeo,
  normalizePathname,
  resolveRedirect,
  resolveRoute,
  type SeoOverrideItem,
} from './utils/siteLogic';
import { loadConsentedTracking, syncDocumentHead, trackPixelPageView } from './utils/tracking';

/** Trang quản trị nặng và khách không dùng tới nên chỉ tải khi mở /admin. */
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

interface AppProps {
  initialPath?: string;
  initialSearch?: string;
}

function splitUrl(rawUrl: string): { pathname: string; search: string; hash: string } {
  const hashIdx = rawUrl.indexOf('#');
  const hash = hashIdx >= 0 ? rawUrl.slice(hashIdx) : '';
  const withoutHash = hashIdx >= 0 ? rawUrl.slice(0, hashIdx) : rawUrl;
  const qIndex = withoutHash.indexOf('?');
  if (qIndex === -1) {
    return { pathname: normalizePathname(withoutHash), search: '', hash };
  }
  return {
    pathname: normalizePathname(withoutHash.slice(0, qIndex)),
    search: withoutHash.slice(qIndex),
    hash,
  };
}

function AppShell({ initialPath, initialSearch }: AppProps) {
  const { products, knowledgeArticles, newsArticles, campaigns, seoOverrides } = useBrandHub();

  const initialLoc = useMemo(() => {
    if (initialPath) {
      const parsed = splitUrl(initialPath);
      return {
        pathname: parsed.pathname,
        search: initialSearch || parsed.search,
      };
    }
    if (typeof window !== 'undefined') {
      return {
        pathname: normalizePathname(window.location.pathname),
        search: window.location.search || '',
      };
    }
    return { pathname: '/', search: '' };
  }, [initialPath, initialSearch]);

  const [locationState, setLocationState] = useState(initialLoc);
  /** Trang quản trị chỉ dựng ở trình duyệt, máy chủ không dựng */
  const [daGan, setDaGan] = useState(false);
  useEffect(() => setDaGan(true), []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const target = resolveRedirect(locationState.pathname);
    if (target) {
      window.history.replaceState({}, '', target);
      setLocationState({ pathname: target, search: '' });
    }
  }, [locationState.pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      setLocationState({
        pathname: normalizePathname(window.location.pathname),
        search: window.location.search || '',
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const seoOverrideMap = useMemo(() => {
    const map: Record<string, SeoOverrideItem> = {};
    for (const item of seoOverrides) {
      map[item.routePath] = {
        title: item.title,
        description: item.description,
        robots: item.robots,
      };
    }
    return map;
  }, [seoOverrides]);

  const resolvedRoute = useMemo(
    () =>
      resolveRoute(
        locationState.pathname,
        products,
        newsArticles,
        knowledgeArticles,
        campaigns
      ),
    [locationState.pathname, products, newsArticles, knowledgeArticles, campaigns]
  );

  const seo = useMemo(
    () =>
      getRouteSeo(locationState.pathname, products, {
        extraArticles: newsArticles,
        knowledgeList: knowledgeArticles,
        campaigns,
        seoOverrides: seoOverrideMap,
      }),
    [locationState.pathname, products, newsArticles, knowledgeArticles, campaigns, seoOverrideMap]
  );

  useEffect(() => {
    loadConsentedTracking();
  }, []);

  useEffect(() => {
    syncDocumentHead(seo);
  }, [seo]);

  const navigate = useCallback((rawTarget: string) => {
    if (typeof window === 'undefined') return;
    const parsed = splitUrl(rawTarget);
    const redirected = resolveRedirect(parsed.pathname);
    const nextPathname = redirected || parsed.pathname;
    const nextSearch = redirected ? '' : parsed.search;
    const nextUrl = `${nextPathname}${nextSearch}${parsed.hash}`;

    const currentUrl = `${normalizePathname(window.location.pathname)}${window.location.search || ''}`;
    if (`${nextPathname}${nextSearch}` === currentUrl && !parsed.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.pushState({}, '', nextUrl);
    trackPixelPageView();
    chuyenCanh(() => {
      setLocationState({ pathname: nextPathname, search: nextSearch });
      if (!parsed.hash) window.scrollTo({ top: 0, behavior: 'instant' });
    });

    if (parsed.hash) {
      const targetId = parsed.hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 420);
    }
  }, []);

  const isAdminRoute = resolvedRoute.page === 'admin';

  if (isAdminRoute) {
    const dangMo = <p className="khung py-20 text-[17px]">Đang mở trang quản trị…</p>;
    return daGan ? (
      <Suspense fallback={dangMo}>
        <AdminPage onNavigate={navigate} />
      </Suspense>
    ) : (
      dangMo
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--trang)] text-[var(--den)]">
      <div aria-hidden="true" className="vach-thuong-hieu" />
      <Header currentPath={locationState.pathname} onNavigate={navigate} />

      <main id="noi-dung-chinh" className="flex-1">
          <div key={`${locationState.pathname}${locationState.search}`}>
            {resolvedRoute.page === 'home' && <HomePage onNavigate={navigate} />}

            {resolvedRoute.page === 'checkup' && (
              <CheckupPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {resolvedRoute.page === 'about' && (
              <AboutPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {resolvedRoute.page === 'technology' && (
              <TechnologyPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {resolvedRoute.page === 'stories' && (
              <StoriesPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {resolvedRoute.page === 'story' && (
              <StoryPage
                story={resolvedRoute.story}
                breadcrumbs={seo.breadcrumbs}
                onNavigate={navigate}
              />
            )}

            {resolvedRoute.page === 'products' && (
              <ProductsOverviewPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {resolvedRoute.page === 'product-detail' && (
              <ProductDetailPage
                product={resolvedRoute.product}
                breadcrumbs={seo.breadcrumbs}
                onNavigate={navigate}
              />
            )}

            {resolvedRoute.page === 'compatibility' && (
              <VehicleCompatibilityPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {resolvedRoute.page === 'dealers' && (
              <DealersPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {resolvedRoute.page === 'support' && (
              <SupportWarrantyPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {resolvedRoute.page === 'campaign' && (
              <CampaignLandingPage
                campaign={resolvedRoute.campaign}
                breadcrumbs={seo.breadcrumbs}
                onNavigate={navigate}
              />
            )}

            {resolvedRoute.page === 'articles' && (
              <ArticlesPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {(resolvedRoute.page === 'article' || resolvedRoute.page === 'news-detail') && (
              <ArticlePage
                article={resolvedRoute.article}
                breadcrumbs={seo.breadcrumbs}
                onNavigate={navigate}
              />
            )}

            {resolvedRoute.page === 'news' && (
              <NewsPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {resolvedRoute.page === 'contact' && (
              <ContactPage breadcrumbs={seo.breadcrumbs} onNavigate={navigate} />
            )}

            {resolvedRoute.page === 'policy' && (
              <PolicyPage
                policy={resolvedRoute.policy}
                breadcrumbs={seo.breadcrumbs}
                onNavigate={navigate}
              />
            )}

            {resolvedRoute.page === 'not-found' && <NotFoundPage onNavigate={navigate} />}
          </div>
      </main>

      <div className="chua-thanh-day bg-[var(--nen-toi)] md:!pb-0">
        <Footer onNavigate={navigate} />
      </div>
      <ProductCompareBar onNavigate={navigate} />
      <FloatingContactBar
        onNavigate={navigate}
        product={resolvedRoute.page === 'product-detail' ? resolvedRoute.product : undefined}
      />
      <BackToTopButton />
      <ConsentBanner />
    </div>
  );
}

export function App(props: AppProps) {
  return (
    <MotionConfig reducedMotion="user">
      <BrandHubProvider>
        <ShopeeCartProvider>
          <AppShell {...props} />
        </ShopeeCartProvider>
      </BrandHubProvider>
    </MotionConfig>
  );
}

export default App;
