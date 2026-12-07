import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const PHASES = {
  am: {
    label: '07:30 AM · Cellular Activation',
    title: 'Morning Bio-Energy & NAD+ Precursor Pack',
    summary:
      'Formulated to elevate intracellular NAD+ synthesis, mitochondrial ATP output, and vascular endothelial nitric oxide ahead of peak cognitive hours.',
    image: '/assets/p1-artifact-sachets.jpg',
    actives: [
      { name: 'Enzymatic NMN (99.8%)', dose: '500 mg', role: 'Sirtuin & DNA repair co-factor' },
      { name: 'Ubiquinol CoQ10 (Kaneka)', dose: '200 mg', role: 'Mitochondrial electron transport' },
      { name: 'Pterostilbene + Quercetin', dose: '150 mg', role: 'Senolytic & AMPK activation' },
    ],
  },
  pm: {
    label: '09:30 PM · Parasympathetic Repair',
    title: 'Evening Autophagy & Cortisol Reset Pack',
    summary:
      'Calibrated for zero-stimulant nighttime recovery, attenuating evening cortisol elevation while supporting deep slow-wave cellular repair.',
    image: '/assets/p2-artifact-packs.jpg',
    actives: [
      { name: 'Trans-Resveratrol (Micronized)', dose: '250 mg', role: 'Overnight sirtuin expression' },
      { name: 'Sensoril + KSM-66 Ashwagandha', dose: '300 mg', role: 'HPA-axis cortisol modulation' },
      { name: 'Chelated Magnesium L-Threonate', dose: '400 mg', role: 'Blood-brain barrier neural calm' },
    ],
  },
};

export default function FormulationComposer({ onBookVisit }) {
  const [phase, setPhase] = useState('am');
  const current = PHASES[phase];

  return (
    <section className="w-full py-20 lg:py-28 px-5 sm:px-6 lg:px-10 bg-[#fff8f5] text-[#1e1b19]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 uh-bento-light rounded-3xl p-7 sm:p-10 flex flex-col justify-between gap-7">
          <div className="space-y-5">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#775a00] font-semibold block mb-2">
                Chronobiological Compounding
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#003527]">
                AM / PM Sachet Architecture
              </h2>
            </div>

            <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-full bg-[#faf2ee] border border-[#003527]/15">
              <button
                type="button"
                onClick={() => setPhase('am')}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  phase === 'am'
                    ? 'bg-[#003527] text-white'
                    : 'text-[#404944] hover:text-[#003527]'
                }`}
              >
                AM · Activation
              </button>
              <button
                type="button"
                onClick={() => setPhase('pm')}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  phase === 'pm'
                    ? 'bg-[#003527] text-white'
                    : 'text-[#404944] hover:text-[#003527]'
                }`}
              >
                PM · Restoration
              </button>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#775a00] font-semibold block">
                {current.label}
              </span>
              <h3 className="text-2xl font-semibold text-[#003527] tracking-tight">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#404944] font-light leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="space-y-2.5">
              {current.actives.map((act) => (
                <div
                  key={act.name}
                  className="p-3.5 rounded-2xl bg-[#fff8f5] border border-[#003527]/10 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-[#003527]">{act.name}</div>
                    <div className="text-[11px] text-[#404944] font-light">{act.role}</div>
                  </div>
                  <span className="text-sm font-bold text-[#775a00] tabular-nums shrink-0">
                    {act.dose}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onBookVisit}
            className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#003527] hover:bg-[#064e3b] text-[#fed488] text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Customize My Formulation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#003527]/12 min-h-[340px] shadow-lg bg-white">
          <img src={current.image} alt={current.title} className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}
