export interface CategorySupplyProfile {
  kicker: string;
  description: string;
  warranty: string;
  dispatchTime: string;
  components: string[];
}

export const ALL_SUPPLIED_LUXURY_BRANDS = [
  'Mercedes-Benz',
  'BMW',
  'Audi',
  'Range Rover',
  'Porsche',
  'Jaguar',
  'Volvo',
  'Lexus',
  'Bentley',
  'Mini & Maserati',
];

const CATEGORY_PROFILES: Record<string, CategorySupplyProfile> = {
  'engine-gearbox': {
    kicker: 'All Luxury Brands · Powertrain Supply',
    description:
      'We supply complete engines, automatic gearboxes, turbochargers, and drivetrain assemblies across all luxury car brands—available in both brand-new OEM and compression-tested low-mileage used units.',
    warranty: '30–60 Day Mechanical Warranty',
    dispatchTime: 'Same-Day Crated Freight',
    components: [
      'Complete Long-Block & Short-Block Engines (Petrol, Diesel & Hybrid)',
      'Automatic, Dual-Clutch & 8HP/9G-Tronic Gearboxes',
      'Twin-Scroll Turbochargers, Superchargers & Intercoolers',
      'Transfer Cases, Front/Rear Differentials & Drive Shafts',
      'Fuel Injectors, High-Pressure Pumps & Cooling Assemblies',
    ],
  },
  'headlights-taillights': {
    kicker: 'All Luxury Brands · Automotive Lighting',
    description:
      'Complete supply of Matrix LED, Laserlight, Xenon HID headlamps, and OLED/LED taillights for every major luxury marque—matched accurately by chassis VIN and connector pinout.',
    warranty: '30-Day Used / 12-Month New OEM',
    dispatchTime: '24-Hour Insured Air Dispatch',
    components: [
      'Matrix LED, Pixel LED & Laser Front Headlight Assemblies',
      'Smoked & Clear Rear LED Taillight Clusters',
      'Adaptive Headlight Ballasts, AFS & DRL Control Modules',
      'Fog Lamps, Cornering Lights & Dynamic Turn Indicators',
      'Headlamp Washer Jets, Brackets & Leveling Sensors',
    ],
  },
  'brake-system': {
    kicker: 'All Luxury Brands · Braking Systems',
    description:
      'Multi-brand supply of factory-grade brake calipers, cross-drilled discs, carbon-ceramic rotors, ceramic pads, and ABS hydraulic units engineered for high-performance luxury vehicles.',
    warranty: '12-Month OEM Fitment Guarantee',
    dispatchTime: 'Same-Day Express Dispatch',
    components: [
      '4-Piston, 6-Piston & 8-Piston Performance Brake Calipers',
      'Ventilated, Cross-Drilled & Carbon-Ceramic Brake Discs',
      'Low-Dust OEM Brake Pads & Electronic Wear Sensors',
      'ABS Hydraulic Pump Units & Electronic Parking Brake Motors',
      'Brake Boosters, Master Cylinders & Braided Brake Lines',
    ],
  },
  'tyres-wheels': {
    kicker: 'All Luxury Brands · Wheels & Tyres',
    description:
      'Genuine OEM forged alloy rims, staggered wheel sets, run-flat luxury tyres, and TPMS valve sensors supplied for sedans, coupes, and flagship SUVs across all luxury makes.',
    warranty: '12-Month Structural Guarantee',
    dispatchTime: '24–48h Nationwide Delivery',
    components: [
      '19" to 23" Genuine Forged & Diamond-Cut Alloy Wheel Sets',
      'Single Replacement OEM Wheels Matched by Part Code',
      'Run-Flat & High-Performance Luxury Summer/All-Season Tyres',
      'OEM Tyre Pressure Monitoring (TPMS) Sensors & Center Caps',
      'Wheel Hubs, Wheel Bearings & Extended Lug Bolt Kits',
    ],
  },
  suspension: {
    kicker: 'All Luxury Brands · Ride & Chassis',
    description:
      'Complete adaptive air suspension struts, air compressors, valve blocks, active roll bars, and control arm kits supplied across all European and Japanese luxury platforms.',
    warranty: '12-Month New / 30-Day Tested Used',
    dispatchTime: 'Same-Day Express Dispatch',
    components: [
      'Front & Rear Adaptive Air Suspension Struts & Air Springs',
      'Air Suspension Compressors, Relay Kits & Solenoid Valve Blocks',
      'Magnetic Ride & Electronic Damper Shock Absorbers',
      'Aluminum Upper/Lower Control Arms, Ball Joints & Bushings',
      'Electric Power Steering Racks, Tie Rods & Ride Height Sensors',
    ],
  },
  'body-parts': {
    kicker: 'All Luxury Brands · Exterior Body Panels',
    description:
      'Original factory aluminum bonnets, front/rear bumpers, fenders, doors, panoramic roofs, and signature grilles supplied for all luxury car models with clean un-repaired geometry.',
    warranty: 'VIN-Verified OEM Fitment',
    dispatchTime: '24–48h Protected Freight',
    components: [
      'Front & Rear Bumpers, Diffusers, Splitters & Tow Covers',
      'Aluminum Hoods, Front Fenders, Doors & Boot Lids',
      'Signature Front Grilles, Side Skirts & Active Air Shutters',
      'Auto-Folding Heated Side Mirrors with 360° Camera Housings',
      'Panoramic Sunroof Glass Panels, Rails & Radiator Supports',
    ],
  },
  'interior-parts': {
    kicker: 'All Luxury Brands · Cabin & Trim',
    description:
      'Authentic luxury cabin interiors including multifunction steering wheels, airbag modules, climate displays, ventilated seats, and infotainment screens supplied across all luxury brands.',
    warranty: '30-Day Inspection Guarantee',
    dispatchTime: 'Same-Day Express Dispatch',
    components: [
      'Leather & Carbon Steering Wheels with Shift Paddles',
      'OEM Driver, Passenger & Curtain Airbag Modules',
      'Digital Instrument Clusters, Touchscreens & Climate Panels',
      'Ventilated Leather Seats, Center Consoles & Trim Garnishes',
      'Burmester / Harman / Meridian Amplifier & Speaker Systems',
    ],
  },
  'electrical-parts': {
    kicker: 'All Luxury Brands · Electronics & Modules',
    description:
      'Diagnostic-verified ECUs, body control modules, alternators, wiring harnesses, radar/ADAS sensors, and battery management units supplied for every modern luxury car brand.',
    warranty: 'Coding & Diagnostic Verified',
    dispatchTime: 'Same-Day Air Dispatch',
    components: [
      'Engine Control Units (ECU), Transmission TCM & BCM Modules',
      '360° Surround Cameras, Parking Radars & ADAS Sensors',
      'Alternators, Starter Motors & 48V Mild-Hybrid Components',
      'Keyless Entry Antennas, Door Lock Actuators & Window Regulators',
      'Complete OEM Wiring Harnesses, Fuse Boxes & SAM Modules',
    ],
  },
};

export function getCategorySupplyProfile(slug: string, name: string): CategorySupplyProfile {
  if (CATEGORY_PROFILES[slug]) {
    return CATEGORY_PROFILES[slug];
  }
  return {
    kicker: `All Luxury Brands · ${name}`,
    description: `We supply genuine new OEM and diagnostic-verified used ${name.toLowerCase()} across all luxury car brands. Share your vehicle brand, model, or VIN for immediate availability and pricing.`,
    warranty: 'VIN-Matched OEM Guarantee',
    dispatchTime: 'Same-Day Express Dispatch',
    components: [
      `Brand-New OEM ${name} Components`,
      `Low-Mileage Tested Donor ${name} Assemblies`,
      'VIN & Part-Number Fitment Verification Included',
      'Insured Express Nationwide & Export Delivery',
    ],
  };
}
