import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 bg-white text-[#2B2B2B] text-xs font-medium py-1.5 px-3 rounded-full shadow-lg border border-[#E5DFD3] animate-in fade-in slide-in-from-right-2">
          <span>Export Desk Active</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-gray-400 hover:text-gray-600 p-0.5"
            aria-label="Dismiss"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      <a
        href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent('Hello Narmada Foods, I would like to inquire about B2B fruit procurement.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Narmada Foods Export Desk on WhatsApp"
        className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-xl hover:scale-105 transition-all focus:outline-hidden focus:ring-4 focus:ring-[#25D366]/40"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
};
