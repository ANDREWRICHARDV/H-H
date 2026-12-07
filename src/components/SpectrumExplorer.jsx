import React, { useState } from 'react';

const WAVELENGTHS = [
  {
    id: 'red',
    nm: '660 nm',
    title: 'Deep Red Photobiomodulation',
    depth: '8–10 mm Dermal & Capillary Absorption',
    benefit:
      'Targets dermal fibroblasts, microvascular oxygenation, and nitric oxide release inside the Sanctuary travertine panels.',
    peakX: 430,
  },
  {
    id: 'nir',
    nm: '850 nm',
    title: 'Near-Infrared Mitochondrial Resonance',
    depth: '30–40 mm Deep Tissue & Cytochrome-c Oxidase',
    benefit:
      'Penetrates deep fascia and muscle tissue to upregulate ATP synthesis and downregulate systemic hs-CRP inflammation.',
    peakX: 685,
  },
];

export default function SpectrumExplorer() {
  const [selected, setSelected] = useState('nir');
  const active = WAVELENGTHS.find((w) => w.id === selected) || WAVELENGTHS[1];

  return (
    <section className="w-full py-20 lg:py-28 px-5 sm:px-6 lg:px-10 bg-[#faf2ee] text-[#1e1b19] border-y border-[#003527]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-5">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#775a00] font-semibold block">
            Optical &amp; Acoustic Biophysics
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#003527]">
            Dual-Spectrum Photobiomodulation.
          </h2>
          <p className="text-xs sm:text-sm text-[#404944] font-light leading-relaxed">
            Inspect the mitochondrial absorption peaks delivered inside our acoustic travertine pods
            simultaneously with NAD+ intravenous micro-infusion.
          </p>

          <div className="space-y-3">
            {WAVELENGTHS.map((w) => {
              const isSel = w.id === selected;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setSelected(w.id)}
                  className={`w-full p-4 rounded-2xl text-left transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isSel
                      ? 'bg-[#003527] text-white shadow-lg'
                      : 'bg-white border border-[#003527]/10 hover:border-[#003527]/30 text-[#003527]'
                  }`}
                >
                  <div>
                    <span
                      className={`text-[10px] uppercase tracking-wider block ${
                        isSel ? 'text-[#fed488]' : 'text-[#775a00]'
                      }`}
                    >
                      {w.depth}
                    </span>
                    <span className="text-lg font-semibold">{w.title}</span>
                  </div>
                  <span
                    className={`font-mono text-sm font-bold ${
                      isSel ? 'text-[#fed488]' : 'text-[#003527]'
                    }`}
                  >
                    {w.nm}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#404944] font-light leading-relaxed">{active.benefit}</p>
        </div>

        <div className="lg:col-span-7 uh-bento-dark rounded-3xl p-6 sm:p-8 text-white">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#fed488] pb-4 border-b border-white/10">
            <span>Cytochrome-c Oxidase Absorption Curve</span>
            <span>Active Band: {active.nm}</span>
          </div>

          <svg viewBox="0 0 800 320" className="w-full h-auto mt-4">
            <defs>
              <linearGradient id="spec-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fed488" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#002016" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g stroke="#95d3ba" strokeOpacity="0.1" strokeWidth="1">
              <line x1="60" y1="50" x2="760" y2="50" />
              <line x1="60" y1="120" x2="760" y2="120" />
              <line x1="60" y1="190" x2="760" y2="190" />
              <line x1="60" y1="260" x2="760" y2="260" />
            </g>

            <path
              d="M60 260 C160 258, 280 250, 360 220 C400 202, 415 86, 430 82 C448 84, 468 215, 520 226 C590 240, 648 64, 685 60 C718 62, 735 210, 760 254 L760 260 Z"
              fill="url(#spec-fill)"
            />
            <path
              d="M60 260 C160 258, 280 250, 360 220 C400 202, 415 86, 430 82 C448 84, 468 215, 520 226 C590 240, 648 64, 685 60 C718 62, 735 210, 760 254"
              fill="none"
              stroke="#fed488"
              strokeWidth="2.5"
            />

            <line
              x1={active.peakX}
              y1="40"
              x2={active.peakX}
              y2="260"
              stroke="#b0f0d6"
              strokeDasharray="4 4"
            />
            <circle
              cx={active.peakX}
              cy={active.id === 'red' ? 82 : 60}
              r="6"
              fill="#fed488"
              stroke="#002016"
              strokeWidth="2"
            />

            <text x="60" y="290" fill="#95d3ba" fontSize="11">450nm</text>
            <text x="240" y="290" fill="#95d3ba" fontSize="11">550nm</text>
            <text x="415" y="290" fill={selected === 'red' ? '#fed488' : '#95d3ba'} fontSize="12" fontWeight="600">660nm</text>
            <text x="555" y="290" fill="#95d3ba" fontSize="11">750nm</text>
            <text x="670" y="290" fill={selected === 'nir' ? '#fed488' : '#95d3ba'} fontSize="12" fontWeight="600">850nm</text>
          </svg>
        </div>
      </div>
    </section>
  );
}
