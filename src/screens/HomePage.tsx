import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CarScrapSection } from '../components/CarScrapSection.tsx';
import { CategoryGrid } from '../components/CategoryGrid.tsx';
import { EnquiryModal } from '../components/EnquiryModal.tsx';
import { HeroSection } from '../components/HeroSection.tsx';
import { HomeLeadPopupModal } from '../components/HomeLeadPopupModal.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { SellBuyCarSection } from '../components/SellBuyCarSection.tsx';
import { ServicesSection } from '../components/ServicesSection.tsx';
import { useSite } from '../context/SiteContext.tsx';
import type { Product } from '../types/index.ts';

export function HomePage() {
  const { settings, categories, featuredProducts, loading, applySeoPage } = useSite();
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);

  useEffect(() => {
    applySeoPage('home');
  }, [applySeoPage]);

  const home = settings?.homepage;

  return (
    <div>
      {home?.showHero !== false && (
        <HeroSection
          heading={settings?.heroHeading || 'Luxury Car Spare Parts & Scrap Buyers'}
          subtitle={
            settings?.heroSubtitle || 'New and used parts, plus old and damaged car scrap purchases.'
          }
          image={settings?.heroImage || '/src/assets/images/hero_luxury_suv_1796107114020.jpg'}
          imageAlt={settings?.heroImageAlt || 'Luxury SUV'}
        />
      )}

      {home?.showCategories !== false && (
        <CategoryGrid
          heading={home?.categoriesHeading || 'Explore Car Spare Parts'}
          categories={categories}
          loading={loading}
        />
      )}

      {home?.showServices !== false && settings?.services && (
        <ServicesSection
          heading={home?.servicesHeading || 'Core Services'}
          services={settings.services}
        />
      )}

      <section
        aria-label="Rawal Motors scrap cars and used spare parts"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6"
      >
        <img
          src="/assets/core-services-banner.png"
          alt="Rawal Motors: sell scrap cars, get instant cash, scrap and dismantling, and buy used spare parts"
          width={1927}
          height={512}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full rounded-2xl"
        />
      </section>

      {home?.showSellBuyCars !== false && (
        <SellBuyCarSection
          heading={home?.sellBuyHeading}
          sellTitle={home?.sellCarTitle}
          sellDescription={home?.sellCarDescription}
          buyTitle={home?.buyCarTitle}
          buyDescription={home?.buyCarDescription}
        />
      )}

      {home?.showServices !== false && <CarScrapSection />}

      {home?.showFeaturedProducts !== false && (
        <section
          aria-labelledby="featured-heading"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
        >
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2
                id="featured-heading"
                className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141619]"
              >
                {home?.featuredHeading || 'New & Used Luxury Car Spare Parts'}
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                {home?.featuredSubtitle || 'Inspected OEM components ready for express dispatch'}
              </p>
            </div>
            <Link
              to="/products"
              className="text-sm font-medium text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap shrink-0"
            >
              View All
            </Link>
          </div>

          <ProductGrid
            products={featuredProducts}
            loading={loading}
            onEnquire={(p) => setEnquiryProduct(p)}
          />
        </section>
      )}

      {home?.showWhyChoose !== false && (
        <section
          aria-labelledby="why-choose-heading"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
        >
          <h2 id="why-choose-heading" className="sr-only">
            Why Choose Rawal Motor
          </h2>
          <img
            src="/assets/why-choose-banner.png"
            alt="Why Choose Rawal Motor: 100% genuine parts with verified OEM provenance and VIN matching; a 30-day guarantee on bench-tested engines, gearboxes, and ECUs; 24-48-hour insured delivery; and same-day scrap quotes and payouts with full RC deregistration support."
            width={1536}
            height={640}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full rounded-2xl"
          />
          <p className="mt-3 text-center text-sm text-[#475569] sm:text-base">
            Genuine parts, reliable delivery, and fair same-day scrap quotes.
          </p>
        </section>
      )}

      {home?.showContactBanner !== false && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-3xl border border-black/6 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-semibold text-[#141619]">
                Need an OEM Part or Luxury Scrap Quote?
              </h2>
              <p className="text-sm text-[#475569]">
                Share your VIN or vehicle model for immediate availability and pricing.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/scrap-purchase"
                className="h-11 px-5 rounded-xl bg-[#F4F5F7] hover:bg-[#E2E8F0] text-sm font-medium text-[#141619] inline-flex items-center whitespace-nowrap"
              >
                Sell Scrap Car
              </Link>
              <Link
                to="/contact"
                className="h-11 px-5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-medium inline-flex items-center whitespace-nowrap"
              >
                Contact Desk
              </Link>
            </div>
          </div>
        </section>
      )}

      <EnquiryModal product={enquiryProduct} onClose={() => setEnquiryProduct(null)} />
      <HomeLeadPopupModal />
    </div>
  );
}
