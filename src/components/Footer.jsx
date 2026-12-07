import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_LOGO_URL } from '../data/clinicalData';

export default function Footer({ onNavigate, onOpenIntake }) {
  return (
    <footer className="relative z-10 w-full bg-[#faf2ee] text-[#1e1b19] border-t border-[#003527]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 lg:pt-20 pb-8">
        <div className="pb-12 mb-12 border-b border-[#003527]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#775a00] font-semibold block">
              Healthy &amp; Happy Life Sciences
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#003527] leading-[1.08]">
              Quantify 35+ biomarkers. Formulate custom sachets.{' '}
              <span className="text-[#404944] font-normal">Restore in private suites.</span>
            </h2>
          </div>

          {onOpenIntake && (
            <button
              type="button"
              onClick={onOpenIntake}
              className="self-start lg:self-end inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#003527] hover:bg-[#064e3b] text-[#fed488] text-xs font-semibold transition-colors cursor-pointer shrink-0 shadow-md"
            >
              <span>Reserve 3-Day Protocol</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#003527]/10">
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="inline-flex items-center bg-white rounded-xl px-3 py-2 border border-[#003527]/10 shadow-sm cursor-pointer"
            >
              <img
                src={BRAND_LOGO_URL}
                alt="Healthy & Happy Life Sciences"
                className="h-7 w-auto object-contain"
              />
            </button>
            <p className="text-xs text-[#404944] max-w-sm leading-relaxed">
              Bridging active 4°C cellular diagnostic telemetry, botanical pharmacology, and
              bespoke longevity regimens with discreet clinical execution.
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-widest text-[#003527] font-semibold">
              <span className="px-2.5 py-1 rounded-full bg-white border border-[#003527]/10">
                NABL Tier-1
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white border border-[#003527]/10">
                CDSCO Compliant
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white border border-[#003527]/10">
                ICMR Validated
              </span>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5 items-start">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#775a00] font-semibold mb-1">
              Ecosystem
            </span>
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="text-xs text-[#404944] hover:text-[#003527] font-medium transition-colors cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => onNavigate('longevity')}
              className="text-xs text-[#404944] hover:text-[#003527] font-medium transition-colors cursor-pointer"
            >
              Precision Longevity
            </button>
            <button
              type="button"
              onClick={() => onNavigate('spatial')}
              className="text-xs text-[#404944] hover:text-[#003527] font-medium transition-colors cursor-pointer"
            >
              Spatial Architecture
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sanctuary')}
              className="text-xs text-[#404944] hover:text-[#003527] font-medium transition-colors cursor-pointer"
            >
              Sanctuary
            </button>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2.5 items-start">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#775a00] font-semibold mb-1">
              Clinical Pillars
            </span>
            <span className="text-xs text-[#404944]">I · Quantify (₹4,999)</span>
            <span className="text-xs text-[#404944]">II · Formulate (₹3,200/mo)</span>
            <span className="text-xs text-[#404944]">III · Restore (₹8,500)</span>
            <span className="text-xs font-semibold text-[#003527]">3-Day Reset · ₹14,999</span>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#775a00] font-semibold block mb-1">
              Flagship Centre
            </span>
            <p className="text-xs text-[#404944] leading-relaxed">
              Boat Club Road, R.A. Puram
              <br />
              Chennai, Tamil Nadu 600028
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#003527] font-semibold pt-1">
              Private Valet · By Prior Clinical Appointment Only
            </p>
          </div>
        </div>

        <div className="pt-8 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#404944]/80">
          <p>© 2024–2026 Healthy &amp; Happy Life Sciences Private Limited. All clinical rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Discretion &amp; Privacy Charter</span>
            <span>Diagnostic Compliance</span>
          </div>
        </div>

        {/* Screenshot-matched Giant Bottom Brand Wordmark in Subtle Emerald */}
        <div
          aria-hidden="true"
          className="pt-4 select-none pointer-events-none text-center overflow-hidden"
        >
          <span className="block text-[11vw] sm:text-[9.5vw] lg:text-[132px] font-extrabold uppercase tracking-[-0.04em] leading-[0.82] text-[#003527]/[0.06] whitespace-nowrap">
            HEALTHY &amp; HAPPY
          </span>
        </div>
      </div>
    </footer>
  );
}
