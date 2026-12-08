import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CAR_OFFERINGS } from '../lib/offerings.ts';
import { SafeImage } from './SafeImage.tsx';

export type CarTradeMode = 'sell' | 'buy';

interface SellBuyCarSectionProps {
  heading?: string;
  sellTitle?: string;
  sellDescription?: string;
  buyTitle?: string;
  buyDescription?: string;
}

export function SellBuyCarSection({
  heading = 'Sell & Buy Luxury Cars',
  sellTitle,
  sellDescription,
  buyTitle,
  buyDescription,
}: SellBuyCarSectionProps) {
  const cards = CAR_OFFERINGS.slice(0, 2).map((item) => {
    const title = item.mode === 'sell' ? sellTitle || item.title : buyTitle || item.title;
    const desc =
      item.mode === 'sell'
        ? sellDescription || item.description
        : buyDescription || item.description;
    return { ...item, title, desc };
  });

  return (
    <section
      aria-labelledby="sell-buy-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
    >
      <div className="bg-white rounded-[28px] md:rounded-3xl px-4 sm:px-6 lg:px-8 pt-6 pb-8 shadow-[0_6px_28px_rgba(15,23,42,0.04)] ring-1 ring-black/[0.04]">
        <div className="flex items-center justify-between mb-5">
          <h2
            id="sell-buy-heading"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141619]"
          >
            {heading}
          </h2>
          <Link
            to="/cars/sell-your-luxury-car"
            className="text-sm font-medium text-[#EA580C] hover:text-[#C2410C] transition-colors whitespace-nowrap shrink-0"
          >
            Get Quote
          </Link>
        </div>

        <motion.div layout className="grid grid-cols-2 gap-3.5 sm:gap-5">
          {cards.map((car, idx) => (
            <motion.div
              key={car.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.34,
                delay: Math.min(idx * 0.045, 0.22),
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.985 }}
            >
              <Link
                to={`/cars/${car.slug}`}
                className="group flex flex-col justify-between h-full bg-[#F7F8FA] hover:bg-[#EFF1F5] rounded-2xl p-4 ring-1 ring-black/[0.04] hover:ring-black/[0.08] transition-all duration-300 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:shadow-[0_12px_26px_rgba(15,23,42,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
              >
                <div className="w-full aspect-[4/3] sm:aspect-[16/10] flex items-center justify-center overflow-hidden rounded-xl mb-3 bg-white ring-1 ring-black/[0.03]">
                  <SafeImage
                    src={car.images[0]}
                    alt={car.title}
                    fallbackLabel={car.title}
                    className="w-full h-full object-contain p-2 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </div>

                <div className="flex items-end justify-between gap-2 pt-1">
                  <h3 className="text-[14px] sm:text-[15px] font-medium leading-snug text-[#141619] group-hover:text-[#EA580C] transition-colors line-clamp-2">
                    {car.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#64748B] tabular-nums shrink-0">
                    <span>({car.mode === 'sell' ? 'Sell' : 'Buy'})</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#EA580C] transition-all duration-200 hidden sm:inline" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
