import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductGroup } from '../types';
import { ArrowRight, Layers } from 'lucide-react';
import { getProductsByGroup } from '../data/products';

interface CategoryCardProps {
  group: ProductGroup;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ group }) => {
  const [imgSrc, setImgSrc] = useState(group.image);
  const count = getProductsByGroup(group.slug).length;

  return (
    <Link
      to={`/products/${group.slug}`}
      className="group bg-white rounded-lg border border-[#E5DFD3] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:border-[#1F6F4A]/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#FBF7F0]">
        <img
          src={imgSrc}
          alt={group.name}
          onError={() => setImgSrc('/images/products/product-placeholder.jpg')}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 group-hover:opacity-60 transition-opacity" />
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#1F6F4A]/90 px-2 py-0.5 rounded backdrop-blur-xs mb-1">
            <Layers className="w-3 h-3" />
            {count} Products
          </span>
          <h3 className="text-lg sm:text-xl font-bold font-serif leading-tight drop-shadow-xs">
            {group.name}
          </h3>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <p className="text-xs text-[#2B2B2B]/80 leading-relaxed line-clamp-2">
          {group.tagline}
        </p>

        <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#1F6F4A] group-hover:text-[#4E9A6E] transition-colors border-t border-gray-100">
          <span>Explore Category Products</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
};
