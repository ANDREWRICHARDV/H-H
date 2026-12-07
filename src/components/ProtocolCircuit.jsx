import React from 'react';
import { ArrowRight, Droplets, PackageCheck, Sparkles } from 'lucide-react';
import { CLINICIANS, PROTOCOL_DAYS } from '../data/clinicalData';

const ICONS = [Droplets, Sparkles, PackageCheck];

export default function ProtocolCircuit({ onBookVisit }) {
  return (
    <section
      id="protocol"
      className="relative z-10 w-full bg-[#002016] text-white py-20 lg:py-28 px-5 sm:px-6 lg:px-10 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#fed488] font-semibold block mb-2">
              The Continuous Biological Loop
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              The 3-Day Reset Protocol.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-sm font-semibold text-[#fed488] tabular-nums">
              ₹14,999 All-Inclusive
            </span>
            <button
              type="button"
              onClick={onBookVisit}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#fed488] hover:bg-[#ffdf98] text-[#002016] text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Begin Intake</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Ultrahuman-style 3-Step Bento Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROTOCOL_DAYS.map((step, idx) => {
            const Icon = ICONS[idx];
            return (
              <div
                key={step.day}
                className="uh-bento-dark rounded-3xl p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/10 text-[10px] uppercase tracking-widest text-[#fed488] font-semibold">
                      {step.day} · {step.tag}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#b0f0d6]" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-semibold text-white tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#b0f0d6]/80 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-[#b0f0d6]/75">
                  <span>{step.metaLeft}</span>
                  <span className="font-semibold text-[#fed488]">{step.metaRight}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clinician Validation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CLINICIANS.map((doc) => (
            <div
              key={doc.name}
              className="rounded-3xl bg-white/[0.04] border border-white/10 p-7 space-y-4"
            >
              <blockquote className="text-base sm:text-lg text-white/90 font-normal leading-relaxed">
                {doc.quote}
              </blockquote>
              <div className="flex items-center gap-3 pt-1">
                <div className="w-9 h-9 rounded-full bg-[#fed488]/20 border border-[#fed488]/40 flex items-center justify-center text-xs font-bold text-[#fed488]">
                  {doc.initials}
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-white block">{doc.name}</span>
                  <span className="text-[11px] text-[#b0f0d6]/75 uppercase tracking-wider">
                    {doc.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
