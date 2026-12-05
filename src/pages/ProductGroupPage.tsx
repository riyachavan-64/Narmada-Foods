import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { getProductGroupBySlug, productGroups } from '../data/productGroups';
import { getProductsByGroup } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CheckCircle2, ArrowLeft, Snowflake, Package, ShieldCheck } from 'lucide-react';

export const ProductGroupPage: React.FC = () => {
  const { groupSlug } = useParams<{ groupSlug: string }>();
  const group = getProductGroupBySlug(groupSlug || '');

  if (!group) {
    return <Navigate to="/products" replace />;
  }

  const groupProducts = getProductsByGroup(group.slug);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-10">
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Product Catalogue', path: '/products' },
          { label: group.name }
        ]}
      />

      {/* Category Hero Banner */}
      <div className="bg-white rounded-xl border border-[#E5DFD3] overflow-hidden shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Text Content */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4E9A6E]">
                <span>Category Range</span>
                <span>&bull;</span>
                <span>{groupProducts.length} Standard Specifications</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F6F4A] font-serif leading-tight">
                {group.name}
              </h1>
              <p className="text-sm sm:text-base text-[#4E9A6E] font-medium leading-snug">
                {group.tagline}
              </p>
              <p className="text-sm text-[#2B2B2B]/85 leading-relaxed">
                {group.description}
              </p>
            </div>

            {/* Highlight features bullets */}
            <div className="space-y-2 pt-2 border-t border-gray-100">
              <span className="text-xs font-bold text-[#1F6F4A] block">
                Standard Quality &amp; Processing Benchmarks:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {group.highlightFeatures.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#2B2B2B]/85">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1F6F4A] flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/products"
                className="px-4 py-2.5 text-xs font-semibold text-[#1F6F4A] border border-[#1F6F4A]/30 rounded-md hover:bg-[#1F6F4A]/5 transition-colors flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Categories</span>
              </Link>
            </div>
          </div>

          {/* Category Image */}
          <div className="lg:col-span-5 bg-[#FBF7F0] relative min-h-[260px] lg:min-h-full">
            <img
              src={imgError ? '/images/products/product-placeholder.jpg' : group.image}
              alt={group.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover min-h-[260px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:hidden" />
          </div>
        </div>
      </div>

      {/* Category Products Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1F6F4A]">
            Available Products in {group.name.split('(')[0].trim()}
          </h2>
          <span className="text-xs text-[#4E9A6E] font-medium">
            {groupProducts.length} items listed
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {groupProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>

      {/* Industrial Packaging & Storage Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-6 sm:p-8 rounded-xl border border-[#E5DFD3]">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center flex-shrink-0">
            <Snowflake className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#1F6F4A]">Sub-Zero Storage</h4>
            <p className="text-xs text-[#2B2B2B]/80 mt-1 leading-relaxed">
              Maintained at -18°C throughout storage, inland reefer transit, and ocean voyage to safeguard natural viscosity.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center flex-shrink-0">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#1F6F4A]">Export Packaging Formats</h4>
            <p className="text-xs text-[#2B2B2B]/80 mt-1 leading-relaxed">
              Supplied in 1kg pouches, 5kg/10kg/20kg food-grade pails, aseptic bag-in-box, and 215kg aseptic drums.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#1F6F4A]">Batch Certification (COA)</h4>
            <p className="text-xs text-[#2B2B2B]/80 mt-1 leading-relaxed">
              Every dispatched lot is accompanied by physical, chemical, and microbiological Certificates of Analysis.
            </p>
          </div>
        </div>
      </div>

      {/* Other Categories Nav */}
      <div className="pt-4 border-t border-[#E5DFD3]">
        <span className="text-xs font-bold uppercase tracking-wider text-[#4E9A6E] block mb-3">
          Explore Other Ranges
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {productGroups
            .filter((g) => g.slug !== group.slug)
            .map((other) => (
              <Link
                key={other.id}
                to={`/products/${other.slug}`}
                className="p-3 bg-white rounded-lg border border-[#E5DFD3] hover:border-[#1F6F4A] hover:bg-[#FBF7F0] transition-colors text-xs font-semibold text-[#1F6F4A] truncate"
              >
                {other.name.split('(')[0].trim()} &rarr;
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
};
