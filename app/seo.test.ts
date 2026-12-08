import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildPageStructuredData, getSeoRoute, getSiteOrigin, HOMEPAGE_SEO } from './seo';
import type { SiteBootstrapData } from '../src/types/index';

const siteData: SiteBootstrapData = {
  settings: {
    brandName: 'Rawal Motor',
    logoUrl: '',
    contactPhone: '',
    whatsappNumber: '',
    email: '',
    address: '',
    locations: [],
    defaultLocation: '',
    heroHeading: 'Luxury car parts',
    heroSubtitle: 'Genuine parts for luxury vehicles',
    heroImage: '',
    heroImageAlt: '',
    socialLinks: { instagram: '', facebook: '', youtube: '' },
    homepage: {
      showHero: true,
      showCategories: true,
      showFeaturedProducts: true,
      showServices: true,
      showWhyChoose: true,
      showContactBanner: true,
      categoriesHeading: 'Categories',
      featuredHeading: 'Featured parts',
      featuredSubtitle: '',
      servicesHeading: 'Services',
      whyChooseHeading: 'Why Rawal Motor',
    },
    services: [],
    whyChoose: [],
    seoPages: [],
  },
  categories: [
    {
      id: 'cat-1',
      name: 'Engine Parts',
      slug: 'engine-parts',
      image: '',
      imageAlt: '',
      itemCount: 1,
      order: 0,
      showOnHome: true,
    },
  ],
  products: [
    {
      id: 'product-1',
      name: 'OEM Engine Assembly',
      slug: 'oem-engine-assembly',
      description: 'Inspected OEM engine assembly.',
      condition: 'used',
      categoryId: 'cat-1',
      categoryName: 'Engine Parts',
      compatibleBrands: ['Mercedes-Benz'],
      compatibleModels: 'E-Class',
      oemPartNumber: 'OEM-123',
      images: ['https://images.example.test/engine.jpg'],
      imageAlt: 'OEM engine assembly',
      visible: true,
      featured: true,
      inStock: true,
      warranty: '',
      createdAt: '2025-01-01',
    },
  ],
  featuredProducts: [],
  notifications: [],
};

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('SEO route metadata', () => {
  it('uses focused homepage metadata when no CMS homepage SEO entry exists', () => {
    const route = getSeoRoute('/', {}, siteData);

    expect(route).toMatchObject({
      title: HOMEPAGE_SEO.title,
      description: HOMEPAGE_SEO.description,
      keywords: HOMEPAGE_SEO.keywords,
      canonicalPath: '/',
      indexable: true,
    });
  });

  it('sets filtered product listings to noindex and canonicalizes them to the catalogue', () => {
    const route = getSeoRoute('/products', { q: 'mercedes' }, siteData);

    expect(route.indexable).toBe(false);
    expect(route.canonicalPath).toBe('/products');
    expect(buildPageStructuredData(route, siteData)).toEqual([]);
  });

  it('builds product metadata and Product structured data from a known product route', () => {
    const route = getSeoRoute('/products/oem-engine-assembly', {}, siteData);
    const productSchema = buildPageStructuredData(route, siteData).find(
      (schema) => schema['@type'] === 'Product'
    );

    expect(route.title).toBe('OEM Engine Assembly | Rawal Motor');
    expect(route.canonicalPath).toBe('/products/oem-engine-assembly');
    expect(productSchema).toMatchObject({
      '@type': 'Product',
      name: 'OEM Engine Assembly',
      sku: 'OEM-123',
    });
  });
});

describe('SITE_URL validation', () => {
  it('accepts a verified origin and rejects values containing a path', () => {
    vi.stubEnv('SITE_URL', 'https://store.example.test');
    expect(getSiteOrigin()).toBe('https://store.example.test');

    vi.stubEnv('SITE_URL', 'https://store.example.test/catalog');
    expect(() => getSiteOrigin()).toThrow('SITE_URL must be an absolute http(s) origin');
  });
});
