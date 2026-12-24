import React from 'react';
import { Link } from 'react-router-dom';
import { productGroups } from '../data/productGroups';
import { getFeaturedProducts } from '../data/products';
import { companyData } from '../data/company';
import { siteConfig } from '../data/siteConfig';
import { ProductCard } from '../components/ProductCard';
import { CategoryCard } from '../components/CategoryCard';
import { QualityBadges } from '../components/QualityBadges';
import {
  ArrowRight,
  Snowflake,
  Phone,
  MessageCircle,
  Building2,
  Factory
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#1F6F4A] text-white overflow-hidden">
        {/* Subtle patterned overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#4E9A6E_1px,transparent_1px)] [background-size:20px_20px] opacity-15" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Col: Hero Messaging */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4E9A6E]/30 border border-[#4E9A6E]/50 text-xs font-semibold text-[#F4A83A]">
                <Snowflake className="w-3.5 h-3.5" />
                <span>Institutional B2B Fruit Processing &amp; Cold-Chain Exporter</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif leading-[1.15] tracking-tight">
                Pure Natural Fruit Pulps, IQF Cuts &amp; Ingredients for Global Industry
              </h1>

              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Single-origin tropical fruit purees, Individually Quick Frozen slices, berries, and dehydrated powders manufactured for food processors, dairy giants, bakeries, and international distributors.
              </p>

              {/* Target Audience Badges */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-white/90">
                <span className="font-semibold text-[#F4A83A]">Supplying To:</span>
                {['Food Manufacturers', 'Ice Cream & Dairy Plants', 'Bakeries', 'HORECA', 'Importers & Export Buyers'].map((audience, i) => (
                  <span key={i} className="px-2.5 py-1 bg-white/10 rounded-md border border-white/10">
                    {audience}
                  </span>
                ))}
              </div>

              {/* Hero Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <Link
                  to="/products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#1F6F4A] bg-white hover:bg-[#FBF7F0] rounded-md transition-all shadow-md active:scale-[0.98]"
                >
                  <span>Explore Product Catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#1F6F4A] bg-[#F4A83A] hover:bg-[#E5972B] rounded-md transition-all shadow-md active:scale-[0.98]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {siteConfig.contact.phoneDisplay}</span>
                </a>

                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hello Narmada Foods, I would like to enquire about your fruit products.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-sm font-semibold text-white/90 hover:text-white border border-white/30 hover:border-white/60 rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4A83A]" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>

            {/* Right Col: Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 bg-[#164e34]">
                <img
                  src="/images/hero/hero-fruit-showcase.jpg"
                  alt="Narmada Foods Fruit Processing &amp; Ingredients"
                  className="w-full h-auto object-cover max-h-[460px]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center justify-between text-xs bg-[#1F6F4A]/80 backdrop-blur-xs px-3.5 py-2 rounded-lg border border-white/10">
                    <span className="font-semibold">Unbroken Cold Chain</span>
                    <span className="text-[#F4A83A] font-bold">-18°C Monitored</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUALITY STRIP BADGES */}
      <QualityBadges />

      {/* 3. PRODUCT CATEGORIES SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4E9A6E] block mb-1">
              Industrial Product Ranges
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F6F4A] font-serif">
              Explore Our Core Product Categories
            </h2>
            <p className="text-sm text-[#2B2B2B]/75 mt-1 max-w-2xl">
              From high-Brix tropical purees to calibrated frozen fruit dices, each category is processed to strict international food manufacturing benchmarks.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6F4A] hover:text-[#4E9A6E] transition-colors"
          >
            <span>View Complete Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productGroups.map((group) => (
            <CategoryCard key={group.id} group={group} />
          ))}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS GRID */}
      <section className="bg-white border-y border-[#E5DFD3] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#4E9A6E] block mb-1">
                Global Bestsellers
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F6F4A] font-serif">
                Featured B2B Products
              </h2>
              <p className="text-sm text-[#2B2B2B]/75 mt-1 max-w-2xl">
                Our signature Sitafal (Custard Apple) pulp, Alphonso Mango range, vibrant berries, and natural powders in constant demand by leading food processors.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6F4A] hover:text-[#4E9A6E] transition-colors"
            >
              <span>Browse All {productGroups.reduce((acc, g) => acc + (g.productCount || 0), 0) || 28}+ Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. KEY PROCESSING CAPABILITIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#E5DFD3] shadow-md space-y-6">
          <h3 className="text-lg font-bold font-serif text-[#1F6F4A] border-b border-gray-100 pb-3">
            Key Processing Capabilities
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {companyData.infrastructure.slice(0, 4).map((infra, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#4E9A6E]/15 text-[#1F6F4A] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Factory className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1F6F4A]">{infra.title}</h4>
                  <p className="text-xs text-[#2B2B2B]/80 mt-0.5 leading-relaxed">
                    {infra.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-lg bg-[#FBF7F0] border border-[#E5DFD3] text-xs text-[#4E9A6E] flex items-center justify-between">
            <span>Looking for factory audit documentation?</span>
            <Link to="/quality" className="font-bold text-[#1F6F4A] hover:underline">
              View Quality Standards &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WHO WE SUPPLY / INDUSTRIAL APPLICATIONS */}
      <section className="bg-white border-y border-[#E5DFD3] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4E9A6E] block mb-1">
              Serving B2B Sectors
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F6F4A] font-serif">
              Engineered for Industrial Food Applications
            </h2>
            <p className="text-sm text-[#2B2B2B]/75 mt-2">
              Our fruit ingredients are tailored to the physical viscosity, Brix, microbial, and thermal demands of diverse commercial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyData.clientSegments.map((segment, idx) => (
              <div
                key={idx}
                className="bg-[#FBF7F0] p-6 rounded-lg border border-[#E5DFD3] flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-md bg-[#1F6F4A] text-white flex items-center justify-center mb-4">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold font-serif text-[#1F6F4A] mb-2">
                    {segment.segment}
                  </h3>
                  <p className="text-xs text-[#2B2B2B]/80 leading-relaxed mb-4">
                    {segment.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E5DFD3]/60 text-[11px]">
                  <span className="font-semibold text-[#4E9A6E] block">Key Requirements:</span>
                  <span className="text-[#2B2B2B]/85">{segment.typicalNeeds}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MOBILE-ONLY DIRECT CONTACT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-[#1F6F4A] rounded-2xl p-8 sm:p-12 text-white text-center sm:text-left relative overflow-hidden border-2 border-[#F4A83A]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block px-3 py-1 bg-[#F4A83A] text-[#1F6F4A] font-bold text-xs uppercase tracking-wider rounded">
                Direct Mobile Contact
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif leading-tight">
                Interested in Our Products? Reach Us Directly via Mobile
              </h2>
              <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                This website showcases our complete fruit pulp, IQF, berry, and powder product range. To connect with our team, please call or message us directly on our mobile number.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="w-full py-3.5 px-6 text-xs font-bold uppercase tracking-wider text-[#1F6F4A] bg-[#F4A83A] hover:bg-[#E5972B] active:scale-[0.98] rounded-md transition-all shadow-md text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteConfig.contact.phoneDisplay}</span>
              </a>

              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hello Narmada Foods team, I want to enquire about your products.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 text-xs font-semibold text-center text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-md transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#F4A83A]" />
                <span>WhatsApp Mobile Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
