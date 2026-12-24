import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ShieldCheck, Snowflake, Truck } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { productGroups } from '../data/productGroups';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F6F4A] text-white pt-14 pb-8 border-t-4 border-[#F4A83A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/15">
          {/* Col 1: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block bg-[#FBF7F0] p-2 rounded-md shadow-xs">
              <div className="relative overflow-hidden h-[76px] sm:h-[96px] aspect-[1428/538] bg-[#FBF7F0]">
                <img
                  src="/images/logo/narmada-food-logo.png"
                  alt="Narmada Food"
                  className="absolute max-w-none w-[112.04%] h-[115.61%] left-[-10.64%] top-[-6.51%] mix-blend-multiply contrast-[1.02]"
                  loading="lazy"
                />
              </div>
            </Link>
            <p className="text-sm text-white/80 leading-relaxed max-w-md">
              Narmada Foods is an Indian B2B processor and global exporter of single-origin tropical fruit pulps, Individually Quick Frozen (IQF) fruit slices, premium berries, and 100% natural fruit powders.
            </p>
            <div className="pt-2 text-xs text-white/70 space-y-1">
              <p className="flex items-center gap-2">
                <Snowflake className="w-3.5 h-3.5 text-[#F4A83A]" />
                <span>Continuous Cold Chain Guarantee at -18°C</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F4A83A]" />
                <span>FSSAI Licensed &bull; APEDA Registered &bull; HACCP Compliant</span>
              </p>
              <p className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#F4A83A]" />
                <span>FCL Reefer Shipments from Nhava Sheva, Mundra &amp; Hazira</span>
              </p>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-[#F4A83A] mb-4">
              Product Categories
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              {productGroups.map((group) => (
                <li key={group.id}>
                  <Link
                    to={`/products/${group.slug}`}
                    className="hover:text-white hover:underline transition-colors block py-0.5"
                  >
                    {group.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  to="/products"
                  className="text-xs font-semibold text-[#F4A83A] hover:underline"
                >
                  Full B2B Catalogue &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-[#F4A83A] mb-4">
              Company &amp; Standards
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link to="/about" className="hover:text-white hover:underline transition-colors block py-0.5">
                  About Our Facilities
                </Link>
              </li>
              <li>
                <Link to="/quality" className="hover:text-white hover:underline transition-colors block py-0.5">
                  Quality &amp; Lab Standards
                </Link>
              </li>
              <li>
                <Link to="/quality#cold-chain" className="hover:text-white hover:underline transition-colors block py-0.5">
                  Cold-Chain Logistics (-18°C)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline transition-colors block py-0.5">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & B2B Desk (Mobile Only) */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-[#F4A83A] mb-4">
              Contact Us 
            </h4>
            <div className="space-y-3 text-xs text-white/85">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F4A83A] flex-shrink-0 mt-0.5" />
                <span>{siteConfig.contact.facilityAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F4A83A] flex-shrink-0" />
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-white font-semibold underline">
                  Mobile: {siteConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#F4A83A] flex-shrink-0" />
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hello Narmada Foods, I am interested in your fruit products.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white font-semibold text-[#F4A83A] underline"
                >
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="w-full py-2 px-3 bg-[#F4A83A] hover:bg-[#E5972B] text-[#1F6F4A] font-bold text-xs rounded uppercase tracking-wider transition-colors text-center flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Mobile</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="w-full py-2 px-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded uppercase tracking-wider transition-colors text-center flex items-center justify-center gap-1.5 border border-white/20"
              >
                <Mail className="w-3.5 h-3.5 text-[#F4A83A]" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>
            &copy; {new Date().getFullYear()} Narmada Foods Products Pvt. Ltd. All rights reserved.
          </p>
          <div className="text-center md:text-right text-[11px] text-white/60">
            <span className="font-semibold text-white/80">B2B Industrial Notice:</span> This is an institutional catalogue for food processors, manufacturers, and importers. We do not sell retail or direct-to-consumer.
          </div>
        </div>
      </div>
    </footer>
  );
};
