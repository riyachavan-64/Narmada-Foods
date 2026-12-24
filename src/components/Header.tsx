import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, Menu, X, ChevronDown, Award, Globe } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { productGroups } from '../data/productGroups';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FBF7F0] border-b border-[#E5DFD3] shadow-xs">
      {/* Top B2B Announcement & Quick Contact Bar */}
      <div className="bg-[#1F6F4A] text-white text-xs py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
            <span className="flex items-center gap-1 font-medium tracking-wide">
              <Globe className="w-3.5 h-3.5 text-[#F4A83A]" />
              Direct Factory Exporter &bull; Global B2B Cold Chain Supply (-18°C)
            </span>
            <span className="hidden lg:inline-block text-white/40">|</span>
            <span className="hidden lg:flex items-center gap-1 text-white/90">
              <Award className="w-3.5 h-3.5 text-[#F4A83A]" />
              FSSAI Licensed &bull; APEDA Registered
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2 flex items-center justify-between gap-3">
        {/* Brand Logo - Preserved Exactly from Uploaded Image (tightly framed for readability) */}
        <Link to="/" className="flex items-center flex-shrink-0 group focus:outline-hidden" title="Narmada Foods Home">
          <div className="relative overflow-hidden h-14 sm:h-[72px] lg:h-[80px] xl:h-[120px] aspect-[1428/538] bg-[#FBF7F0]">
            <img
              src="/images/logo/narmada-food-logo.png"
              alt="Narmada Food"
              className="absolute max-w-none w-[112.04%] h-[115.61%] left-[-10.64%] top-[-6.51%] mix-blend-multiply contrast-[1.02]"
              loading="eager"
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center lg:gap-3.5 xl:gap-6">
          <Link
            to="/"
            className={`lg:text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors hover:text-[#1F6F4A] ${
              isActive('/') ? 'text-[#1F6F4A] font-semibold border-b-2 border-[#1F6F4A] pb-1' : 'text-[#2B2B2B]'
            }`}
          >
            Home
          </Link>

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsDropdownOpen(true)}
            onMouseLeave={() => setProductsDropdownOpen(false)}
          >
            <Link
              to="/products"
              className={`flex items-center gap-1 lg:text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors hover:text-[#1F6F4A] ${
                isActive('/products') ? 'text-[#1F6F4A] font-semibold border-b-2 border-[#1F6F4A] pb-1' : 'text-[#2B2B2B]'
              }`}
            >
              <span>Product Catalogue</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#4E9A6E]" />
            </Link>

            {productsDropdownOpen && (
              <div className="absolute top-full left-0 w-72 bg-white rounded-lg shadow-xl border border-[#E5DFD3] py-2 mt-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="px-3 py-1.5 text-xs font-semibold text-[#4E9A6E] uppercase tracking-wider border-b border-gray-100">
                  Categories &amp; Ranges
                </div>
                {productGroups.map((group) => (
                  <Link
                    key={group.id}
                    to={`/products/${group.slug}`}
                    onClick={() => setProductsDropdownOpen(false)}
                    className="block px-3 py-2 text-sm text-[#2B2B2B] hover:bg-[#FBF7F0] hover:text-[#1F6F4A] transition-colors"
                  >
                    <div className="font-medium">{group.name}</div>
                  </Link>
                ))}
                <div className="border-t border-gray-100 mt-1 pt-1">
                  <Link
                    to="/products"
                    onClick={() => setProductsDropdownOpen(false)}
                    className="block px-3 py-2 text-xs font-semibold text-[#1F6F4A] hover:bg-[#FBF7F0]"
                  >
                    View All Products &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/about"
            className={`lg:text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors hover:text-[#1F6F4A] ${
              isActive('/about') ? 'text-[#1F6F4A] font-semibold border-b-2 border-[#1F6F4A] pb-1' : 'text-[#2B2B2B]'
            }`}
          >
            About Us
          </Link>

          <Link
            to="/quality"
            className={`lg:text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors hover:text-[#1F6F4A] ${
              isActive('/quality') ? 'text-[#1F6F4A] font-semibold border-b-2 border-[#1F6F4A] pb-1' : 'text-[#2B2B2B]'
            }`}
          >
            Quality &amp; Cold Chain
          </Link>

          <Link
            to="/contact"
            className={`lg:text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors hover:text-[#1F6F4A] ${
              isActive('/contact') || isActive('/contact-us') ? 'text-[#1F6F4A] font-semibold border-b-2 border-[#1F6F4A] pb-1' : 'text-[#2B2B2B]'
            }`}
          >
            Contact Us
          </Link>
        </nav>

        {/* Desktop Quick Action Buttons (Mobile Contact Only) */}
        <div className="hidden sm:flex items-center gap-2 xl:gap-3 flex-shrink-0">
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="flex items-center gap-1.5 px-2.5 xl:px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#1F6F4A] border border-[#1F6F4A]/30 rounded-md hover:bg-[#1F6F4A]/5 transition-colors"
            title="Call Mobile"
          >
            <Phone className="w-3.5 h-3.5 text-[#1F6F4A]" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>

          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hello Narmada Foods, I would like to inquire about your fruit products.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 xl:px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap text-white bg-[#1F6F4A] hover:bg-[#185539] active:scale-[0.98] rounded-md transition-all shadow-xs"
            title="Chat directly on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 text-[#F4A83A]" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-white bg-[#1F6F4A] rounded-md"
            aria-label="Call Mobile"
          >
            <Phone className="w-3.5 h-3.5 text-[#F4A83A]" />
            <span>Call</span>
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#1F6F4A] rounded-md hover:bg-black/5"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5DFD3] bg-[#FBF7F0] px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/') ? 'bg-[#1F6F4A] text-white' : 'text-[#2B2B2B]'
              }`}
            >
              Home
            </Link>

            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/products') ? 'bg-[#1F6F4A] text-white' : 'text-[#2B2B2B]'
              }`}
            >
              Product Catalogue
            </Link>

            {/* Subcategories in mobile */}
            <div className="pl-4 py-1 space-y-1 border-l-2 border-[#4E9A6E]/30 ml-3">
              {productGroups.map((group) => (
                <Link
                  key={group.id}
                  to={`/products/${group.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-xs py-1 text-[#4E9A6E] hover:text-[#1F6F4A]"
                >
                  &bull; {group.name}
                </Link>
              ))}
            </div>

            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/about') ? 'bg-[#1F6F4A] text-white' : 'text-[#2B2B2B]'
              }`}
            >
              About Us
            </Link>

            <Link
              to="/quality"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/quality') ? 'bg-[#1F6F4A] text-white' : 'text-[#2B2B2B]'
              }`}
            >
              Quality &amp; Standards
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/contact') || isActive('/contact-us') ? 'bg-[#1F6F4A] text-white' : 'text-[#2B2B2B]'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          <div className="pt-3 border-t border-[#E5DFD3] space-y-2">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-center text-xs font-bold uppercase tracking-wider text-white bg-[#1F6F4A] rounded-md shadow-xs"
            >
              <Phone className="w-4 h-4 text-[#F4A83A]" />
              <span>Call Mobile: {siteConfig.contact.phoneDisplay}</span>
            </a>

            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2 px-4 text-xs font-semibold text-[#1F6F4A] border border-[#1F6F4A]/30 rounded-md bg-white"
            >
              <MessageCircle className="w-4 h-4 text-[#1F6F4A]" />
              <span>WhatsApp Direct Desk</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
