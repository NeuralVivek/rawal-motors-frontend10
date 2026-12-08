import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EnquiryModal } from '../components/EnquiryModal.tsx';
import { ProductGrid } from '../components/ProductGrid.tsx';
import { SearchBar } from '../components/SearchBar.tsx';
import { useSite } from '../context/SiteContext.tsx';
import type { Product } from '../types/index.ts';

export function ProductsPage() {
  const { categories, products: allProducts, applySeoPage } = useSite();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [condition, setCondition] = useState(searchParams.get('condition') || 'all');
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);

  useEffect(() => {
    applySeoPage('products');
  }, [applySeoPage]);

  const products = useMemo(() => {
    const search = query.trim().toLowerCase();
    const category = selectedCategory.toLowerCase();

    return allProducts.filter((product) => {
      if (condition !== 'all' && product.condition !== condition) return false;
      if (
        category &&
        product.categoryId.toLowerCase() !== category &&
        !product.categoryName.toLowerCase().includes(category) &&
        product.categoryId.toLowerCase().replace('cat-', '') !== category
      ) {
        return false;
      }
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
  }, [allProducts, condition, query, selectedCategory]);

  const syncUrl = (nextQ: string, nextCat: string, nextCond: string) => {
    const next = new URLSearchParams();
    if (nextQ) next.set('q', nextQ);
    if (nextCat) next.set('category', nextCat);
    if (nextCond && nextCond !== 'all') next.set('condition', nextCond);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141619]">
              Spare Parts Catalogue
            </h1>
            <p className="text-sm text-[#475569] mt-1">
              Browse genuine new OEM and inspected used luxury vehicle components.
            </p>
          </div>
          <div className="w-full md:w-96">
            <SearchBar
              value={query}
              onChange={(val) => {
                setQuery(val);
                syncUrl(val, selectedCategory, condition);
              }}
              onSubmit={(val) => syncUrl(val, selectedCategory, condition)}
            />
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-black/6 p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('');
                syncUrl(query, '', condition);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                !selectedCategory
                  ? 'bg-[#141619] text-white'
                  : 'text-[#475569] hover:bg-[#F4F5F7]'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  syncUrl(query, cat.id, condition);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#141619] text-white'
                    : 'text-[#475569] hover:bg-[#F4F5F7]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#F4F5F7] rounded-xl shrink-0">
            {(['all', 'new', 'used'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setCondition(tab);
                  syncUrl(query, selectedCategory, tab);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  condition === tab
                    ? 'bg-white text-[#141619] shadow-sm'
                    : 'text-[#64748B] hover:text-[#141619]'
                }`}
              >
                {tab === 'all' ? 'All' : tab === 'new' ? 'New' : 'Used'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ProductGrid
        products={products}
        onEnquire={(p) => setEnquiryProduct(p)}
      />

      <EnquiryModal product={enquiryProduct} onClose={() => setEnquiryProduct(null)} />
    </div>
  );
}
