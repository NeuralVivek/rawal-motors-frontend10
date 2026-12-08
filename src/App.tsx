'use client';

import { useEffect, useRef } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { BrowserRouter, MemoryRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { WhatsAppButton } from './components/WhatsAppButton.tsx';
import { AuthProvider } from './context/AuthContext.tsx';
import { SiteProvider } from './context/SiteContext.tsx';
import { AdminPage } from './screens/AdminPage.tsx';
import { CarDetailPage } from './screens/CarDetailPage.tsx';
import { CategoryDetailPage } from './screens/CategoryDetailPage.tsx';
import { ContactPage } from './screens/ContactPage.tsx';
import { HomePage } from './screens/HomePage.tsx';
import { NewPartsPage } from './screens/NewPartsPage.tsx';
import { ProductDetailPage } from './screens/ProductDetailPage.tsx';
import { ProductsPage } from './screens/ProductsPage.tsx';
import { ScrapPurchasePage } from './screens/ScrapPurchasePage.tsx';
import { ServiceDetailPage } from './screens/ServiceDetailPage.tsx';
import { UsedPartsPage } from './screens/UsedPartsPage.tsx';
import type { SiteBootstrapData } from './types/index.ts';

function AnimatedMain({ siteOrigin }: { siteOrigin?: string }) {
  const location = useLocation();
  const isInitialLocation = useRef(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    if (isInitialLocation.current) {
      isInitialLocation.current = false;
      return;
    }

    const isAdmin = location.pathname === '/admin' || location.pathname.startsWith('/admin/');
    const hasProductFilters = location.pathname === '/products' && location.search.length > 0;
    const robotsTags = document.querySelectorAll<HTMLMetaElement>('meta[name="robots"]');
    if (robotsTags.length > 0) {
      robotsTags[0].content = isAdmin || hasProductFilters ? 'noindex,follow' : 'index,follow';
      robotsTags.forEach((tag, index) => {
        if (index > 0) tag.remove();
      });
    }

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!siteOrigin || isAdmin) {
      canonical?.remove();
      return;
    }

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }

    const pathname = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
    canonical.href = new URL(pathname, siteOrigin).toString();
  }, [location.pathname, location.search, siteOrigin]);

  return (
    <motion.main
      key={location.pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1"
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories/:slug" element={<CategoryDetailPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/cars/:slug" element={<CarDetailPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/used-parts" element={<UsedPartsPage />} />
        <Route path="/new-parts" element={<NewPartsPage />} />
        <Route path="/scrap-purchase" element={<ScrapPurchasePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </motion.main>
  );
}

export default function App({
  initialSiteData,
  initialPath,
  siteOrigin,
}: {
  initialSiteData: SiteBootstrapData;
  initialPath: string;
  siteOrigin?: string;
}) {
  const content = (
    <AuthProvider>
      <SiteProvider initialData={initialSiteData}>
        <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-[#141619]">
          <Header />
          <AnimatedMain siteOrigin={siteOrigin} />
          <Footer />
          <WhatsAppButton />
        </div>
      </SiteProvider>
    </AuthProvider>
  );

  return (
    <MotionConfig reducedMotion="user">
      {typeof window === 'undefined' ? (
        <MemoryRouter initialEntries={[initialPath]}>{content}</MemoryRouter>
      ) : (
        <BrowserRouter>{content}</BrowserRouter>
      )}
    </MotionConfig>
  );
}
