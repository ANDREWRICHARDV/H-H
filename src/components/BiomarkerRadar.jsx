import React, { useEffect, useState } from 'react';
import { Activity, ArrowRight, ShieldCheck } from 'lucide-react';

const FALLBACK_PANELS = [
  {
    id: 'apob',
    name: 'ApoB Particle Count',
    axis: 'Lipid & Vascular',
    unit: 'mg/dL',
    baseline: 96,
    optimal: 62,
    score: 94,
    notes: 'Direct atherogenic lipoprotein burden measured via nephelometry.',
  },
  {
    id: 'nad',
    name: 'NAD+ / NADH Redox',
    axis: 'Mitochondrial',
    unit: 'Ratio',
    baseline: 2.1,
    optimal: 4.8,
    score: 91,
    notes: 'Intracellular sirtuin co-factor ratio driving DNA repair kinetics.',
  },
  {
    id: 'hscrp',
    name: 'hs-CRP Inflammation',
    axis: 'Immunological',
    unit: 'mg/L',
    baseline: 1.9,
    optimal: 0.35,
    score: 96,
    notes: 'High-sensitivity vascular and systemic cytokine inflammatory index.',
  },
  {
    id: 'hba1c',
    name: 'Glycated HbA1c',
    axis: 'Metabolic',
    unit: '%',
    baseline: 5.7,
    optimal: 4.9,
    score: 89,
    notes: '90-day glycemic excursion and cellular glycation velocity marker.',
  },
  {
    id: 'cortisol',
    name: 'AM/PM Cortisol Rhythm',
    axis: 'Circadian Axis',
    unit: 'µg/dL',
    baseline: 11.4,
    optimal: 16.2,
    score: 92,
    notes: 'Diurnal HPA-axis slope synchronized with parasympathetic recovery.',
  },
];

function polarPoint(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export default function BiomarkerRadar({ onBookVisit }) {
  const [panels, setPanels] = useState(FALLBACK_PANELS);
  const [selectedId, setSelectedId] = useState('nad');
  const [showOptimal, setShowOptimal] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/biomarkers')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.panels?.length) {
          setPanels(data.panels);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const selected = panels.find((p) => p.id === selectedId) || panels[0];
  const cx = 190;
  const cy = 190;
  const maxR = 128;
  const angleStep = 360 / panels.length;

  const baselinePoints = panels
    .map((p, idx) => {
      const ratio = Math.max(0.35, (p.score - 24) / 100);
      const pt = polarPoint(cx, cy, maxR * ratio, idx * angleStep);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  const optimalPoints = panels
    .map((p, idx) => {
      const ratio = p.score / 100;
      const pt = polarPoint(cx, cy, maxR * ratio, idx * angleStep);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <section className="relative z-10 w-full py-20 lg:py-28 px-5 sm:px-6 lg:px-10 bg-[#002016] text-white border-y border-white/10">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Ultrahuman-style Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#fed488] font-semibold mb-2">
              <Activity className="w-3.5 h-3.5" />
              <span>Clinical Blood Telemetry · 35 Fasting Biomarkers</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Quantify internal biochemistry.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowOptimal((v) => !v)}
            className="self-start md:self-end px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-[#b0f0d6] transition-colors cursor-pointer"
          >
            {showOptimal ? 'Comparing: Day 1 vs Cohort Target' : 'Viewing: Day 1 Baseline'}
          </button>
        </div>

        {/* Ultrahuman Bento Grid: Radar + Telemetry Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Bento Card: Vector Radar */}
          <div className="lg:col-span-5 uh-bento-dark rounded-3xl p-6 sm:p-8 flex flex-col justify-between items-center relative overflow-hidden">
            <div className="w-full flex items-center justify-between text-xs text-[#b0f0d6]">
              <span className="uppercase tracking-[0.18em] text-[10px] font-semibold text-[#fed488]">
                Serum Assay Vector
              </span>
              <span className="text-[11px] text-white/60">4°C Cryo-Verified</span>
            </div>

            <svg viewBox="0 0 380 380" className="w-full max-w-[340px] h-auto my-4 overflow-visible">
              <defs>
                <radialGradient id="uh-emerald-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fed488" stopOpacity="0.24" />
                  <stop offset="65%" stopColor="#064e3b" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#002016" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx={cx} cy={cy} r={maxR + 10} fill="url(#uh-emerald-glow)" />

              {[0.25, 0.5, 0.75, 1].map((scale, i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={maxR * scale}
                  fill="none"
                  stroke="#95d3ba"
                  strokeOpacity={i === 3 ? 0.3 : 0.14}
                  strokeWidth="1"
                />
              ))}

              {panels.map((p, idx) => {
                const outer = polarPoint(cx, cy, maxR, idx * angleStep);
                const labelPt = polarPoint(cx, cy, maxR + 24, idx * angleStep);
                const isSel = p.id === selected.id;
                return (
                  <g key={p.id}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={outer.x}
                      y2={outer.y}
                      stroke="#95d3ba"
                      strokeOpacity={isSel ? 0.65 : 0.18}
                    />
                    <text
                      x={labelPt.x}
                      y={labelPt.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={isSel ? '#fed488' : '#b0f0d6'}
                      fontSize="10"
                      fontWeight={isSel ? '700' : '500'}
                      letterSpacing="0.1em"
                    >
                      {p.id.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              <polygon
                points={baselinePoints}
                fill="#b0f0d6"
                fillOpacity="0.1"
                stroke="#b0f0d6"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeDasharray="3 4"
              />

              {showOptimal && (
                <polygon
                  points={optimalPoints}
                  fill="#fed488"
                  fillOpacity="0.2"
                  stroke="#fed488"
                  strokeWidth="2"
                />
              )}

              {panels.map((p, idx) => {
                const ratio = (showOptimal ? p.score : Math.max(0.35, p.score - 24)) / 100;
                const pt = polarPoint(cx, cy, maxR * ratio, idx * angleStep);
                const isSel = p.id === selected.id;
                return (
                  <g key={p.id} className="cursor-pointer" onClick={() => setSelectedId(p.id)}>
                    {isSel && <circle cx={pt.x} cy={pt.y} r="12" fill="#fed488" fillOpacity="0.25" />}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSel ? 5.5 : 4}
                      fill={isSel ? '#fed488' : '#b0f0d6'}
                    />
                  </g>
                );
              })}
            </svg>

            <div className="w-full pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-[#b0f0d6]/80">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#fed488]" />
                NABL Tier-1 Reference
              </span>
              <span className="font-semibold text-[#fed488]">35 Markers</span>
            </div>
          </div>

          {/* Right Bento Grid: Marker Selector + Live Metric Readout Tiles */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="uh-bento-dark rounded-3xl p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div className="flex flex-wrap gap-2">
                {panels.map((p) => {
                  const active = p.id === selected.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#fed488] text-[#002016] font-semibold shadow-sm'
                          : 'bg-white/5 text-[#b0f0d6] border border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {p.name}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#fed488] font-semibold">
                    {selected.axis}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#b0f0d6]/15 text-[#b0f0d6] text-xs font-semibold">
                    Optimization Index: {selected.score}/100
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  {selected.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#b0f0d6]/80 leading-relaxed font-light">
                  {selected.notes}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-black/25 border border-white/10">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-white/60 block mb-1">
                    Day 01 Baseline
                  </span>
                  <div className="text-3xl font-bold text-white tabular-nums">
                    {selected.baseline}{' '}
                    <span className="text-xs font-normal text-white/60">{selected.unit}</span>
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-[#fed488]/10 border border-[#fed488]/30">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#fed488] block mb-1">
                    Cohort Optimal Target
                  </span>
                  <div className="text-3xl font-bold text-[#fed488] tabular-nums">
                    {selected.optimal}{' '}
                    <span className="text-xs font-normal text-[#fed488]/80">{selected.unit}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                <span className="text-xs text-[#b0f0d6]/75">
                  Doorstep 4°C phlebotomy · 24-hour assay turnaround
                </span>
                <button
                  type="button"
                  onClick={onBookVisit}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#fed488] text-[#002016] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>Schedule Assay</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
