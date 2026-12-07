import React from 'react';
import { ShieldCheck, Snowflake, Sparkles } from 'lucide-react';

const ASSURANCES = [
  {
    icon: Snowflake,
    title: '4.0°C Active Cryo-Chain',
    desc: 'Doorstep phlebotomy units dispatched straight to NABL Tier-1 laboratories.',
  },
  {
    icon: Sparkles,
    title: '0% Synthetic Fillers',
    desc: 'Zero magnesium stearate. Enzymatic NMN 99.8% & CDSCO GMP botanical packs.',
  },
  {
    icon: ShieldCheck,
    title: 'Single-Guest Exclusivity',
    desc: 'Physician-supervised <28 dB Boat Club Road suites limited to 4 guests/rotation.',
  },
];

export default function AssuranceStrip() {
  return (
    <section className="w-full py-12 px-5 sm:px-8 lg:px-12 bg-white border-y border-[#003527]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {ASSURANCES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-4 p-5 rounded-2xl bg-[#fff8f5] border border-[#003527]/10"
            >
              <div className="w-11 h-11 rounded-xl bg-[#003527] text-[#fed488] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#003527]">{item.title}</h3>
                <p className="text-xs text-[#404944] font-light leading-relaxed">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
