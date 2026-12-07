import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ARTIFACTS } from '../data/clinicalData';
import ProductCard from '../components/ProductCard';
import AssuranceStrip from '../components/AssuranceStrip';
import ContinuousDNA from '../components/ContinuousDNA';
import SpectrumExplorer from '../components/SpectrumExplorer';

const DNA_MODES = [
  {
    id: 'redox',
    label: '488nm NAD+ Redox',
    desc: 'Emerald-gold spectral glow indicating cellular ATP metabolism & active cryo enzyme kinetics.',
  },
  {
    id: 'methylation',
    label: '532nm Epigenetic',
    desc: 'Mint crystalline balance reflecting epigenetic methylation stability & zero-synthetic dosing.',
  },
  {
    id: 'circadian',
    label: '660nm Circadian',
    desc: 'Warm red-amber photobiomodulation tone aligned with parasympathetic recovery.',
  },
];

const SPATIAL_SESSIONS = [
  {
    id: 'spatial-dual-suite',
    categoryLabel: 'PHOTOBIOMODULATION',
    badge: '660nm + 850nm',
    rating: '5.0',
    title: 'Dual-Spectrum Biophysics Session',
    subtitle: 'Simultaneous 660nm dermal & 850nm deep-tissue mitochondrial panel with NAD+ IV.',
    variantChip: '90 Min Suite',
    price: '₹8,500',
    numericPrice: 8500,
    tagNote: '<28 dB Acoustic',
    image: '/assets/p3-sanctuary-spatial.jpg',
    ctaLabel: 'Book Biophysics Suite',
    artifactRef: ARTIFACTS[2],
  },
  {
    id: 'spatial-660-red',
    categoryLabel: 'CAPILLARY & SKIN',
    badge: '8–10 mm DEPTH',
    rating: '4.9',
    title: '660nm Deep Red Acoustic Pod',
    subtitle: 'Targets dermal fibroblasts, microvascular oxygenation & nitric oxide release.',
    variantChip: 'Boat Club Rd',
    price: '₹8,500',
    numericPrice: 8500,
    tagNote: 'Single Guest',
    image: '/assets/p1-artifact-lounge.jpg',
    ctaLabel: 'Reserve 660nm Session',
    artifactRef: ARTIFACTS[2],
  },
  {
    id: 'spatial-850-nir',
    categoryLabel: 'DEEP MITOCHONDRIA',
    badge: '30–40 mm NIR',
    rating: '4.9',
    title: '850nm Near-Infrared Cellular Pod',
    subtitle: 'Upregulates cytochrome-c oxidase ATP synthesis & downregulates hs-CRP.',
    variantChip: 'ATP + hs-CRP',
    price: '₹8,500',
    numericPrice: 8500,
    tagNote: 'MD Supervised',
    image: '/assets/travertine-suite.jpg',
    ctaLabel: 'Reserve 850nm Session',
    artifactRef: ARTIFACTS[2],
  },
  {
    id: 'spatial-3day-pass',
    categoryLabel: 'COMPLETE PROTOCOL',
    badge: 'ALL-INCLUSIVE',
    rating: '5.0',
    title: '3-Day Cellular & Biophysics Pass',
    subtitle: 'Baseline 35-biomarker assay + Biophysics IV Sanctuary + 30-Day custom sachets.',
    variantChip: 'Full 72h Loop',
    price: '₹14,999',
    numericPrice: 14999,
    tagNote: 'Most Popular',
    image: '/assets/telemetry-kit.jpg',
    ctaLabel: 'Add 3-Day Protocol',
    artifactRef: ARTIFACTS[0],
  },
];

export default function SpatialView({
  bagItems = [],
  onAddToBag,
  onBookVisit,
  onInspectArtifact,
}) {
  const [dnaMode, setDnaMode] = useState('redox');
  const activeModeObj = DNA_MODES.find((m) => m.id === dnaMode) || DNA_MODES[0];

  const isInBag = (id) => bagItems.some((b) => b.id === id);

  return (
    <div className="relative bg-[#fff8f5] text-[#1e1b19]">
      {/* 1. STOREFRONT BIOPHYSICS HERO WITH INTERACTIVE 3D DNA STAGE */}
      <section className="w-full py-10 lg:py-14 px-4 sm:px-8 lg:px-12 bg-[#002016] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fed488]/15 border border-[#fed488]/30 text-[10px] uppercase tracking-[0.2em] text-[#fed488] font-bold">
              <Sparkles className="w-3 h-3" />
              <span>Spatial Biophysics &amp; Therapy Suites</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.06]">
              Book 660/850nm <span className="text-[#fed488]">Cellular Recovery.</span>
            </h1>

            <p className="text-xs sm:text-sm text-[#b0f0d6]/85 font-light leading-relaxed">
              {activeModeObj.desc}
            </p>

            <div className="flex flex-wrap gap-2">
              {DNA_MODES.map((m, idx) => {
                const selected = m.id === dnaMode;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDnaMode(m.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#fed488] text-[#002016]'
                        : 'bg-white/10 text-[#b0f0d6] hover:bg-white/15'
                    }`}
                  >
                    0{idx + 1} · {m.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  onAddToBag
                    ? onAddToBag(SPATIAL_SESSIONS[3])
                    : onBookVisit('3-Day Cellular & Biophysics Pass — ₹14,999')
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#fed488] hover:bg-white text-[#002016] text-xs font-extrabold transition-colors cursor-pointer"
              >
                <span>Add 3-Day Biophysics Pass · ₹14,999</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative h-[360px] sm:h-[440px] rounded-3xl overflow-hidden border border-white/10 bg-[#00150e]">
            <ContinuousDNA
              activeView="spatial"
              variant="stage"
              dnaMode={dnaMode}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            />
            <span className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-[#002016]/85 border border-white/15 text-[10px] uppercase tracking-wider text-[#fed488]">
              Interactive 3D Helix · Drag to Inspect
            </span>
          </div>
        </div>
      </section>

      {/* 2. 4-COLUMN BIOPHYSICS & SUITE SESSIONS STOREFRONT */}
      <section className="w-full py-14 lg:py-20 px-4 sm:px-8 lg:px-12 bg-[#fff8f5]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#003527]/10 pb-5">
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#775a00] font-bold block mb-1">
                Bookable Clinical Therapy Suites
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#003527]">
                Photobiomodulation &amp; NAD+ Sessions
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#404944]">
              Boat Club Road · Strictly 4 Suites / Rotation
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SPATIAL_SESSIONS.map((session) => (
              <ProductCard
                key={session.id}
                item={session}
                inBag={isInBag(session.id)}
                onAddToBag={(it) => (onAddToBag ? onAddToBag(it) : onBookVisit(it.title))}
                onInspect={() => onInspectArtifact && onInspectArtifact(session.artifactRef, true)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. ENGINEERING CUTAWAYS HARDWARE CATALOG */}
      <section id="spatial-artifacts" className="w-full py-14 px-4 sm:px-8 lg:px-12 bg-[#faf2ee] border-t border-[#003527]/10">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#775a00] font-bold block mb-1">
              Technical Cutaways &amp; Architecture
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#003527]">
              Inspect Hardware Schematics
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTIFACTS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#003527]/10 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => onInspectArtifact && onInspectArtifact(item, true)}
                  className="relative aspect-[4/3] bg-[#002016] overflow-hidden cursor-pointer text-left"
                >
                  <img
                    src={item.graphic}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#003527] text-[#fed488] text-[10px] uppercase tracking-wider font-semibold">
                    {item.badge}
                  </span>
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-[#003527] mb-1">{item.title}</h3>
                    <p className="text-xs text-[#404944] font-light leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectArtifact && onInspectArtifact(item, true)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#faf2ee] hover:bg-[#003527] text-[#003527] hover:text-[#fed488] text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>Inspect Schematic</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SpectrumExplorer />
      <AssuranceStrip />
    </div>
  );
}
