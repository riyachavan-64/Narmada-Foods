import React from 'react';
import { Snowflake, ShieldCheck, Award, Leaf, Truck, CheckCircle2 } from 'lucide-react';

export const QualityBadges: React.FC = () => {
  const badges = [
    {
      icon: Snowflake,
      title: '-18°C Unbroken Cold Chain',
      desc: 'Digital telemetry monitoring'
    },
    {
      icon: ShieldCheck,
      title: 'FSSAI & HACCP Compliant',
      desc: 'Rigorous microbial testing'
    },
    {
      icon: Leaf,
      title: '100% Pure Natural Fruit',
      desc: 'Zero synthetic preservatives'
    },
    {
      icon: Award,
      title: 'APEDA Registered Exporter',
      desc: 'Certified export compliance'
    },
    {
      icon: Truck,
      title: 'Global FCL Reefer Shipping',
      desc: 'Nhava Sheva, Mundra & Hazira'
    }
  ];

  return (
    <div className="bg-white border-y border-[#E5DFD3] py-6 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
          {badges.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-lg bg-[#FBF7F0]/60 border border-[#E5DFD3]/60"
              >
                <div className="w-10 h-10 rounded-full bg-[#1F6F4A]/10 flex items-center justify-center flex-shrink-0 text-[#1F6F4A]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#1F6F4A] leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-[#4E9A6E] mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
