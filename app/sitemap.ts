import type { MetadataRoute } from 'next';
import { CAR_OFFERINGS, SERVICE_OFFERINGS } from '../src/lib/offerings';
import { getServerSiteData } from './server-api';
import { getSiteOrigin } from './seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteOrigin = getSiteOrigin();
  if (!siteOrigin) return [];

  const siteData = await getServerSiteData();
  const paths = new Set([
    '/',
    '/products',
    '/new-parts',
    '/used-parts',
    '/scrap-purchase',
    '/contact',
    ...siteData.categories.map((category) => `/categories/${encodeURIComponent(category.slug)}`),
    ...siteData.products.map((product) => `/products/${encodeURIComponent(product.slug)}`),
    ...SERVICE_OFFERINGS.map((service) => `/services/${service.slug}`),
    ...CAR_OFFERINGS.map((car) => `/cars/${car.slug}`),
  ]);

  return [...paths].map((path) => ({
    url: new URL(path, siteOrigin).toString(),
  }));
}
