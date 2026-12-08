import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CAR_OFFERINGS, SERVICE_OFFERINGS, mapServiceHrefToDetail } from '../lib/offerings.ts';
import type { ServiceItem } from '../types/index.ts';
import { SafeImage } from './SafeImage.tsx';

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
}

function resolveServicePresentation(detailPath: string, index: number, serviceId: string) {
  if (detailPath.startsWith('/cars/')) {
    const car =
      CAR_OFFERINGS.find((c) => `/cars/${c.slug}` === detailPath) || CAR_OFFERINGS[0];
    return {
      image: car.images[0],
      tag: car.mode === 'sell' ? 'Sell' : 'Buy',
    };
  }

  const srv =
    SERVICE_OFFERINGS.find((s) => `/services/${s.slug}` === detailPath) ||
    SERVICE_OFFERINGS[index % SERVICE_OFFERINGS.length];

  let tag = 'OEM';
  if (detailPath.includes('scrap')) tag = '24h';
  else if (detailPath.includes('old-spare-parts')) tag = 'Used';
  else if (detailPath.includes('new-spare-parts')) tag = 'New';
  else if (serviceId === 'srv-loan') tag = 'Loan';
  else if (serviceId === 'srv-insurance') tag = 'Insurance';

  return {
    image: srv.images[0],
    tag,
  };
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const detailPath = mapServiceHrefToDetail(service.href || service.id);
  const { image, tag } = resolveServicePresentation(detailPath, index, service.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.34, delay: Math.min(index * 0.045, 0.22), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
    >
      <Link
        to={detailPath}
        className="group flex flex-col justify-between h-full bg-[#F7F8FA] hover:bg-[#EFF1F5] rounded-2xl p-4 ring-1 ring-black/[0.04] hover:ring-black/[0.08] transition-all duration-300 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:shadow-[0_12px_26px_rgba(15,23,42,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
      >
        <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden rounded-xl mb-3 bg-white ring-1 ring-black/[0.03]">
          <SafeImage
            src={service.image || image}
            alt={service.title}
            fallbackLabel={service.title}
            className="w-full h-full object-contain p-2 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        </div>

        <div className="flex items-end justify-between gap-2 pt-1">
          <h3 className="text-[14px] sm:text-[15px] font-medium leading-snug text-[#141619] group-hover:text-[#EA580C] transition-colors line-clamp-2">
            {service.title}
          </h3>
          <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#64748B] tabular-nums shrink-0">
            <span>({tag})</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#EA580C] transition-all duration-200 hidden sm:inline" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
