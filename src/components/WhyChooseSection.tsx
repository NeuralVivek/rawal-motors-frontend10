import { motion } from 'motion/react';
import type { WhyChooseItem } from '../types/index.ts';

interface WhyChooseSectionProps {
  heading: string;
  items: WhyChooseItem[];
}

export function WhyChooseSection({ heading, items }: WhyChooseSectionProps) {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-white border-y border-black/6 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="why-choose-heading"
          className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141619] mb-6"
        >
          {heading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="bg-[#F7F8FA] hover:bg-white rounded-2xl p-5 space-y-2 border border-transparent hover:border-[#EA580C]/20 transition-all duration-200 hover:shadow-[0_10px_24px_rgba(15,23,42,0.06)]"
            >
              <div className="flex items-center justify-between text-xs font-medium text-[#64748B]">
                <span className="tabular-nums">0{idx + 1}.</span>
                <span className="text-[#EA580C] font-semibold tabular-nums">{item.metric}</span>
              </div>
              <h3 className="text-base font-semibold text-[#141619]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
