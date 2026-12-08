import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import type { Category } from '../types/index.ts';
import { SafeImage } from './SafeImage.tsx';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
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
        to={`/categories/${encodeURIComponent(category.slug)}`}
        className="group flex flex-col justify-between h-full bg-[#F7F8FA] hover:bg-[#EFF1F5] rounded-2xl p-4 ring-1 ring-black/[0.04] hover:ring-black/[0.08] transition-all duration-300 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:shadow-[0_12px_26px_rgba(15,23,42,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
      >
        <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden rounded-xl mb-3 bg-white ring-1 ring-black/[0.03]">
          <SafeImage
            src={category.image}
            alt={category.imageAlt || category.name}
            fallbackLabel={category.name}
            className="w-full h-full object-contain p-2 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
        </div>

        <div className="flex items-end justify-between gap-2 pt-1">
          <h3 className="text-[14px] sm:text-[15px] font-medium leading-snug text-[#141619] group-hover:text-[#EA580C] transition-colors line-clamp-2">
            {category.name}
          </h3>
          <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#64748B] tabular-nums shrink-0">
            <span>({category.itemCount})</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#EA580C] transition-all duration-200 hidden sm:inline" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
