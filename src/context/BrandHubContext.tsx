import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { ARTICLES, type Article } from '../data/articles';
import {
  INITIAL_BRAND_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_NEWS,
  type DealerRecord,
  type ProductCategory,
} from '../data/brandHubStore';
import {
  CORE_TECHNOLOGIES,
  INITIAL_CAMPAIGNS,
  INITIAL_DEALERS,
  INITIAL_MEDIA_ASSETS,
  VERIFIED_VEHICLE_FITMENTS,
  type BrandMediaAsset,
  type CampaignLandingPage,
  type MaterialTechnology,
  type VehicleFitmentRecord,
} from '../data/platformData';
import type { Product } from '../data/products';

export interface SeoOverrideItem {
  routePath: string;
  title: string;
  description: string;
  ogImage?: string;
  robots?: string;
  updatedAt?: string;
}

export interface BrandHubContextValue {
  products: Product[];
  categories: ProductCategory[];
  technologies: MaterialTechnology[];
  vehicleFitments: VehicleFitmentRecord[];
  knowledgeArticles: Article[];
  newsArticles: Article[];
  dealers: DealerRecord[];
  mediaAssets: BrandMediaAsset[];
  campaigns: CampaignLandingPage[];
  seoOverrides: SeoOverrideItem[];
  compareSlugs: string[];
  toggleCompareProduct: (slug: string) => void;
  clearCompare: () => void;
  refreshPublicData: () => Promise<void>;
}

const DEFAULT_VALUE: BrandHubContextValue = {
  products: INITIAL_BRAND_PRODUCTS,
  categories: INITIAL_CATEGORIES,
  technologies: CORE_TECHNOLOGIES,
  vehicleFitments: VERIFIED_VEHICLE_FITMENTS,
  knowledgeArticles: ARTICLES,
  newsArticles: INITIAL_NEWS,
  dealers: INITIAL_DEALERS,
  mediaAssets: INITIAL_MEDIA_ASSETS,
  campaigns: INITIAL_CAMPAIGNS,
  seoOverrides: [],
  compareSlugs: [],
  toggleCompareProduct: () => undefined,
  clearCompare: () => undefined,
  refreshPublicData: async () => undefined,
};

const BrandHubContext = createContext<BrandHubContextValue>(DEFAULT_VALUE);

export function BrandHubProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_BRAND_PRODUCTS);
  const [categories, setCategories] = useState<ProductCategory[]>(INITIAL_CATEGORIES);
  const [technologies, setTechnologies] = useState<MaterialTechnology[]>(CORE_TECHNOLOGIES);
  const [vehicleFitments, setVehicleFitments] =
    useState<VehicleFitmentRecord[]>(VERIFIED_VEHICLE_FITMENTS);
  const [knowledgeArticles, setKnowledgeArticles] = useState<Article[]>(ARTICLES);
  const [newsArticles, setNewsArticles] = useState<Article[]>(INITIAL_NEWS);
  const [dealers, setDealers] = useState<DealerRecord[]>(INITIAL_DEALERS);
  const [mediaAssets, setMediaAssets] = useState<BrandMediaAsset[]>(INITIAL_MEDIA_ASSETS);
  const [campaigns, setCampaigns] = useState<CampaignLandingPage[]>(INITIAL_CAMPAIGNS);
  const [seoOverrides, setSeoOverrides] = useState<SeoOverrideItem[]>([]);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);

  const refreshPublicData = useCallback(async () => {
    if (typeof window === 'undefined') return;
    try {
      const res = await fetch('/api/public/bootstrap');
      if (!res.ok) return;
      const payload = (await res.json()) as {
        products?: Product[];
        categories?: ProductCategory[];
        technologies?: MaterialTechnology[];
        vehicleFitments?: VehicleFitmentRecord[];
        articles?: Article[];
        news?: Article[];
        dealers?: DealerRecord[];
        mediaAssets?: BrandMediaAsset[];
        campaigns?: CampaignLandingPage[];
        seoOverrides?: SeoOverrideItem[];
      };
      if (Array.isArray(payload.products) && payload.products.length > 0) setProducts(payload.products);
      if (Array.isArray(payload.categories) && payload.categories.length > 0) setCategories(payload.categories);
      if (Array.isArray(payload.technologies) && payload.technologies.length > 0) setTechnologies(payload.technologies);
      if (Array.isArray(payload.vehicleFitments) && payload.vehicleFitments.length > 0) {
        setVehicleFitments(payload.vehicleFitments);
      }
      if (Array.isArray(payload.articles) && payload.articles.length > 0) setKnowledgeArticles(payload.articles);
      if (Array.isArray(payload.news) && payload.news.length > 0) setNewsArticles(payload.news);
      if (Array.isArray(payload.dealers) && payload.dealers.length > 0) setDealers(payload.dealers);
      if (Array.isArray(payload.mediaAssets) && payload.mediaAssets.length > 0) setMediaAssets(payload.mediaAssets);
      if (Array.isArray(payload.campaigns) && payload.campaigns.length > 0) setCampaigns(payload.campaigns);
      if (Array.isArray(payload.seoOverrides)) setSeoOverrides(payload.seoOverrides);
    } catch {
      // Keep bundled verified fallback data cleanly during offline/SSR
    }
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  const toggleCompareProduct = useCallback((slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((item) => item !== slug);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), slug];
      }
      return [...prev, slug];
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompareSlugs([]);
  }, []);

  return (
    <BrandHubContext.Provider
      value={{
        products,
        categories,
        technologies,
        vehicleFitments,
        knowledgeArticles,
        newsArticles,
        dealers,
        mediaAssets,
        campaigns,
        seoOverrides,
        compareSlugs,
        toggleCompareProduct,
        clearCompare,
        refreshPublicData,
      }}
    >
      {children}
    </BrandHubContext.Provider>
  );
}

export function useBrandHub(): BrandHubContextValue {
  return useContext(BrandHubContext);
}
