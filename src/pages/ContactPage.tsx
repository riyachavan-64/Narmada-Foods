import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { siteConfig } from '../data/siteConfig';
import {
  MapPin,
  Phone,
  Mail, 
  MessageCircle,
  Clock
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-6">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      {/* Direct Contact Details */}
      <div className="bg-white rounded-xl border border-[#E5DFD3] p-6 sm:p-8 shadow-xs space-y-6">
        <h3 className="text-lg font-bold font-serif text-[#1F6F4A] pb-3 border-b border-gray-100">
          Direct Contact Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center flex-shrink-0 mt-0.5">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-[#1F6F4A] block">Factory &amp; Cold Storage Unit:</span>
              <p className="text-[#2B2B2B]/80 mt-1 leading-relaxed text-xs sm:text-sm">
                {siteConfig.contact.facilityAddress}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center flex-shrink-0 mt-0.5">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-[#1F6F4A] block">Mobile Number (Direct Call):</span>
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="text-[#1F6F4A] hover:underline font-bold text-sm sm:text-base block mt-0.5"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <span className="text-xs text-[#2B2B2B]/70 block mt-0.5">
                Contact available exclusively via mobile phone &amp; WhatsApp.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center flex-shrink-0 mt-0.5">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-[#1F6F4A] block">Company Email:</span>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-[#1F6F4A] hover:underline font-bold text-sm sm:text-base block mt-0.5 break-all"
              >
                {siteConfig.contact.email}
              </a>
              <span className="text-xs text-[#2B2B2B]/70 block mt-0.5">
                Write to us directly via email.
              </span>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center flex-shrink-0 mt-0.5">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-[#1F6F4A] block">WhatsApp Mobile Desk:</span>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hello Narmada Foods, I would like to inquire about your fruit products.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#F4A83A] hover:underline block mt-0.5"
              >
                {siteConfig.contact.whatsappDisplay} (Instant Chat)
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center flex-shrink-0 mt-0.5">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-[#1F6F4A] block">Operating Hours:</span>
              <p className="text-[#2B2B2B]/80 mt-1">
                {siteConfig.contact.workingHours}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3 max-w-md">
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="flex-1 py-3 px-4 bg-[#F4A83A] hover:bg-[#E5972B] text-[#1F6F4A] text-xs font-bold rounded-md flex items-center justify-center gap-2 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call Mobile</span>
          </a>

          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hello Narmada Foods, I would like to inquire about your fruit products.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 px-4 bg-[#1F6F4A] hover:bg-[#185539] text-white text-xs font-semibold rounded-md flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#F4A83A]" />
            <span>WhatsApp Desk</span>
          </a>
        </div>
      </div>
    </div>
  );
};
