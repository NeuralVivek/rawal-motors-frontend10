import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { fetchSiteData } from '../lib/api.ts';
import type {
  Category,
  NotificationItem,
  Product,
  SiteBootstrapData,
  SiteSettings,
} from '../types/index.ts';

interface SiteContextValue {
  settings: SiteSettings | null;
  categories: Category[];
  products: Product[];
  featuredProducts: Product[];
  notifications: NotificationItem[];
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  loading: boolean;
  error: string | null;
  refreshSite: () => Promise<void>;
  applySeoPage: (pageKey: string, overrideTitle?: string, overrideDesc?: string) => void;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function SiteProvider({
  children,
  initialData,
}: {
  children: ReactNode;
  initialData: SiteBootstrapData;
}) {
  const [settings, setSettings] = useState<SiteSettings | null>(initialData.settings);
  const [categories, setCategories] = useState<Category[]>(initialData.categories);
  const [products, setProducts] = useState<Product[]>(initialData.products);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>(initialData.featuredProducts);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialData.notifications);
  const [selectedLocation, setSelectedLocation] = useState(initialData.settings.defaultLocation);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshSite = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchSiteData();
      setSettings(data.settings);
      setCategories(data.categories);
      setProducts(data.products);
      setFeaturedProducts(data.featuredProducts);
      setNotifications(data.notifications);
      setSelectedLocation((prev) =>
        data.settings.locations.includes(prev) ? prev : data.settings.defaultLocation
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load storefront data.');
    } finally {
      setLoading(false);
    }
  }, []);

  const applySeoPage = useCallback(
    (pageKey: string, overrideTitle?: string, overrideDesc?: string) => {
      if (!settings) return;
      const seo = settings.seoPages.find((p) => p.pageKey === pageKey);
      const nextTitle = overrideTitle || seo?.title || settings.brandName;
      const nextDesc = overrideDesc || seo?.description || settings.heroSubtitle;
      document.title = nextTitle;

      const metaContent: Array<[string, string, string]> = [
        ['name', 'description', nextDesc],
        ['property', 'og:title', nextTitle],
        ['property', 'og:description', nextDesc],
        ['name', 'twitter:title', nextTitle],
        ['name', 'twitter:description', nextDesc],
      ];
      if (seo?.keywords) metaContent.push(['name', 'keywords', seo.keywords]);

      for (const [attribute, name, content] of metaContent) {
        const element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
        element?.setAttribute('content', content);
      }
    },
    [settings]
  );

  return (
    <SiteContext.Provider
      value={{
        settings,
        categories,
        products,
        featuredProducts,
        notifications,
        selectedLocation,
        setSelectedLocation,
        loading,
        error,
        refreshSite,
        applySeoPage,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used within SiteProvider');
  return ctx;
}
