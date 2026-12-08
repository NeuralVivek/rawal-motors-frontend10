export type PartCondition = 'new' | 'used';
export type EnquiryStatus = 'new' | 'contacted' | 'quoted' | 'closed';
export type EnquiryType = 'part' | 'scrap' | 'general';

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  imagePublicId?: string;
  imageAlt: string;
  itemCount: number;
  order: number;
  showOnHome: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  condition: PartCondition;
  categoryId: string;
  categoryName: string;
  compatibleBrands: string[];
  compatibleModels: string;
  oemPartNumber: string;
  images: string[];
  cloudinaryPublicIds?: string[];
  imageAlt: string;
  visible: boolean;
  featured: boolean;
  inStock: boolean;
  warranty: string;
  createdAt: string;
}

export interface HomepageSectionConfig {
  showHero: boolean;
  showCategories: boolean;
  showFeaturedProducts: boolean;
  showServices: boolean;
  showSellBuyCars?: boolean;
  showWhyChoose: boolean;
  showContactBanner: boolean;
  categoriesHeading: string;
  featuredHeading: string;
  featuredSubtitle: string;
  servicesHeading: string;
  sellBuyHeading?: string;
  sellCarTitle?: string;
  sellCarDescription?: string;
  buyCarTitle?: string;
  buyCarDescription?: string;
  whyChooseHeading: string;
}

export interface SeoPageConfig {
  pageKey: string;
  label: string;
  title: string;
  description: string;
  keywords: string;
  slug: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  image?: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  detail: string;
  metric: string;
}

export interface SiteSettings {
  brandName: string;
  logoUrl: string;
  contactPhone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  locations: string[];
  defaultLocation: string;
  heroHeading: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  homepage: HomepageSectionConfig;
  services: ServiceItem[];
  whyChoose: WhyChooseItem[];
  seoPages: SeoPageConfig[];
}

export interface Enquiry {
  id: string;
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
  status: EnquiryStatus;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  href: string;
}

export interface SiteBootstrapData {
  settings: SiteSettings;
  categories: Category[];
  products: Product[];
  featuredProducts: Product[];
  notifications: NotificationItem[];
}
