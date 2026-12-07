import React from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/clinicalData';

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="relative z-10 w-full bg-[#faf2ee] text-[#1e1b19] py-20 lg:py-28 px-5 sm:px-6 lg:px-10 border-t border-[#003527]/10"
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-10">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#775a00] font-semibold block mb-2">
            Discreet Clarity
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#003527]">
            Frequently Inquired.
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group uh-bento-light rounded-2xl px-6 py-5 transition-all"
            >
              <summary className="flex items-center justify-between cursor-pointer list-none gap-6 text-left text-base sm:text-lg font-semibold text-[#003527] transition-colors">
                <span>{item.q}</span>
                <span className="w-8 h-8 rounded-full bg-[#faf2ee] border border-[#003527]/15 flex items-center justify-center text-[#003527] transition-transform duration-300 group-open:rotate-45 shrink-0">
                  <Plus className="w-4 h-4" />
                </span>
              </summary>
              <div className="pt-3 pr-8 text-xs sm:text-sm text-[#404944] leading-relaxed font-light">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
