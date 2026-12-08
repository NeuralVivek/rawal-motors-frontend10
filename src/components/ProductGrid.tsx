import type { Product } from '../types/index.ts';
import { ProductCard } from './ProductCard.tsx';

interface ProductGridProps {
  products: Product[];
  onEnquire: (product: Product) => void;
  loading?: boolean;
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  onEnquire,
  loading = false,
  emptyMessage = 'No spare parts match your current filter.',
}: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="h-80 rounded-2xl bg-white border border-black/5 animate-pulse" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-black/6 py-12 px-6 text-center">
        <p className="text-sm font-medium text-[#141619] mb-1">No Matching Parts Found</p>
        <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {products.map((product, idx) => (
        <ProductCard key={product.id} product={product} onEnquire={onEnquire} index={idx} />
      ))}
    </div>
  );
}
