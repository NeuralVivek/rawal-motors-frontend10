import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext.tsx';
import { buildWhatsAppUrl } from '../lib/utils.ts';
import type { Product } from '../types/index.ts';
import { SafeImage } from './SafeImage.tsx';

interface ProductCardProps {
  product: Product;
  onEnquire?: (product: Product) => void;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { settings } = useSite();
  const whatsappHref = buildWhatsAppUrl(
    settings?.whatsappNumber || '919811045290',
    `Hello ${settings?.brandName || 'Rawal Motor'}, I would like an enquiry for: ${product.name} (${product.condition.toUpperCase()}) - OEM: ${product.oemPartNumber || 'N/A'}`
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.36, delay: Math.min(index * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      className="group flex flex-col justify-between bg-white rounded-2xl border border-black/6 overflow-hidden transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)]"
    >
      <Link
        to={`/products/${product.slug}`}
        className="block bg-white aspect-[4/3] p-4 flex items-center justify-center overflow-hidden border-b border-black/5"
      >
        <SafeImage
          src={product.images[0]}
          alt={product.imageAlt || product.name}
          fallbackLabel={product.name}
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span className={product.condition === 'new' ? 'text-[#EA580C] font-semibold' : 'font-semibold text-[#141619]'}>
              {product.condition === 'new' ? 'New OEM' : 'Inspected Used'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.categoryName}</span>
          </div>

          <h3>
            <Link
              to={`/products/${product.slug}`}
              className="block text-[15px] sm:text-base font-semibold text-[#141619] hover:text-[#EA580C] transition-colors leading-snug line-clamp-2"
            >
              {product.name}
            </Link>
          </h3>

          <p className="text-xs sm:text-[13px] text-[#64748B] line-clamp-1">
            {product.compatibleModels}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Link
            to={`/products/${product.slug}`}
            className="group/btn flex-1 h-10 px-4 rounded-xl bg-[#141619] hover:bg-[#272A30] text-white text-xs sm:text-[13px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>

          <motion.a
            whileTap={{ scale: 0.95 }}
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp enquiry for ${product.name}`}
            className="h-10 w-10 rounded-xl bg-[#F4F5F7] hover:bg-[#E7ECEF] text-[#141619] inline-flex items-center justify-center transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#16A34A]" />
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}
