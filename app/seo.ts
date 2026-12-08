import type { Product, SiteBootstrapData } from '../src/types/index';
import { CAR_OFFERINGS, SERVICE_OFFERINGS } from '../src/lib/offerings';
import { isSafeMediaUrl } from '../src/lib/utils';

export type SeoSearchParams = Record<string, string | string[] | undefined>;

export interface SeoBreadcrumb {
  name: string;
  path: string;
}

export interface SeoRoute {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath: string;
  canonical: boolean;
  indexable: boolean;
  breadcrumbs: SeoBreadcrumb[];
  product?: Product;
  service?: (typeof SERVICE_OFFERINGS)[number];
  car?: (typeof CAR_OFFERINGS)[number];
}

export const HOMEPAGE_SEO = {
  title: 'Rawal Motor | Luxury Car Spare Parts & Scrap Buyers',
  description:
    'Find new and used luxury car spare parts at Rawal Motor. We buy old, damaged and scrap luxury cars. Contact us for parts and car scrap enquiries.',
  keywords:
    'luxury car spare parts, new car spare parts, used car spare parts, second hand car parts, luxury car scrap buyers, old car scrap buyers, damaged car buyers, sell old luxury car',
};

export function getSiteOrigin(): string | undefined {
  const configured = process.env.SITE_URL?.trim();
  if (!configured) return undefined;

  const url = new URL(configured);
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('SITE_URL must be an absolute http(s) origin without a path, query, or credentials.');
  }

  return url.origin;
}

function normalizedPath(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  return segments.length ? `/${segments.join('/')}` : '/';
}

function hasValue(value: string | string[] | undefined): boolean {
  return Array.isArray(value) ? value.some((entry) => entry.trim().length > 0) : Boolean(value?.trim());
}

export function getSeoRoute(
  pathname: string,
  searchParams: SeoSearchParams,
  siteData: SiteBootstrapData
): SeoRoute {
  const path = normalizedPath(pathname);
  const brand = siteData.settings.brandName || 'Rawal Motor';
  const seoConfig = (pageKey: string) => siteData.settings.seoPages.find((page) => page.pageKey === pageKey);
  const homeSeo = seoConfig('home');
  const productsSeo = seoConfig('products');
  const scrapSeo = seoConfig('scrap');
  let title = `${brand} — Luxury Car Spare Parts & Scrap Specialists`;
  let description = siteData.settings.heroSubtitle;
  let keywords: string | undefined;
  let canonicalPath = path;
  let canonical = true;
  let indexable = true;
  let breadcrumbs: SeoBreadcrumb[] = path === '/' ? [] : [{ name: 'Home', path: '/' }];
  let product: Product | undefined;
  let service: SeoRoute['service'];
  let car: SeoRoute['car'];

  if (path === '/') {
    title = homeSeo?.title || HOMEPAGE_SEO.title;
    description = homeSeo?.description || HOMEPAGE_SEO.description;
    keywords = homeSeo?.keywords || HOMEPAGE_SEO.keywords;
  } else if (path === '/products') {
    title = productsSeo?.title || `Spare Parts Catalogue | ${brand}`;
    description = productsSeo?.description || `Browse new and inspected used luxury car spare parts at ${brand}.`;
    keywords = productsSeo?.keywords;
    breadcrumbs = [...breadcrumbs, { name: 'Spare Parts Catalogue', path }];
    const filterKeys = ['q', 'category', 'condition', 'brand'];
    const hasFilters = filterKeys.some((key) => hasValue(searchParams[key]));
    if (hasFilters) canonicalPath = '/products';
    indexable = !hasFilters;
  } else if (path === '/new-parts') {
    title = `New OEM Luxury Car Spare Parts | ${brand}`;
    description = `Browse factory-sealed new OEM luxury car parts for leading makes at ${brand}.`;
    breadcrumbs = [...breadcrumbs, { name: 'New Parts', path }];
  } else if (path === '/used-parts') {
    title = `Used Luxury Car Spare Parts | ${brand}`;
    description = `Browse inspected used OEM luxury car parts with fitment support at ${brand}.`;
    breadcrumbs = [...breadcrumbs, { name: 'Used Parts', path }];
  } else if (path === '/scrap-purchase') {
    title = scrapSeo?.title || `Sell Luxury Scrap Car — Instant Valuation | ${brand}`;
    description = scrapSeo?.description || `Request a luxury car scrap valuation from ${brand}.`;
    keywords = scrapSeo?.keywords;
    service = SERVICE_OFFERINGS.find((item) => item.slug === 'buy-luxury-car-scrap');
    breadcrumbs = [...breadcrumbs, { name: 'Scrap Purchase', path }];
  } else if (path === '/contact') {
    title = `Contact ${brand}`;
    description = `Contact ${brand} for VIN-verified OEM compatibility, parts sourcing, or luxury vehicle enquiries.`;
    breadcrumbs = [...breadcrumbs, { name: 'Contact', path }];
  } else if (path === '/admin' || path.startsWith('/admin/')) {
    title = `Admin Dashboard | ${brand}`;
    description = 'Private administration area.';
    indexable = false;
    canonical = false;
  } else {
    const segments = path.split('/').filter(Boolean);
    if (segments.length === 2 && segments[0] === 'categories') {
      const category = siteData.categories.find(
        (item) => item.slug === segments[1] || item.id === segments[1]
      );
      if (category) {
        title = `${category.name} — All Luxury Brands | ${brand}`;
        description = `Genuine new OEM and inspected used ${category.name} supplied for all luxury car brands at ${brand}.`;
        canonicalPath = `/categories/${encodeURIComponent(category.slug)}`;
        breadcrumbs = [...breadcrumbs, { name: category.name, path: canonicalPath }];
      } else {
        title = `Category Not Found | ${brand}`;
        description = 'The requested spare part category could not be located.';
        indexable = false;
        canonical = false;
      }
    } else if (segments.length === 2 && segments[0] === 'products') {
      product = siteData.products.find(
        (item) => item.slug === segments[1] || item.id === segments[1]
      );
      if (product) {
        title = `${product.name} | ${brand}`;
        description = product.description;
        canonicalPath = `/products/${encodeURIComponent(product.slug)}`;
        breadcrumbs = [
          ...breadcrumbs,
          { name: 'Spare Parts Catalogue', path: '/products' },
          { name: product.name, path: canonicalPath },
        ];
      } else {
        title = `Part Not Found | ${brand}`;
        description = 'This spare part may no longer be listed.';
        indexable = false;
        canonical = false;
      }
    } else if (segments.length === 2 && segments[0] === 'services') {
      service = SERVICE_OFFERINGS.find((item) => item.slug === segments[1]);
      if (service) {
        title = `${service.title} | ${brand}`;
        description = service.description;
        breadcrumbs = [...breadcrumbs, { name: service.title, path }];
      } else {
        title = `Service Not Found | ${brand}`;
        description = 'The requested service could not be located.';
        indexable = false;
        canonical = false;
      }
    } else if (segments.length === 2 && segments[0] === 'cars') {
      car = CAR_OFFERINGS.find((item) => item.slug === segments[1]);
      if (car) {
        title = `${car.title} | ${brand}`;
        description = car.description;
        breadcrumbs = [...breadcrumbs, { name: car.title, path }];
      } else {
        title = `Listing Not Found | ${brand}`;
        description = 'The requested vehicle listing could not be located.';
        indexable = false;
        canonical = false;
      }
    } else {
      title = `Page Not Found | ${brand}`;
      description = 'The requested page could not be located.';
      indexable = false;
      canonical = false;
    }
  }

  return {
    title,
    description,
    keywords,
    canonicalPath,
    canonical,
    indexable,
    breadcrumbs,
    product,
    service,
    car,
  };
}

export function buildSiteStructuredData(
  siteData: SiteBootstrapData,
  siteOrigin?: string
): Record<string, unknown> {
  const settings = siteData.settings;
  const businessId = siteOrigin ? `${siteOrigin}/#business` : undefined;
  const websiteId = siteOrigin ? `${siteOrigin}/#website` : undefined;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AutomotiveBusiness',
        ...(businessId ? { '@id': businessId, url: siteOrigin } : {}),
        name: settings.brandName,
        ...(settings.contactPhone ? { telephone: settings.contactPhone } : {}),
        ...(settings.email ? { email: settings.email } : {}),
        ...(settings.address ? { address: settings.address } : {}),
        ...(settings.locations.length ? { areaServed: settings.locations } : {}),
      },
      {
        '@type': 'WebSite',
        ...(websiteId ? { '@id': websiteId, url: siteOrigin } : {}),
        name: settings.brandName,
        ...(businessId ? { publisher: { '@id': businessId } } : {}),
      },
    ],
  };
}

function absoluteImageUrl(image: string, siteOrigin?: string): string | undefined {
  const safeImage = isSafeMediaUrl(image);
  if (!safeImage) return undefined;
  if (/^https?:\/\//i.test(safeImage)) return safeImage;
  return siteOrigin ? new URL(safeImage, siteOrigin).toString() : undefined;
}

export function getAbsoluteImageUrl(image: string, siteOrigin?: string): string | undefined {
  return absoluteImageUrl(image, siteOrigin);
}

export function buildPageStructuredData(
  route: SeoRoute,
  siteData: SiteBootstrapData,
  siteOrigin?: string
): Record<string, unknown>[] {
  if (!route.indexable) return [];

  const pageUrl = siteOrigin ? new URL(route.canonicalPath, siteOrigin).toString() : undefined;
  const businessId = siteOrigin ? `${siteOrigin}/#business` : undefined;
  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: route.title,
      description: route.description,
      ...(pageUrl ? { url: pageUrl } : {}),
      ...(siteOrigin ? { isPartOf: { '@id': `${siteOrigin}/#website` } } : {}),
    },
  ];

  if (route.product) {
    const images = route.product.images
      .map((image) => absoluteImageUrl(image, siteOrigin))
      .filter((image): image is string => Boolean(image));
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: route.product.name,
      description: route.product.description,
      ...(route.product.oemPartNumber ? { sku: route.product.oemPartNumber } : {}),
      ...(route.product.categoryName ? { category: route.product.categoryName } : {}),
      ...(images.length ? { image: images } : {}),
    });
  }

  if (route.service) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: route.service.title,
      description: route.service.description,
      serviceType: route.service.title,
      provider: businessId
        ? { '@id': businessId }
        : { '@type': 'AutomotiveBusiness', name: siteData.settings.brandName },
      ...(siteData.settings.locations.length ? { areaServed: siteData.settings.locations } : {}),
    });
  }

  if (route.car) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: route.car.title,
      description: route.car.description,
      serviceType: route.car.mode === 'sell' ? 'Luxury vehicle acquisition' : 'Pre-owned luxury vehicle sourcing',
      provider: businessId
        ? { '@id': businessId }
        : { '@type': 'AutomotiveBusiness', name: siteData.settings.brandName },
      ...(siteData.settings.locations.length ? { areaServed: siteData.settings.locations } : {}),
    });
  }

  if (siteOrigin && route.breadcrumbs.length > 1) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: route.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: new URL(crumb.path, siteOrigin).toString(),
      })),
    });
  }

  return schemas;
}
