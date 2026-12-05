import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { getProductGroupBySlug } from '../data/productGroups';
import { ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [imgSrc, setImgSrc] = useState<string>(product.image);
  const group = getProductGroupBySlug(product.groupSlug);

  const handleImageError = () => {
    // Rule 15: If product image fails, show the placeholder.
    // Do NOT automatically substitute another fruit image.
    setImgSrc('/images/products/product-placeholder.jpg');
  };

  return (
    <div className="bg-white rounded-lg border border-[#E5DFD3] overflow-hidden flex flex-col transition-all hover:shadow-md hover:border-[#4E9A6E]/50 group">
      {/* Product Image Area */}
      <Link
        to={`/products/${product.groupSlug}/${product.slug}`}
        className="relative block aspect-[4/3] bg-[#FBF7F0] overflow-hidden"
      >
        <img
          src={imgSrc}
          alt={product.name}
          onError={handleImageError}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {group && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[11px] font-medium bg-[#1F6F4A] text-white rounded shadow-xs">
            {group.name.split('(')[0].trim()}
          </span>
        )}
        {product.isFeatured && (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#F4A83A] text-white rounded shadow-xs">
            Export Grade
          </span>
        )}
      </Link>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <Link
            to={`/products/${product.groupSlug}/${product.slug}`}
            className="group-hover:text-[#1F6F4A] transition-colors"
          >
            <h3 className="text-lg font-bold text-[#1F6F4A] leading-snug line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-[#4E9A6E] italic mt-0.5 mb-3 font-serif">
            {product.botanicalName}
          </p>

          <p className="text-xs text-[#2B2B2B]/80 line-clamp-2 mb-3 leading-relaxed">
            {product.description}
          </p>

          {/* Quick Technical Specs Grid */}
          <div className="grid grid-cols-2 gap-2 text-[11px] bg-[#FBF7F0] p-2.5 rounded border border-[#E5DFD3]/60 mb-4">
            <div>
              <span className="text-[#4E9A6E] font-medium block">Brix / Spec:</span>
              <span className="text-[#2B2B2B] font-semibold truncate block" title={product.brix}>
                {product.brix}
              </span>
            </div>
            <div>
              <span className="text-[#4E9A6E] font-medium block">Shelf Life:</span>
              <span className="text-[#2B2B2B] font-semibold truncate block">
                {product.shelfLife.split(' ')[0]} {product.shelfLife.split(' ')[1] || 'Frozen'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls - Product Display Only */}
        <div className="pt-2 border-t border-gray-100 flex items-center">
          <Link
            to={`/products/${product.groupSlug}/${product.slug}`}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold text-[#1F6F4A] bg-[#1F6F4A]/10 hover:bg-[#1F6F4A]/15 rounded transition-colors"
          >
            <span>View Product Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
