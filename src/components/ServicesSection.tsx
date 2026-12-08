import { useState } from 'react';
import { motion } from 'motion/react';
import { useSite } from '../context/SiteContext.tsx';
import type { ServiceItem } from '../types/index.ts';
import { ServiceCard } from './ServiceCard.tsx';

interface ServicesSectionProps {
  heading: string;
  services: ServiceItem[];
}

export function ServicesSection({ heading, services }: ServicesSectionProps) {
  const { settings } = useSite();
  const [showAll, setShowAll] = useState(false);
  const hp = settings?.homepage;

  const extraCarServices: ServiceItem[] = [
    {
      id: 'srv-sell-car',
      title: hp?.sellCarTitle || 'Sell Your Luxury Car',
      description:
        hp?.sellCarDescription ||
        'Get an instant market valuation for pre-owned, accidental, or non-running luxury cars.',
      href: '/cars/sell-your-luxury-car',
      ctaLabel: 'Sell Car',
    },
    {
      id: 'srv-buy-car',
      title: hp?.buyCarTitle || 'Buy Old Luxury Car',
      description:
        hp?.buyCarDescription ||
        'Explore inspected, documented pre-owned luxury sedans and SUVs.',
      href: '/cars/buy-old-luxury-car',
      ctaLabel: 'Browse Cars',
    },
  ];

  // Prioritize New & Old Spare Parts alongside Sell & Buy Car in the 4-card default grid
  const orderedBase = [...services].sort((a, b) => {
    const rank = (s: ServiceItem) =>
      s.id === 'srv-new' ? 1 : s.id === 'srv-used' ? 2 : s.id === 'srv-scrap' ? 5 : 3;
    return rank(a) - rank(b);
  });

  const mergedServices = [...orderedBase];
  for (const carSrv of extraCarServices) {
    const alreadyPresent = mergedServices.some(
      (s) => s.href === carSrv.href || s.id === carSrv.id
    );
    if (!alreadyPresent) {
      mergedServices.splice(Math.min(2 + extraCarServices.indexOf(carSrv), mergedServices.length), 0, carSrv);
    }
  }

  const displayed = showAll ? mergedServices : mergedServices.slice(0, 4);

  return (
    <section
      aria-labelledby="services-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
    >
      <div className="bg-white rounded-[28px] md:rounded-3xl px-4 sm:px-6 lg:px-8 pt-6 pb-8 shadow-[0_6px_28px_rgba(15,23,42,0.04)] ring-1 ring-black/[0.04]">
        <div className="flex items-center justify-between mb-5">
          <h2
            id="services-heading"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141619]"
          >
            {heading}
          </h2>
          {mergedServices.length > 4 && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowAll((prev) => !prev)}
              className="text-sm font-medium text-[#EA580C] hover:text-[#C2410C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showAll ? 'Show Less' : 'View All'}
            </motion.button>
          )}
        </div>

        <motion.div layout className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {displayed.map((service, idx) => (
            <ServiceCard key={service.id} service={service} index={idx} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
