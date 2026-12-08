export interface CarOffering {
  slug: 'sell-your-luxury-car' | 'buy-old-luxury-car';
  mode: 'sell' | 'buy';
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  brands: string;
  turnaround: string;
  documentation: string;
  inspectionNote: string;
  highlights: string[];
  featuredVehicles: {
    name: string;
    year: string;
    mileage: string;
    condition: string;
    image: string;
  }[];
}

export interface ServiceOffering {
  slug: 'buy-luxury-car-scrap' | 'old-spare-parts' | 'new-spare-parts';
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  coverage: string;
  warranty: string;
  dispatchTime: string;
  catalogueHref: string;
  catalogueLabel: string;
  highlights: string[];
}

export const CAR_OFFERINGS: CarOffering[] = [
  {
    slug: 'sell-your-luxury-car',
    mode: 'sell',
    kicker: 'Vehicle Acquisition · Instant Valuation',
    title: 'Sell Your Luxury Car',
    subtitle: 'Mercedes-Benz · BMW · Audi · Range Rover · Porsche',
    description:
      'Sell your running, pre-owned, accidental, or non-running luxury vehicle directly to Rawal Motor. We provide transparent same-day market valuation, insured flatbed pickup, and complete RC transfer or legal deregistration.',
    images: [
      '/src/assets/images/car_sell_luxury_sedan_1796128743693.jpg',
      '/src/assets/images/service_scrap_inspection_1796128745199.jpg',
      '/src/assets/images/hero_luxury_suv_1796107114020.jpg',
    ],
    brands: 'Mercedes-Benz, BMW, Audi, Range Rover, Porsche, Lexus, Bentley',
    turnaround: 'Same-Day Quote & 24h Pickup',
    documentation: 'RC Transfer / Scrap Certificate Included',
    inspectionNote: 'On-site mechanical & chassis appraisal at your location',
    highlights: [
      'Direct buyer payout with zero brokerage or listing fees',
      'We purchase clean pre-owned, flood-affected, and accidental cars',
      'Complimentary enclosed or flatbed recovery across major cities',
      'Full legal documentation & Vahan/RC deregistration support',
    ],
    featuredVehicles: [
      {
        name: 'Mercedes-Benz S-Class / E-Class',
        year: '2016–2025',
        mileage: 'Any Condition',
        condition: 'Running or Accidental',
        image: '/src/assets/images/car_sell_luxury_sedan_1796128743693.jpg',
      },
      {
        name: 'Range Rover Vogue / Velar / Sport',
        year: '2015–2025',
        mileage: 'Any Condition',
        condition: 'Running or Salvage',
        image: '/src/assets/images/hero_luxury_suv_1796107114020.jpg',
      },
    ],
  },
  {
    slug: 'buy-old-luxury-car',
    mode: 'buy',
    kicker: 'Pre-Owned Luxury · Verified History',
    title: 'Buy Old Luxury Car',
    subtitle: 'Inspected Flagship Sedans & Luxury SUVs',
    description:
      'Acquire verified pre-owned luxury cars and curated flagship SUVs sourced directly from single-owner portfolios. Every vehicle undergoes a 140-point mechanical, OBD diagnostic, and structural inspection prior to delivery.',
    images: [
      '/src/assets/images/car_buy_luxury_suv_1796128743896.jpg',
      '/src/assets/images/car_sell_luxury_sedan_1796128743693.jpg',
      '/src/assets/images/service_scrap_inspection_1796128745199.jpg',
    ],
    brands: 'BMW X7 / 7 Series, Mercedes S-Class / GLS, Range Rover, Porsche Cayenne',
    turnaround: 'Immediate Viewing & Nationwide Delivery',
    documentation: 'Verified Service History & Clear Title',
    inspectionNote: '140-point diagnostic, paint-depth & chassis verification',
    highlights: [
      'Verified odometer and authorized dealer service records',
      'Full OBD diagnostic scan & air suspension pressure test',
      'Clear title with hassle-free interstate NOC & RC transfer',
      'Bespoke sourcing available for specific trims and interiors',
    ],
    featuredVehicles: [
      {
        name: 'BMW X7 xDrive40i M-Sport',
        year: '2022',
        mileage: '24,500 km',
        condition: 'Certified Pre-Owned',
        image: '/src/assets/images/car_buy_luxury_suv_1796128743896.jpg',
      },
      {
        name: 'Porsche Cayenne Platinum Edition',
        year: '2021',
        mileage: '31,200 km',
        condition: 'Certified Pre-Owned',
        image: '/src/assets/images/service_scrap_inspection_1796128745199.jpg',
      },
    ],
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    slug: 'buy-luxury-car-scrap',
    kicker: 'Luxury Vehicle Salvage · Instant Offer',
    title: 'Buy Luxury Car Scrap',
    subtitle: '15+ Year Old Dead, Accidental & End-of-Life Luxury Cars',
    description:
      'We evaluate and purchase 15-year-old dead, non-running, accidental, or end-of-life European and Japanese luxury vehicles at top market value. Our team handles flatbed towing, chassis verification, and official deregistration paperwork.',
    images: [
      '/src/assets/images/scrap_luxury_sedan_1796144080624.jpg',
      '/src/assets/images/scrap_luxury_suv_1796144081930.jpg',
      '/src/assets/images/service_scrap_inspection_1796128745199.jpg',
    ],
    coverage: 'Mercedes, BMW, Audi, Land Rover, Porsche, Jaguar, Volvo',
    warranty: 'Official Scrap & RC Deregistration Certificate',
    dispatchTime: '24-Hour Flatbed Recovery',
    catalogueHref: '/scrap-purchase',
    catalogueLabel: 'Open Full Scrap Form',
    highlights: [
      'Same-day valuation from photos and RC/VIN details',
      'Instant bank transfer upon vehicle inspection and pickup',
      'Compliant eco-dismantling and legal RC cancellation',
    ],
  },
  {
    slug: 'old-spare-parts',
    kicker: 'OEM Salvage · Bench Tested',
    title: 'Old Spare Parts',
    subtitle: 'Inspected Low-Mileage Genuine Donor Assemblies',
    description:
      'Genuine OEM engines, gearboxes, Matrix LED headlamps, air struts, and body panels carefully salvaged from low-mileage luxury donor vehicles and bench-tested before dispatch.',
    images: [
      '/src/assets/images/part_engine_gearbox_1796107114138.jpg',
      '/src/assets/images/part_led_headlight_1796107114067.jpg',
    ],
    coverage: 'Engines, Transmissions, Lighting, Body & Electronics',
    warranty: '30-Day Fitment & Mechanical Guarantee',
    dispatchTime: 'Same-Day Express Dispatch',
    catalogueHref: '/used-parts',
    catalogueLabel: 'Browse Used Parts Inventory',
    highlights: [
      'VIN and OEM part-number verification prior to shipping',
      'Compression, leak-down, and optical beam testing on assemblies',
      'Substantial savings vs. dealer retail without sacrificing OEM fitment',
    ],
  },
  {
    slug: 'new-spare-parts',
    kicker: 'Factory Sealed · Genuine OEM',
    title: 'New Spare Parts',
    subtitle: 'Brand-New Original Equipment Components',
    description:
      'Factory-sealed genuine brake kits, adaptive air suspension struts, forged wheels, sensors, and service assemblies sourced directly for luxury workshops and private owners.',
    images: [
      '/src/assets/images/part_brake_system_1796107114977.jpg',
      '/src/assets/images/part_air_suspension_1796107115976.jpg',
      '/src/assets/images/part_alloy_wheels_1796107115067.jpg',
    ],
    coverage: 'Brakes, Air Suspension, Forged Wheels & Control Modules',
    warranty: '12-Month OEM Replacement Warranty',
    dispatchTime: '24–48h Nationwide Air Freight',
    catalogueHref: '/new-parts',
    catalogueLabel: 'Browse New Parts Inventory',
    highlights: [
      '100% authentic OEM-boxed components with serial traceability',
      'Direct workshop supply pricing for luxury service centers',
      'Insured express air and surface delivery across regions',
    ],
  },
];

export function mapServiceHrefToDetail(serviceIdOrHref: string): string {
  if (serviceIdOrHref.includes('sell')) return '/cars/sell-your-luxury-car';
  if (serviceIdOrHref.includes('buy-old') || serviceIdOrHref === 'srv-buy-car') {
    return '/cars/buy-old-luxury-car';
  }
  if (serviceIdOrHref.includes('scrap')) return '/services/buy-luxury-car-scrap';
  if (serviceIdOrHref.includes('used')) return '/services/old-spare-parts';
  if (serviceIdOrHref.includes('new')) return '/services/new-spare-parts';
  if (serviceIdOrHref === '/contact') return '/contact';
  return '/services/buy-luxury-car-scrap';
}
