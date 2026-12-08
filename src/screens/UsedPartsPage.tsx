import { useEffect, useMemo, useState } from 'react';
import { EnquiryModal } from '../components/EnquiryModal.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { SearchBar } from '../components/SearchBar.tsx';
import { useSite } from '../context/SiteContext.tsx';
import type { Product } from '../types/index.ts';

export function UsedPartsPage() {
  const { products: allProducts, applySeoPage } = useSite();
  const [query, setQuery] = useState('');
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);

  useEffect(() => {
    applySeoPage('products', 'Used Luxury Car Spare Parts | Rawal Motor');
  }, [applySeoPage]);

  const products = useMemo(() => {
    const search = query.trim().toLowerCase();
    return allProducts.filter((product) => {
      if (product.condition !== 'used') return false;
      if (!search) return true;

      const searchableText = [
        product.name,
        product.description,
        product.compatibleModels,
        product.oemPartNumber,
        product.categoryName,
        ...product.compatibleBrands,
      ]
        .join(' ')
        .toLowerCase();
      return searchableText.includes(search);
    });
  }, [allProducts, query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141619]">
            Old & Used Luxury Spare Parts
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Low-mileage, diagnostic-verified OEM salvage parts with fitment guarantee.
          </p>
        </div>
        <div className="w-full md:w-80">
          <SearchBar value={query} onChange={setQuery} placeholder="Search used OEM parts..." />
        </div>
      </div>

      <ProductGrid products={products} onEnquire={setEnquiryProduct} />
      <EnquiryModal product={enquiryProduct} onClose={() => setEnquiryProduct(null)} />
    </div>
  );
}
