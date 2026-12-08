import 'server-only';
import { cache } from 'react';
import type { SiteBootstrapData } from '../src/types/index';

export const getServerSiteData = cache(async function getServerSiteData(): Promise<SiteBootstrapData> {
  const backendUrl = (process.env.BACKEND_API_URL || 'http://localhost:5000').replace(/\/$/, '');
  const response = await fetch(`${backendUrl}/api/site`, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`Backend site data request failed with status ${response.status}.`);
  }

  return (await response.json()) as SiteBootstrapData;
});
