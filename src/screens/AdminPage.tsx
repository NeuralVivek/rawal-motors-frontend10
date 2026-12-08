import { useCallback, useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { AdminCategoriesTab } from '../components/admin/AdminCategoriesTab.tsx';
import { AdminDashboardTab } from '../components/admin/AdminDashboardTab.tsx';
import { AdminEnquiriesTab } from '../components/admin/AdminEnquiriesTab.tsx';
import { AdminHomepageTab } from '../components/admin/AdminHomepageTab.tsx';
import { AdminLogin } from '../components/admin/AdminLogin.tsx';
import { AdminProductsTab } from '../components/admin/AdminProductsTab.tsx';
import { AdminSeoTab } from '../components/admin/AdminSeoTab.tsx';
import { AdminSettingsTab } from '../components/admin/AdminSettingsTab.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { fetchAdminDashboard } from '../lib/api.ts';
import type { Category, Enquiry, Product, SiteSettings } from '../types/index.ts';

type AdminTab =
  | 'dashboard'
  | 'products'
  | 'categories'
  | 'homepage'
  | 'settings'
  | 'enquiries'
  | 'seo';

const TABS: { id: AdminTab; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'products', label: 'Products' },
  { id: 'categories', label: 'Categories' },
  { id: 'homepage', label: 'Homepage' },
  { id: 'settings', label: 'Site Settings' },
  { id: 'enquiries', label: 'Enquiries' },
  { id: 'seo', label: 'SEO' },
];

export function AdminPage() {
  const { token, setToken, logout } = useAuth();
  const { refreshSite } = useSite();
  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<{
    stats: {
      totalProducts: number;
      totalCategories: number;
      totalEnquiries: number;
      pendingEnquiries: number;
    };
    recentEnquiries: Enquiry[];
    products: Product[];
    categories: Category[];
    enquiries: Enquiry[];
    settings: SiteSettings;
  } | null>(null);

  const loadDashboard = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminDashboard(token);
      setData(res);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load admin dashboard.';
      if (msg.toLowerCase().includes('session') || msg.toLowerCase().includes('unauthorized')) {
        logout();
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  }, [token, logout]);

  useEffect(() => {
    document.title = 'Admin Dashboard | Rawal Motor';
    loadDashboard();
  }, [loadDashboard]);

  const handleRefreshAll = async () => {
    await Promise.all([loadDashboard(), refreshSite()]);
  };

  if (!token) {
    return <AdminLogin onAuthenticated={setToken} />;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#141619]">
            Rawal Motor Admin
          </h1>
          <p className="text-xs text-[#64748B]">
            Manage inventory, categories, homepage layout, enquiries, and SEO dynamically.
          </p>
        </div>

        <button
          type="button"
          onClick={logout}
          className="h-9 px-3.5 rounded-xl bg-white border border-black/8 text-xs font-medium text-[#141619] inline-flex items-center gap-1.5 self-start cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Tab Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
              tab === t.id
                ? 'bg-[#141619] text-white'
                : 'bg-white text-[#475569] border border-black/6 hover:text-[#141619]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-xs text-red-700">
          {error}
        </div>
      )}

      {loading && !data ? (
        <div className="h-64 rounded-2xl bg-white animate-pulse" />
      ) : data ? (
        <>
          {tab === 'dashboard' && (
            <AdminDashboardTab
              stats={data.stats}
              recentEnquiries={data.recentEnquiries}
              onNavigateTab={setTab}
            />
          )}
          {tab === 'products' && (
            <AdminProductsTab
              token={token}
              products={data.products}
              categories={data.categories}
              onRefresh={handleRefreshAll}
            />
          )}
          {tab === 'categories' && (
            <AdminCategoriesTab
              token={token}
              categories={data.categories}
              onRefresh={handleRefreshAll}
            />
          )}
          {tab === 'homepage' && (
            <AdminHomepageTab token={token} settings={data.settings} onSaved={handleRefreshAll} />
          )}
          {tab === 'settings' && (
            <AdminSettingsTab token={token} settings={data.settings} onSaved={handleRefreshAll} />
          )}
          {tab === 'enquiries' && (
            <AdminEnquiriesTab
              token={token}
              enquiries={data.enquiries}
              onRefresh={handleRefreshAll}
            />
          )}
          {tab === 'seo' && (
            <AdminSeoTab token={token} settings={data.settings} onSaved={handleRefreshAll} />
          )}
        </>
      ) : null}
    </div>
  );
}
