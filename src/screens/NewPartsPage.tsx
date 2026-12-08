import { useEffect, useMemo, useState } from 'react';
import { EnquiryModal } from '../components/EnquiryModal.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { SearchBar } from '../components/SearchBar.tsx';
import { useSite } from '../context/SiteContext.tsx';
import type { Product } from '../types/index.ts';

export function NewPartsPage() {
  const { products: allProducts, applySeoPage } = useSite();
  const [query, setQuery] = useState('');
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);

  useEffect(() => {
    applySeoPage('products', 'New OEM Luxury Car Spare Parts | Rawal Motor');
  }, [applySeoPage]);

  const products = useMemo(() => {
    const search = query.trim().toLowerCase();
    return allProducts.filter((product) => {
      if (product.condition !== 'new') return false;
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
            New Luxury Car Spare Parts
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Factory-sealed genuine brake systems, suspension struts, lighting, and modules.
          </p>
        </div>
        <div className="w-full md:w-80">
          <SearchBar value={query} onChange={setQuery} placeholder="Search new OEM parts..." />
        </div>
      </div>

      <ProductGrid products={products} onEnquire={setEnquiryProduct} />
      <EnquiryModal product={enquiryProduct} onClose={() => setEnquiryProduct(null)} />
    </div>
  );
}
