import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { productGroups } from '../data/productGroups';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Search, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeGroup = searchParams.get('category') || 'all';
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesGroup = activeGroup === 'all' || product.groupSlug === activeGroup;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.botanicalName.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.applications.some((app) => app.toLowerCase().includes(query));

      return matchesGroup && matchesSearch;
    });
  }, [activeGroup, searchQuery]);

  const handleCategorySelect = (slug: string) => {
    if (slug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: slug });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-8">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Product Catalogue' }]} />

      {/* Page Header */}
      <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#E5DFD3] shadow-xs">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4E9A6E]">
            Wholesale &amp; Institutional Supply
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F6F4A] font-serif">
            B2B Product Catalogue
          </h1>
          <p className="text-sm text-[#2B2B2B]/80 max-w-2xl leading-relaxed">
            Standardized single-origin fruit purees, IQF slices, calibrated berries, and fruit powders available in commercial and export packaging formats.
          </p>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="space-y-4">
        {/* Category Tab Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
          <button
            onClick={() => handleCategorySelect('all')}
            className={`px-4 py-2 text-xs font-semibold rounded-md whitespace-nowrap transition-colors border ${
              activeGroup === 'all'
                ? 'bg-[#1F6F4A] text-white border-[#1F6F4A]'
                : 'bg-white text-[#2B2B2B] border-[#E5DFD3] hover:bg-[#FBF7F0]'
            }`}
          >
            All Categories ({products.length})
          </button>

          {productGroups.map((group) => {
            const count = products.filter((p) => p.groupSlug === group.slug).length;
            const isSelected = activeGroup === group.slug;
            return (
              <button
                key={group.id}
                onClick={() => handleCategorySelect(group.slug)}
                className={`px-4 py-2 text-xs font-semibold rounded-md whitespace-nowrap transition-colors border ${
                  isSelected
                    ? 'bg-[#1F6F4A] text-white border-[#1F6F4A]'
                    : 'bg-white text-[#2B2B2B] border-[#E5DFD3] hover:bg-[#FBF7F0]'
                }`}
              >
                {group.name.split('(')[0].trim()} ({count})
              </button>
            );
          })}
        </div>

        {/* Search input bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-3.5 rounded-lg border border-[#E5DFD3]">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4E9A6E]" />
            <input
              type="text"
              placeholder="Search by fruit name (e.g. Sitafal, Alphonso Mango, Guava, Blueberry)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-xs sm:text-sm bg-[#FBF7F0] border border-[#E5DFD3] rounded-md focus:outline-hidden focus:border-[#1F6F4A]"
            />
          </div>

          <div className="text-xs text-[#4E9A6E] font-medium flex items-center justify-between sm:justify-end gap-3">
            <span>
              Showing <strong className="text-[#1F6F4A]">{filteredProducts.length}</strong> products
            </span>
            {(searchQuery || activeGroup !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  handleCategorySelect('all');
                }}
                className="text-xs text-[#F4A83A] hover:underline font-semibold"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-[#E5DFD3] p-12 text-center space-y-4">
          <p className="text-base text-[#2B2B2B]">
            No fruit products found matching "<strong>{searchQuery}</strong>".
          </p>
          <p className="text-xs text-[#4E9A6E]">
            Looking for a custom fruit variety, specific cut, or harvest specification not listed? Reach out to us on mobile.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <button
              onClick={() => {
                setSearchQuery('');
                handleCategorySelect('all');
              }}
              className="px-4 py-2 bg-[#1F6F4A] text-white text-xs font-semibold rounded-md"
            >
              Clear Search Query
            </button>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="px-4 py-2 bg-[#F4A83A] text-[#1F6F4A] text-xs font-bold rounded-md inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Mobile: {siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
