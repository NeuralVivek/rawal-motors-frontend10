import { useState } from 'react';
import { motion } from 'motion/react';
import type { Category } from '../types/index.ts';
import { CategoryCard } from './CategoryCard.tsx';

interface CategoryGridProps {
  heading: string;
  categories: Category[];
  loading?: boolean;
}

export function CategoryGrid({ heading, categories, loading = false }: CategoryGridProps) {
  const [showAll, setShowAll] = useState(false);

  const visibleCategories = showAll
    ? categories
    : categories.filter((c) => c.showOnHome).slice(0, 6);
  const displayed = visibleCategories.length > 0 ? visibleCategories : categories.slice(0, 6);

  return (
    <section
      aria-labelledby="categories-heading"
      className="bg-white rounded-t-[28px] md:rounded-3xl -mt-6 md:-mt-8 relative z-10 px-4 sm:px-6 lg:px-8 pt-6 pb-8 shadow-[0_-6px_28px_rgba(15,23,42,0.05)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <h2
            id="categories-heading"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141619]"
          >
            {heading}
          </h2>
          {categories.length > displayed.length || showAll ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowAll((prev) => !prev)}
              className="text-sm font-medium text-[#EA580C] hover:text-[#C2410C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showAll ? 'Show Less' : 'View All'}
            </motion.button>
          ) : null}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-44 rounded-2xl bg-[#F4F5F7] animate-pulse" />
            ))}
          </div>
        ) : displayed.length === 0 ? (
          <p className="text-sm text-[#64748B] py-6">No categories configured yet.</p>
        ) : (
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-5">
            {displayed.map((cat, idx) => (
              <CategoryCard key={cat.id} category={cat} index={idx} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
