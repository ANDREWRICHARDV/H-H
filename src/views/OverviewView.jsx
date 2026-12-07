import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Droplets,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  ARTIFACTS,
  CLINICIANS,
  PILLARS,
  PROTOCOL_DAYS,
  SANCTUARY_HOTSPOTS,
} from '../data/clinicalData';
import ContinuousDNA from '../components/ContinuousDNA';
import BiomarkerRadar from '../components/BiomarkerRadar';
import FormulationComposer from '../components/FormulationComposer';
import SpectrumExplorer from '../components/SpectrumExplorer';
import FaqSection from '../components/FaqSection';
import Reveal from '../components/Reveal';

export default function OverviewView({ onNavigate, onBookVisit, onInspectArtifact }) {
  const railRef = useRef(null);
  const [selectedArtifactIdx, setSelectedArtifactIdx] = useState(0);
  const [labTab, setLabTab] = useState('radar');
  const [activeZoneId, setActiveZoneId] = useState('01');

  const activeArtifact = ARTIFACTS[selectedArtifactIdx] || ARTIFACTS[0];
  const activeZone =
    SANCTUARY_HOTSPOTS.find((z) => z.id === activeZoneId) || SANCTUARY_HOTSPOTS[0];

  const scrollRail = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: dir * 480,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative bg-[#fff8f5] text-[#1e1b19]">
      {/* 1. CINEMATIC FULL-BLEED ARCHITECTURAL HERO (Edge-to-edge Sanctuary Backdrop + Floating 3D DNA + Translucent Glass HUD) */}
      <section className="relative w-full min-h-[100vh] -mt-16 sm:-mt-[72px] pt-28 pb-10 px-5 sm:px-8 lg:px-12 bg-[#002016] text-white overflow-hidden flex flex-col justify-between">
        {/* Edge-to-Edge Atmospheric Sanctuary Photography */}
        <img
          src="/assets/sanctuary-atrium.jpg"
          alt="Boat Club Road Sanctuary Atrium"
          className="absolute inset-0 w-full h-full object-cover opacity-45 scale-[1.03]"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,22,15,0.68) 0%, rgba(0,32,22,0.52) 45%, rgba(0,20,14,0.92) 100%)',
          }}
        />

        {/* Ambient Full-Screen Sculptural 3D DNA Woven Directly Into Backdrop (No Box!) */}
        <div className="absolute inset-0 z-10 pointer-events-none opacity-75">
          <ContinuousDNA activeView="overview" variant="ambient" dnaMode="redox" />
        </div>

        {/* Top Floating Editorial Eyebrow */}
        <div className="relative z-20 max-w-6xl mx-auto w-full flex flex-wrap items-center justify-between gap-3 pt-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-dark text-[10px] uppercase tracking-[0.22em] text-[#fed488] font-semibold">
            Healthy &amp; Happy Life Sciences · Boat Club Road
          </span>
          <span className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel-dark text-[10px] uppercase tracking-[0.2em] text-[#b0f0d6]">
            4.0°C Active Cryo-Chain · Chennai
          </span>
        </div>

        {/* Center-Bottom Sweeping Apple/Aman Display Headline + Actions */}
        <div className="relative z-20 max-w-6xl mx-auto w-full my-auto py-12 space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-[78px] font-bold tracking-[-0.035em] text-white leading-[0.98] max-w-4xl">
            Longevity, quantified{' '}
            <span className="text-[#fed488] block sm:inline">to the molecule.</span>
          </h1>

          <p className="text-sm sm:text-lg text-[#b0f0d6]/90 font-light max-w-xl leading-relaxed">
            35+ fasting biomarkers via 4°C doorstep phlebotomy, custom zero-synthetic AM/PM
            botanicals, and &lt;28 dB travertine IV suites—engineered within 72 hours.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onBookVisit}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#fed488] hover:bg-[#ffdf98] text-[#002016] text-xs sm:text-sm font-bold tracking-tight transition-all hover:-translate-y-0.5 cursor-pointer shadow-xl"
            >
              <span>Initiate 3-Day Protocol · ₹14,999</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('longevity')}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full glass-panel-dark hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            >
              <span>Explore Biomarkers</span>
              <ArrowUpRight className="w-4 h-4 text-[#fed488]" />
            </button>
          </div>
        </div>

        {/* Bottom Floating Frosted Glass Telemetry Dock */}
        <div className="relative z-20 max-w-6xl mx-auto w-full grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-2xl glass-panel-dark px-5 py-3.5 flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[#b0f0d6]/80">
              Baseline Panel
            </span>
            <span className="text-sm font-bold text-white tabular-nums">35+ Targets · ₹4,999</span>
          </div>
          <div className="rounded-2xl glass-panel-dark px-5 py-3.5 flex items-center justify-between border-[#fed488]/30">
            <span className="text-[11px] uppercase tracking-wider text-[#fed488]">
              AM / PM Nutrition
            </span>
            <span className="text-sm font-bold text-[#fed488] tabular-nums">Zero-Synthetic · ₹3,450</span>
          </div>
          <div className="rounded-2xl glass-panel-dark px-5 py-3.5 flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[#b0f0d6]/80">
              Sanctuary Suites
            </span>
            <span className="text-sm font-bold text-white tabular-nums">&lt;28 dB · ₹8,500</span>
          </div>
        </div>
      </section>

      {/* 2. EDGE-TO-EDGE HORIZONTAL GLIDING GALLERY (Apple-Style Story Cards for Quantify · Formulate · Restore) */}
      <section className="relative z-10 w-full py-20 lg:py-28 bg-[#fff8f5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#775a00] font-semibold block">
              The Clinical Continuum
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#003527] leading-[1.06]">
              Quantify. Formulate. Restore.
            </h2>
            <p className="text-xs sm:text-sm text-[#404944] font-light">
              Glide across the three integrated biological verticals crafted around your serum DNA.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll pillars left"
              className="w-11 h-11 rounded-full bg-white border border-[#003527]/15 hover:border-[#003527] text-[#003527] flex items-center justify-center shadow-sm transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll pillars right"
              className="w-11 h-11 rounded-full bg-[#003527] hover:bg-[#064e3b] text-[#fed488] flex items-center justify-center shadow-sm transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Smooth Snap Horizontal Filmstrip */}
        <div
          ref={railRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 sm:px-8 lg:px-12 pb-4"
        >
          {PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="relative shrink-0 snap-center w-[86vw] sm:w-[520px] lg:w-[600px] h-[490px] sm:h-[540px] rounded-[36px] overflow-hidden shadow-[0_28px_70px_-24px_rgba(0,32,22,0.35)] bg-[#002016] text-white group"
            >
              <img
                src={pillar.image}
                alt={pillar.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(0,20,14,0.18) 0%, rgba(0,26,18,0.68) 52%, rgba(0,18,12,0.96) 100%)',
                }}
              />

              <div className="relative z-10 h-full p-7 sm:p-9 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3.5 py-1.5 rounded-full glass-panel-dark text-[10px] uppercase tracking-[0.2em] text-[#fed488] font-semibold">
                    {pillar.code}
                  </span>
                  <span className="px-4 py-1.5 rounded-full bg-[#fed488] text-[#002016] text-xs font-bold tabular-nums shadow-md">
                    {pillar.price}
                    {pillar.priceUnit === '/ mo' ? ' / mo' : ''}
                  </span>
                </div>

                <div className="space-y-4">
                  <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#b0f0d6]/90 font-light leading-relaxed max-w-md">
                    {pillar.summary}
                  </p>

                  <ul className="space-y-1.5 pt-1">
                    {pillar.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-xs text-white/90">
                        <Check className="w-3.5 h-3.5 text-[#fed488] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(pillar.targetView)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#fed488] text-[#002016] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>{pillar.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={onBookVisit}
                      className="px-4 py-2.5 rounded-full glass-panel-dark hover:bg-white/15 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Book Visit
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. ATMOSPHERIC DEEP EMERALD CHAPTER — 72-HOUR PROTOCOL & CLINICIANS */}
      <section className="relative z-10 w-full py-24 lg:py-32 px-5 sm:px-8 lg:px-12 bg-[#002016] text-white overflow-hidden">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full pointer-events-none opacity-45 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(254, 212, 136, 0.22), rgba(52, 211, 153, 0.14) 55%, transparent 80%)',
          }}
        />

        <div className="max-w-7xl mx-auto space-y-14 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#fed488] font-semibold block">
                72-Hour Continuous Clinical Loop
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                The 3-Day Reset Protocol.
              </h2>
              <p className="text-xs sm:text-sm text-[#b0f0d6]/80 font-light leading-relaxed">
                From morning cryo blood draw at your residence to Boat Club Road IV recovery and
                30-day compounded sachet delivery.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="px-5 py-2.5 rounded-full glass-panel-dark text-sm font-bold text-[#fed488] tabular-nums">
                ₹14,999 All-Inclusive
              </span>
              <button
                type="button"
                onClick={onBookVisit}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#fed488] hover:bg-[#ffdf98] text-[#002016] text-xs font-bold transition-all cursor-pointer shadow-lg"
              >
                <span>Reserve Protocol</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROTOCOL_DAYS.map((step, idx) => {
              const Icon = idx === 0 ? Droplets : idx === 1 ? Sparkles : ShieldCheck;
              return (
                <Reveal key={step.day} delay={idx * 90}>
                  <div className="rounded-[28px] glass-panel-dark p-7 sm:p-8 flex flex-col justify-between gap-8 h-full hover:-translate-y-1.5 transition-transform duration-300">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-white/10 text-[10px] uppercase tracking-[0.2em] text-[#fed488] font-semibold">
                          {step.day} · {step.tag}
                        </span>
                        <div className="w-10 h-10 rounded-full bg-[#fed488]/15 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-[#fed488]" />
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-white tracking-tight">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-[#b0f0d6]/85 font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-[#b0f0d6]/75">
                      <span>{step.metaLeft}</span>
                      <span className="font-semibold text-[#fed488]">{step.metaRight}</span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Physician Validation Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLINICIANS.map((doc) => (
              <div
                key={doc.name}
                className="rounded-[28px] bg-white/[0.04] border border-white/10 p-7 sm:p-8 space-y-5"
              >
                <blockquote className="text-base sm:text-lg text-white/95 font-normal leading-relaxed">
                  {doc.quote}
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#fed488]/20 border border-[#fed488]/40 flex items-center justify-center text-xs font-bold text-[#fed488]">
                    {doc.initials}
                  </div>
                  <div className="text-xs">
                    <span className="font-semibold text-white block">{doc.name}</span>
                    <span className="text-[10px] text-[#b0f0d6]/75 uppercase tracking-wider">
                      {doc.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH PANORAMIC ARTIFACT CINEMA SHOWCASE */}
      <section className="relative z-10 w-full py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-[#faf2ee]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#775a00] font-semibold block mb-2">
                Tangible Clinical Hardware
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#003527]">
                Crafted Physical Artifacts.
              </h2>
            </div>

            <div className="inline-flex flex-wrap p-1 rounded-full bg-white border border-[#003527]/12 shadow-sm">
              {ARTIFACTS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedArtifactIdx(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedArtifactIdx === idx
                      ? 'bg-[#003527] text-[#fed488]'
                      : 'text-[#404944] hover:text-[#003527]'
                  }`}
                >
                  {item.title.split(' ').slice(0, 2).join(' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="relative min-h-[500px] rounded-[36px] overflow-hidden shadow-2xl bg-[#002016] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[500px]">
              <img
                src={activeArtifact.image}
                alt={activeArtifact.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#002016]/85 hidden lg:block" />
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[10px] uppercase tracking-widest text-[#fed488] font-semibold">
                  {activeArtifact.badge}
                </span>
                <h3 className="text-3xl font-bold tracking-tight text-white">
                  {activeArtifact.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#b0f0d6]/85 font-light leading-relaxed">
                  {activeArtifact.subtitle}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  {activeArtifact.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="p-3.5 rounded-2xl glass-panel-dark"
                    >
                      <span className="text-[10px] uppercase tracking-wider text-white/60 block">
                        {spec.label}
                      </span>
                      <span className="text-xs font-semibold text-[#fed488]">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onInspectArtifact(activeArtifact, false)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#fed488] hover:bg-[#ffdf98] text-[#002016] text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>{activeArtifact.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('longevity')}
                  className="text-xs font-semibold text-[#b0f0d6] hover:text-white cursor-pointer"
                >
                  Full Hardware Index →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE LAB INSTRUMENTATION DOCK */}
      <section className="relative z-10 w-full py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[#fff8f5]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#775a00] font-semibold block mb-2">
                Live Diagnostic Telemetry
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#003527]">
                Interactive Clinical Lab.
              </h2>
            </div>

            <div className="inline-flex flex-wrap p-1 rounded-full bg-[#faf2ee] border border-[#003527]/12">
              {[
                { id: 'radar', label: 'Biomarker Radar' },
                { id: 'sachets', label: 'AM/PM Sachets' },
                { id: 'spectrum', label: '660/850nm Curve' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLabTab(t.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    labTab === t.id
                      ? 'bg-[#003527] text-[#fed488] shadow-sm'
                      : 'text-[#404944] hover:text-[#003527]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[36px] overflow-hidden shadow-xl border border-[#003527]/10">
            {labTab === 'radar' && <BiomarkerRadar onBookVisit={onBookVisit} />}
            {labTab === 'sachets' && <FormulationComposer onBookVisit={onBookVisit} />}
            {labTab === 'spectrum' && <SpectrumExplorer />}
          </div>
        </div>
      </section>

      {/* 6. PANORAMIC BOAT CLUB ROAD SANCTUARY VISTA */}
      <section className="relative z-10 w-full pb-20 lg:pb-28 px-4 sm:px-8 lg:px-12 bg-[#fff8f5]">
        <div className="max-w-7xl mx-auto relative min-h-[540px] rounded-[36px] overflow-hidden shadow-2xl bg-[#002016] text-white flex flex-col justify-between p-7 sm:p-12">
          <img
            src="/assets/p3-sanctuary-spatial.jpg"
            alt="Boat Club Road Sanctuary Travertine Chambers"
            className="absolute inset-0 w-full h-full object-cover opacity-65"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,22,15,0.42) 0%, rgba(0,26,18,0.6) 50%, rgba(0,18,12,0.92) 100%)',
            }}
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <span className="px-3.5 py-1.5 rounded-full glass-panel-dark text-[10px] uppercase tracking-[0.22em] text-[#fed488] font-mono">
              13°01&apos;34.2&quot;N 80°15&apos;11.0&quot;E · Boat Club Road
            </span>
            <div className="flex flex-wrap gap-2">
              {SANCTUARY_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveZoneId(spot.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeZoneId === spot.id
                      ? 'bg-[#fed488] text-[#002016]'
                      : 'glass-panel-dark text-white hover:bg-white/20'
                  }`}
                >
                  {spot.id} · {spot.title}
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-20">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#fed488] font-semibold block">
                Zone {activeZone.id} · {activeZone.title}
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Chennai&apos;s quietest recovery sanctuary.
              </h2>
              <p className="text-xs sm:text-sm text-[#b0f0d6]/90 font-light max-w-xl leading-relaxed">
                {activeZone.desc}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-4">
              <div className="px-4 py-2.5 rounded-2xl glass-panel-dark text-center">
                <div className="text-lg font-bold text-white tabular-nums">3,400+ Sq.Ft.</div>
                <div className="text-[10px] text-[#b0f0d6]/75">Travertine Space</div>
              </div>
              <div className="px-4 py-2.5 rounded-2xl glass-panel-dark text-center">
                <div className="text-lg font-bold text-[#fed488] tabular-nums">4 Suites</div>
                <div className="text-[10px] text-[#b0f0d6]/75">&lt;28 dB Shielding</div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('sanctuary')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#fed488] text-[#002016] text-xs font-bold transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Sanctuary</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
    </div>
  );
}
