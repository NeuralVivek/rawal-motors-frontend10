import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { SafeImage } from './SafeImage.tsx';

interface ScrapCardItem {
  id: string;
  title: string;
  sublabel: string;
  tag: string;
  to: string;
  image: string;
}

const SCRAP_CARDS: ScrapCardItem[] = [
  {
    id: 'scrap-buy',
    title: 'Sell Luxury Car Scrap',
    sublabel: '15+ Year Old & Dead Cars',
    tag: 'Scrap',
    to: '/services/buy-luxury-car-scrap',
    image: '/src/assets/images/scrap_luxury_sedan_1796144080624.jpg',
  },
  {
    id: 'scrap-quote',
    title: 'Instant Scrap Valuation',
    sublabel: '15 Year Old Dead & Accidental',
    tag: '24h',
    to: '/scrap-purchase',
    image: '/src/assets/images/scrap_luxury_suv_1796144081930.jpg',
  },
];

export function CarScrapSection() {
  return (
    <section
      aria-labelledby="car-scrap-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
    >
      <div className="bg-white rounded-[28px] md:rounded-3xl px-4 sm:px-6 lg:px-8 pt-6 pb-8 shadow-[0_6px_28px_rgba(15,23,42,0.04)] ring-1 ring-black/[0.04]">
        <div className="flex items-center justify-between mb-5">
          <h2
            id="car-scrap-heading"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141619]"
          >
            Sell Old & Damaged Luxury Cars
          </h2>
          <Link
            to="/scrap-purchase"
            className="text-sm font-medium text-[#EA580C] hover:text-[#C2410C] transition-colors whitespace-nowrap shrink-0"
          >
            Get Quote
          </Link>
        </div>

        <motion.div layout className="grid grid-cols-2 gap-3.5 sm:gap-5">
          {SCRAP_CARDS.map((card, idx) => (
            <motion.div
              key={card.id}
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
                to={card.to}
                className="group flex flex-col justify-between h-full bg-[#F7F8FA] hover:bg-[#EFF1F5] rounded-2xl p-4 ring-1 ring-black/[0.04] hover:ring-black/[0.08] transition-all duration-300 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:shadow-[0_12px_26px_rgba(15,23,42,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
              >
                <div className="w-full aspect-[4/3] sm:aspect-[16/10] flex items-center justify-center overflow-hidden rounded-xl mb-3 bg-white ring-1 ring-black/[0.04]">
                  <SafeImage
                    src={card.image}
                    alt={`${card.title} - ${card.sublabel}`}
                    fallbackLabel={card.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </div>

                <div className="space-y-1 pt-0.5">
                  <p className="text-[11px] sm:text-xs font-medium text-[#EA580C]">
                    {card.sublabel}
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="text-[14px] sm:text-[15px] font-medium leading-snug text-[#141619] group-hover:text-[#EA580C] transition-colors line-clamp-2">
                      {card.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#64748B] tabular-nums shrink-0">
                      <span>({card.tag})</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#EA580C] transition-all duration-200 hidden sm:inline" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
