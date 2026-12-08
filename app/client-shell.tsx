'use client';

import App from '../src/App';
import type { SiteBootstrapData } from '../src/types/index';

export function ClientShell({
  initialSiteData,
  initialPath,
  siteOrigin,
}: {
  initialSiteData: SiteBootstrapData;
  initialPath: string;
  siteOrigin?: string;
}) {
  return <App initialSiteData={initialSiteData} initialPath={initialPath} siteOrigin={siteOrigin} />;
}
