import type {
  Category,
  Enquiry,
  EnquiryStatus,
  EnquiryType,
  Product,
  SiteBootstrapData,
  SiteSettings,
} from '../types/index.ts';

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000').replace(/\/$/, '');

function apiUrl(path: string): string {
  return `${API_BASE}${path}`;
}

async function parseJson<T>(res: Response): Promise<T> {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || 'Request failed');
  }
  if (typeof data?.warning === 'string') {
    console.warn(data.warning);
  }
  return data as T;
}

export async function fetchSiteData(): Promise<SiteBootstrapData> {
  const res = await fetch(apiUrl('/api/site'));
  return parseJson<SiteBootstrapData>(res);
}

export async function submitEnquiry(payload: {
  type: EnquiryType;
  customerName: string;
  phone: string;
  email?: string;
  productId?: string;
  productName?: string;
  carBrand: string;
  carModel: string;
  carYear?: string;
  message: string;
}): Promise<Enquiry> {
  const res = await fetch(apiUrl('/api/enquiries'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await parseJson<{ enquiry: Enquiry }>(res);
  return data.enquiry;
}

export async function fetchAdminAuthStatus(): Promise<{ configured: boolean; envConfigured: boolean }> {
  const res = await fetch(apiUrl('/api/admin/auth/status'));
  return parseJson(res);
}

export async function setupAdminPassword(password: string): Promise<{ token: string }> {
  const res = await fetch(apiUrl('/api/admin/auth/setup'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  return parseJson(res);
}

export async function loginAdmin(password: string): Promise<{ token: string }> {
  const res = await fetch(apiUrl('/api/admin/auth/login'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  return parseJson(res);
}

function adminHeaders(token: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function fetchAdminDashboard(token: string): Promise<{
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
}> {
  const res = await fetch(apiUrl('/api/admin/dashboard'), { headers: adminHeaders(token) });
  return parseJson(res);
}

export async function uploadAdminImage(token: string, dataUrl: string): Promise<string> {
  const res = await fetch(apiUrl('/api/admin/upload'), {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify({ dataUrl }),
  });
  const data = await parseJson<{
    success?: boolean;
    url?: string;
    secure_url?: string;
    public_id?: string;
  }>(res);
  const secureUrl = data.secure_url || data.url;
  if (!secureUrl) {
    throw new Error('Image upload response did not contain a secure image URL.');
  }
  return secureUrl;
}

export async function saveAdminProduct(token: string, product: Partial<Product>): Promise<Product> {
  const res = await fetch(apiUrl('/api/admin/products'), {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify(product),
  });
  const data = await parseJson<{ product: Product }>(res);
  return data.product;
}

export async function deleteAdminProduct(token: string, id: string): Promise<void> {
  const res = await fetch(apiUrl(`/api/admin/products/${encodeURIComponent(id)}`), {
    method: 'DELETE',
    headers: adminHeaders(token),
  });
  await parseJson(res);
}

export async function saveAdminCategory(token: string, category: Partial<Category>): Promise<Category> {
  const res = await fetch(apiUrl('/api/admin/categories'), {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify(category),
  });
  const data = await parseJson<{ category: Category }>(res);
  return data.category;
}

export async function reorderAdminCategories(token: string, orderedIds: string[]): Promise<Category[]> {
  const res = await fetch(apiUrl('/api/admin/categories/reorder'), {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify({ orderedIds }),
  });
  const data = await parseJson<{ categories: Category[] }>(res);
  return data.categories;
}

export async function deleteAdminCategory(token: string, id: string): Promise<void> {
  const res = await fetch(apiUrl(`/api/admin/categories/${encodeURIComponent(id)}`), {
    method: 'DELETE',
    headers: adminHeaders(token),
  });
  await parseJson(res);
}

export async function updateAdminSettings(token: string, settings: SiteSettings): Promise<SiteSettings> {
  const res = await fetch(apiUrl('/api/admin/settings'), {
    method: 'PUT',
    headers: adminHeaders(token),
    body: JSON.stringify(settings),
  });
  const data = await parseJson<{ settings: SiteSettings }>(res);
  return data.settings;
}

export async function updateAdminEnquiryStatus(
  token: string,
  id: string,
  status: EnquiryStatus
): Promise<Enquiry> {
  const res = await fetch(apiUrl(`/api/admin/enquiries/${encodeURIComponent(id)}`), {
    method: 'PATCH',
    headers: adminHeaders(token),
    body: JSON.stringify({ status }),
  });
  const data = await parseJson<{ enquiry: Enquiry }>(res);
  return data.enquiry;
}

export async function deleteAdminEnquiry(token: string, id: string): Promise<void> {
  const res = await fetch(apiUrl(`/api/admin/enquiries/${encodeURIComponent(id)}`), {
    method: 'DELETE',
    headers: adminHeaders(token),
  });
  await parseJson(res);
}
