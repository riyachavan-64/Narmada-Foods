import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { getProductBySlug, getProductsByGroup } from '../data/products';
import { getProductGroupBySlug } from '../data/productGroups';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { siteConfig } from '../data/siteConfig';
import {
  FileSpreadsheet,
  MessageCircle,
  Phone,
  ShieldCheck,
  Snowflake,
  Package,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Info
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { productSlug } = useParams<{ productSlug: string; groupSlug: string }>();
  const product = getProductBySlug(productSlug || '');

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const group = getProductGroupBySlug(product.groupSlug);
  const [imgSrc, setImgSrc] = useState<string>(product.image);

  // Fallback to placeholder if not found
  const handleImageError = () => {
    setImgSrc('/images/products/product-placeholder.jpg');
  };

  const whatsappMsg = `Hello Narmada Food, I am inquiring about industrial bulk procurement and technical specs for ${product.name} (${product.botanicalName}). Please share commercial terms and COA.`;

  const relatedProducts = getProductsByGroup(product.groupSlug)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-12">
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Product Catalogue', path: '/products' },
          ...(group ? [{ label: group.name, path: `/products/${group.slug}` }] : []),
          { label: product.name }
        ]}
      />

      {/* Main Product Hero Grid */}
      <div className="bg-white rounded-xl border border-[#E5DFD3] p-6 sm:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Product Visuals */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-[#FBF7F0] border border-[#E5DFD3]">
              <img
                src={imgSrc}
                alt={product.name}
                onError={handleImageError}
                className="w-full h-full object-cover"
                loading="eager"
              />
              {group && (
                <Link
                  to={`/products/${group.slug}`}
                  className="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold bg-[#1F6F4A] text-white rounded-md hover:bg-[#185539] transition-colors shadow-xs"
                >
                  {group.name.split('(')[0].trim()}
                </Link>
              )}
            </div>

            {/* Quality Seals Strip under image */}
            <div className="grid grid-cols-3 gap-2 text-center text-[11px] bg-[#FBF7F0] p-3 rounded-lg border border-[#E5DFD3]/70">
              <div className="space-y-0.5">
                <Snowflake className="w-4 h-4 text-[#1F6F4A] mx-auto" />
                <span className="font-semibold text-[#1F6F4A] block">Deep Frozen</span>
                <span className="text-[#4E9A6E] block">-18°C Cold Chain</span>
              </div>
              <div className="space-y-0.5 border-x border-[#E5DFD3]">
                <ShieldCheck className="w-4 h-4 text-[#1F6F4A] mx-auto" />
                <span className="font-semibold text-[#1F6F4A] block">Zero Additives</span>
                <span className="text-[#4E9A6E] block">100% Pure Fruit</span>
              </div>
              <div className="space-y-0.5">
                <Package className="w-4 h-4 text-[#1F6F4A] mx-auto" />
                <span className="font-semibold text-[#1F6F4A] block">Bulk Formats</span>
                <span className="text-[#4E9A6E] block">Pails, Drums, Box</span>
              </div>
            </div>
          </div>

          {/* Right Column: Title, Description & B2B Inquire Box */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4E9A6E]">
                  B2B Product Specification
                </span>
                <span className="text-gray-300">&bull;</span>
                <span className="text-xs text-[#2B2B2B]/70 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#F4A83A]" />
                  Origin: {product.origin}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F6F4A] font-serif leading-tight">
                {product.name}
              </h1>

              <p className="text-sm font-serif italic text-[#4E9A6E]">
                Botanical Name: {product.botanicalName}
              </p>

              <p className="text-sm text-[#2B2B2B]/85 leading-relaxed pt-1">
                {product.description}
              </p>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-[#FBF7F0] p-4 rounded-lg border border-[#E5DFD3]">
              <div>
                <span className="text-[11px] text-[#4E9A6E] font-medium block">Natural Brix / Spec:</span>
                <span className="text-xs sm:text-sm font-bold text-[#1F6F4A] block">
                  {product.brix}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-[#4E9A6E] font-medium block">Shelf Life:</span>
                <span className="text-xs sm:text-sm font-bold text-[#1F6F4A] block">
                  {product.shelfLife}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-[11px] text-[#4E9A6E] font-medium block">Packaging:</span>
                <span className="text-xs sm:text-sm font-bold text-[#1F6F4A] truncate block" title={product.packaging}>
                  {product.packaging}
                </span>
              </div>
            </div>

            {/* Mobile-Only Product Contact Box */}
            <div className="p-5 rounded-xl bg-[#1F6F4A]/5 border border-[#1F6F4A]/20 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1F6F4A] block">
                    Mobile Contact Only
                  </span>
                  <p className="text-xs text-[#2B2B2B]/70">
                    Reach our team directly via mobile call or WhatsApp regarding this product.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="w-full sm:flex-1 py-3 px-4 text-xs font-bold uppercase tracking-wider text-[#1F6F4A] bg-[#F4A83A] hover:bg-[#E5972B] active:scale-[0.98] rounded-md transition-all shadow-xs flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {siteConfig.contact.phoneDisplay}</span>
                </a>

                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto py-3 px-4 text-xs font-semibold text-white bg-[#1F6F4A] hover:bg-[#185539] rounded-md transition-colors flex items-center justify-center gap-2"
                  title="Connect on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4A83A]" />
                  <span>WhatsApp Inquire</span>
                </a>
              </div>

              <div className="flex items-start gap-1.5 text-[11px] text-[#4E9A6E]">
                <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span>
                  For product availability, packaging formats, or bulk order details, please contact us directly on our mobile number.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Specifications Table & Key Features */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Specification Table */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-[#E5DFD3] p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <FileSpreadsheet className="w-5 h-5 text-[#1F6F4A]" />
            <h2 className="text-lg font-bold font-serif text-[#1F6F4A]">
              Technical Data &amp; Product Parameters
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <tbody>
                <tr className="border-b border-[#E5DFD3]/60">
                  <th className="py-2.5 pr-4 font-semibold text-[#4E9A6E] w-1/3">Product Name</th>
                  <td className="py-2.5 text-[#2B2B2B] font-medium">{product.name}</td>
                </tr>
                <tr className="border-b border-[#E5DFD3]/60 bg-[#FBF7F0]/50">
                  <th className="py-2.5 pr-4 font-semibold text-[#4E9A6E]">Botanical Taxonomy</th>
                  <td className="py-2.5 text-[#2B2B2B] italic font-serif">{product.botanicalName}</td>
                </tr>
                <tr className="border-b border-[#E5DFD3]/60">
                  <th className="py-2.5 pr-4 font-semibold text-[#4E9A6E]">Product Category</th>
                  <td className="py-2.5 text-[#2B2B2B]">{group?.name || product.groupSlug}</td>
                </tr>
                <tr className="border-b border-[#E5DFD3]/60 bg-[#FBF7F0]/50">
                  <th className="py-2.5 pr-4 font-semibold text-[#4E9A6E]">Brix Measurement</th>
                  <td className="py-2.5 text-[#2B2B2B] font-semibold text-[#1F6F4A]">{product.brix}</td>
                </tr>
                {product.ph && (
                  <tr className="border-b border-[#E5DFD3]/60">
                    <th className="py-2.5 pr-4 font-semibold text-[#4E9A6E]">Natural pH Range</th>
                    <td className="py-2.5 text-[#2B2B2B]">{product.ph}</td>
                  </tr>
                )}
                <tr className="border-b border-[#E5DFD3]/60 bg-[#FBF7F0]/50">
                  <th className="py-2.5 pr-4 font-semibold text-[#4E9A6E]">Packaging Options</th>
                  <td className="py-2.5 text-[#2B2B2B]">{product.packaging}</td>
                </tr>
                <tr className="border-b border-[#E5DFD3]/60">
                  <th className="py-2.5 pr-4 font-semibold text-[#4E9A6E]">Storage Condition</th>
                  <td className="py-2.5 text-[#2B2B2B]">{product.storageCondition}</td>
                </tr>
                <tr className="border-b border-[#E5DFD3]/60 bg-[#FBF7F0]/50">
                  <th className="py-2.5 pr-4 font-semibold text-[#4E9A6E]">Commercial Shelf Life</th>
                  <td className="py-2.5 text-[#2B2B2B]">{product.shelfLife}</td>
                </tr>
                <tr className="border-b border-[#E5DFD3]/60">
                  <th className="py-2.5 pr-4 font-semibold text-[#4E9A6E]">Agricultural Origin</th>
                  <td className="py-2.5 text-[#2B2B2B]">{product.origin}</td>
                </tr>
                <tr className="bg-[#FBF7F0]/50">
                  <th className="py-2.5 pr-4 font-semibold text-[#4E9A6E]">Additives &amp; Preservatives</th>
                  <td className="py-2.5 text-[#1F6F4A] font-semibold">100% Free of synthetic colors or foreign gums</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Features & Applications */}
        <div className="lg:col-span-5 space-y-6">
          {/* Key Features */}
          <div className="bg-white rounded-xl border border-[#E5DFD3] p-6 shadow-xs space-y-3">
            <h3 className="text-base font-bold font-serif text-[#1F6F4A] pb-2 border-b border-gray-100">
              Key Quality Attributes
            </h3>
            <ul className="space-y-2.5">
              {product.keyFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-[#2B2B2B]/85">
                  <CheckCircle2 className="w-4 h-4 text-[#1F6F4A] flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Applications */}
          <div className="bg-white rounded-xl border border-[#E5DFD3] p-6 shadow-xs space-y-3">
            <h3 className="text-base font-bold font-serif text-[#1F6F4A] pb-2 border-b border-gray-100">
              Recommended Commercial Applications
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.applications.map((app, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 text-xs rounded-md bg-[#FBF7F0] border border-[#E5DFD3] text-[#1F6F4A] font-medium"
                >
                  {app}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Category Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-6 border-t border-[#E5DFD3]">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-serif text-[#1F6F4A]">
              More Products from {group?.name.split('(')[0].trim() || 'This Category'}
            </h3>
            {group && (
              <Link
                to={`/products/${group.slug}`}
                className="text-xs font-semibold text-[#1F6F4A] hover:text-[#4E9A6E] flex items-center gap-1"
              >
                <span>View All ({groupProductsCount(product.groupSlug)})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard
                key={relProduct.id}
                product={relProduct}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

function groupProductsCount(groupSlug: string): number {
  return getProductsByGroup(groupSlug).length;
}
