import React from 'react';
import { Link } from 'react-router-dom';
import { companyData } from '../data/company';
import { siteConfig } from '../data/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  Factory,
  ShieldCheck,
  Snowflake,
  Trees,
  Phone,
  Warehouse,
  Scan,
  FlaskConical
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Snowflake,
    ShieldCheck,
    Warehouse,
    Scan,
    FlaskConical,
    Trees
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-14">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'About Us' }]} />

      {/* Hero Narrative */}
      <div className="bg-white rounded-xl border border-[#E5DFD3] p-6 sm:p-10 lg:p-12 shadow-xs">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4E9A6E]">
            Our Heritage &amp; Mission
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F6F4A] font-serif leading-tight">
            About Narmada Food
          </h1>
          <div className="space-y-4 text-sm text-[#2B2B2B]/85 leading-relaxed pt-2">
            {companyData.overview.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10 mt-8 border-t border-gray-100">
          <div className="p-6 rounded-lg bg-[#FBF7F0] border border-[#E5DFD3] space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F6F4A] block">
              Our Core Mission
            </span>
            <p className="text-sm text-[#2B2B2B]/85 leading-relaxed">
              {companyData.mission}
            </p>
          </div>

          <div className="p-6 rounded-lg bg-[#FBF7F0] border border-[#E5DFD3] space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F6F4A] block">
              Our Global Vision
            </span>
            <p className="text-sm text-[#2B2B2B]/85 leading-relaxed">
              {companyData.vision}
            </p>
          </div>
        </div>
      </div>

      {/* Processing Infrastructure Grid */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4E9A6E] block mb-1">
            Manufacturing Prowess
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F6F4A] font-serif">
            World-Class Processing &amp; Cold Chain Facilities
          </h2>
          <p className="text-sm text-[#2B2B2B]/75 mt-2">
            Every step—from cold-water ozone fruit de-stoning to cryogenic IQF tunnels—is engineered to prevent thermal degradation and preserve fruit integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyData.infrastructure.map((infra, idx) => {
            const Icon = iconMap[infra.icon] || Factory;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-lg border border-[#E5DFD3] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-md bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold font-serif text-[#1F6F4A] mb-2">
                    {infra.title}
                  </h3>
                  <p className="text-xs text-[#2B2B2B]/80 leading-relaxed">
                    {infra.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sustainable Agriculture & Farmer Partnerships */}
      <div className="bg-[#1F6F4A] text-white rounded-xl p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#F4A83A]">
              Farm-to-Factory Stewardship
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif leading-tight">
              Direct Farmer Partnerships
            </h2>
            <p className="text-sm text-white/85 leading-relaxed">
              We work directly with more than 1,500 contracted farming families cultivating heritage varieties of Alphonso mangoes, Sitafal (Custard Apple), Guavas, and wild berries.
            </p>
            <p className="text-sm text-white/85 leading-relaxed">
              By providing agricultural training, fair harvest prices, and standardized post-harvest collection centres, we maintain complete batch-level traceability from orchard cluster to shipping container.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs">
              <div className="p-3 rounded-lg bg-white/10 border border-white/10">
                <strong className="block text-sm text-[#F4A83A]">1,500+</strong>
                <span className="text-white/80">Partner Grower Network</span>
              </div>
              <div className="p-3 rounded-lg bg-white/10 border border-white/10">
                <strong className="block text-sm text-[#F4A83A]">100%</strong>
                <span className="text-white/80">Traceable Harvest Lots</span>
              </div>
              <div className="p-3 rounded-lg bg-white/10 border border-white/10">
                <strong className="block text-sm text-[#F4A83A]">Fair Trade</strong>
                <span className="text-white/80">Direct Agronomic Support</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="w-full py-3.5 px-6 text-xs font-bold uppercase tracking-wider text-[#1F6F4A] bg-[#F4A83A] hover:bg-[#E5972B] rounded-md transition-colors shadow-md text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Mobile: {siteConfig.contact.phoneDisplay}</span>
            </a>
            <Link
              to="/quality"
              className="w-full py-3 px-4 text-xs font-semibold text-center text-white border border-white/30 hover:border-white rounded-md transition-colors"
            >
              Review Quality Standards &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
