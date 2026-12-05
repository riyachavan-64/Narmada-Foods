import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { companyData } from '../data/company';
import {
  FlaskConical,
  CheckCircle2,
  ThermometerSnowflake,
  FileCheck
} from 'lucide-react';

export const QualityPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-14">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Quality & Standards' }]} />

      {/* Hero Header */}
      <div className="bg-white rounded-xl border border-[#E5DFD3] p-6 sm:p-10 shadow-xs space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#4E9A6E]">
          Uncompromised Food Safety &amp; Integrity
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F6F4A] font-serif leading-tight">
          Quality Control, Cold Chain &amp; Global Standards
        </h1>
        <p className="text-sm sm:text-base text-[#2B2B2B]/85 max-w-3xl leading-relaxed">
          At Narmada Food, quality is an exact physical and microbiological science. We operate under stringent CODEX and international export safety protocols to ensure that our fruit ingredients perform with unwavering consistency in your industrial recipes.
        </p>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 mt-4 border-t border-gray-100">
          {companyData.qualityPillars.map((pillar, i) => (
            <div key={i} className="p-4 rounded-lg bg-[#FBF7F0] border border-[#E5DFD3] space-y-1.5">
              <div className="w-8 h-8 rounded-full bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center mb-2">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-[#1F6F4A]">{pillar.title}</h3>
              <p className="text-xs text-[#2B2B2B]/80 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Cold Chain Protocol Section */}
      <div id="cold-chain" className="bg-[#1F6F4A] text-white rounded-xl p-6 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <ThermometerSnowflake className="w-8 h-8 text-[#F4A83A]" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#F4A83A]">
              Sub-Zero Guarantee
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif">
              Unbroken -18°C to -25°C Cold Chain Architecture
            </h2>
          </div>
        </div>

        <p className="text-sm text-white/85 max-w-3xl leading-relaxed">
          Temperature fluctuations during transit can permanently destroy the natural mouthfeel and cell structure of fruit pulps and IQF cuts. We safeguard our products through an uninterrupted cold chain with real-time digital temperature telemetry:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="p-5 rounded-lg bg-white/10 border border-white/15 space-y-2">
            <span className="text-xs font-bold text-[#F4A83A] block">Stage 1: Cryogenic Tunnel</span>
            <h4 className="text-base font-bold font-serif">Rapid Deep Freeze</h4>
            <p className="text-xs text-white/80 leading-relaxed">
              Fruits pass through cryogenic blast tunnels reaching -35°C core temperatures within minutes, preventing cellular membrane rupture.
            </p>
          </div>

          <div className="p-5 rounded-lg bg-white/10 border border-white/15 space-y-2">
            <span className="text-xs font-bold text-[#F4A83A] block">Stage 2: Storage Facility</span>
            <h4 className="text-base font-bold font-serif">-25°C Deep Warehousing</h4>
            <p className="text-xs text-white/80 leading-relaxed">
              Bulk storage in dedicated sub-zero chambers with automated backup generators and 24/7 automated temperature logging.
            </p>
          </div>

          <div className="p-5 rounded-lg bg-white/10 border border-white/15 space-y-2">
            <span className="text-xs font-bold text-[#F4A83A] block">Stage 3: Dispatch &amp; Sea Voyage</span>
            <h4 className="text-base font-bold font-serif">Sealed Reefer Shipping</h4>
            <p className="text-xs text-white/80 leading-relaxed">
              Pre-chilled reefer containers locked at -18°C loaded directly at factory staging bays with calibrated digital data loggers.
            </p>
          </div>
        </div>
      </div>

      {/* In-House Testing Laboratory Parameters */}
      <div className="bg-white rounded-xl border border-[#E5DFD3] p-6 sm:p-10 shadow-xs space-y-6">
        <div className="flex items-center gap-3">
          <FlaskConical className="w-6 h-6 text-[#1F6F4A]" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4E9A6E]">
              Scientific Verification
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1F6F4A]">
              Laboratory Analysis &amp; Quality Parameters Tested
            </h2>
          </div>
        </div>

        <p className="text-sm text-[#2B2B2B]/80 max-w-3xl leading-relaxed">
          Every production run is evaluated by certified food technologists across physical, chemical, and microbiological indices before batch release:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 rounded-lg bg-[#FBF7F0] border border-[#E5DFD3] space-y-2">
            <h4 className="text-sm font-bold text-[#1F6F4A]">Physical &amp; Sensory</h4>
            <ul className="text-xs text-[#2B2B2B]/80 space-y-1.5">
              <li>&bull; Color &amp; Visual Appearance (Gardner Scale)</li>
              <li>&bull; Bostwick Viscosity &amp; Pulp Consistency</li>
              <li>&bull; Foreign Material &amp; Black Speck Index</li>
              <li>&bull; Particle Size &amp; Texture Evaluation</li>
            </ul>
          </div>

          <div className="p-4 rounded-lg bg-[#FBF7F0] border border-[#E5DFD3] space-y-2">
            <h4 className="text-sm font-bold text-[#1F6F4A]">Chemical &amp; Nutritional</h4>
            <ul className="text-xs text-[#2B2B2B]/80 space-y-1.5">
              <li>&bull; Brix (Refractometer at 20°C)</li>
              <li>&bull; pH Titration &amp; Titratable Acidity (% Citric Acid)</li>
              <li>&bull; Total Soluble Solids (TSS)</li>
              <li>&bull; Ascorbic Acid (Vitamin C) Preservation</li>
            </ul>
          </div>

          <div className="p-4 rounded-lg bg-[#FBF7F0] border border-[#E5DFD3] space-y-2">
            <h4 className="text-sm font-bold text-[#1F6F4A]">Microbiological &amp; Safety</h4>
            <ul className="text-xs text-[#2B2B2B]/80 space-y-1.5">
              <li>&bull; Total Plate Count (TPC) &lt; 10,000 cfu/g</li>
              <li>&bull; Yeast &amp; Mold Count &lt; 1,000 cfu/g</li>
              <li>&bull; Coliforms &amp; E. Coli (Absent / 25g)</li>
              <li>&bull; Salmonella &amp; Listeria (Absent / 25g)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Certifications & Compliance Framework */}
      <div className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#1F6F4A]">
          Regulatory Certifications &amp; Accreditations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {companyData.certifications.map((cert, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg bg-white border border-[#E5DFD3] shadow-xs flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-[#1F6F4A]/10 text-[#1F6F4A] flex items-center justify-center flex-shrink-0 mt-0.5">
                <FileCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#1F6F4A]">{cert.name}</h3>
                <span className="text-xs font-semibold text-[#4E9A6E] block">{cert.issuer}</span>
                <p className="text-xs text-[#2B2B2B]/80 leading-relaxed pt-1">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
