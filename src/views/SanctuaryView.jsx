import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ARTIFACTS } from '../data/clinicalData';
import ProductCard from '../components/ProductCard';
import AssuranceStrip from '../components/AssuranceStrip';
import SanctuaryExplorer from '../components/SanctuaryExplorer';

const SUITE_PRODUCTS = [
  {
    id: 'suite-01-travertine',
    categoryLabel: 'SUITE 01 · BOAT CLUB RD',
    badge: '08:00 AM · AVAILABLE',
    rating: '5.0',
    title: 'Courtyard Travertine Pod',
    subtitle: 'Single-occupancy travertine sanctuary with <26 dB acoustic isolation & 660nm light.',
    variantChip: '<26 dB · 660nm',
    price: '₹8,500',
    numericPrice: 8500,
    tagNote: '90 Min Suite',
    image: '/assets/p3-sanctuary-spatial.jpg',
    ctaLabel: 'Reserve Suite 01',
    artifactRef: ARTIFACTS[2],
  },
  {
    id: 'suite-02-fluted-oak',
    categoryLabel: 'SUITE 02 · BOAT CLUB RD',
    badge: '10:30 AM · AVAILABLE',
    rating: '4.9',
    title: 'Fluted Oak IV Chamber',
    subtitle: 'Private NAD+ micro-drip telemetry suite with 850nm mitochondrial photobiomodulation.',
    variantChip: '<28 dB · 850nm',
    price: '₹8,500',
    numericPrice: 8500,
    tagNote: 'NAD+ IV Included',
    image: '/assets/p2-artifact-suite.jpg',
    ctaLabel: 'Reserve Suite 02',
    artifactRef: ARTIFACTS[2],
  },
  {
    id: 'suite-03-palm-atrium',
    categoryLabel: 'SUITE 03 · BOAT CLUB RD',
    badge: '02:00 PM · LIMITED',
    rating: '5.0',
    title: 'Palm Atrium Private Suite',
    subtitle: 'Biophilic sunlit palm sanctuary equipped with Dual 660nm Red + 850nm NIR panels.',
    variantChip: '<27 dB · Dual Band',
    price: '₹8,500',
    numericPrice: 8500,
    tagNote: 'Single Guest',
    image: '/assets/p2-sanctuary-haven.jpg',
    ctaLabel: 'Reserve Suite 03',
    artifactRef: ARTIFACTS[2],
  },
  {
    id: 'suite-04-quiet-alcove',
    categoryLabel: 'SUITE 04 · BOAT CLUB RD',
    badge: '04:30 PM · AVAILABLE',
    rating: '4.9',
    title: 'Quiet Alcove Sanctuary',
    subtitle: 'Ultra-quiet heated travertine alcove featuring 432Hz acoustic shield & clinician debrief.',
    variantChip: '<25 dB · 432Hz',
    price: '₹8,500',
    numericPrice: 8500,
    tagNote: 'MD Supervised',
    image: '/assets/travertine-suite.jpg',
    ctaLabel: 'Reserve Suite 04',
    artifactRef: ARTIFACTS[2],
  },
];

const PACKAGES = [
  {
    id: 'pkg-healthy-draw',
    eyebrow: 'Vertical I & II · Healthier Today',
    title: 'HEALTHY. Quiet Biological Precision.',
    desc: 'Doorstep 4°C cryo-phlebotomy mapping 35+ benchmarks bound directly to zero-synthetic daily compounded bioactives.',
    price: '₹4,999',
    numericPrice: 4999,
    cta: 'Add Doorstep Draw',
    dark: true,
  },
  {
    id: 'pkg-happy-suite',
    eyebrow: 'Vertical III · Happier Tomorrows',
    title: 'HAPPY. Restorative Sanctuary.',
    desc: 'Single-occupancy Boat Club Road sanctuary. Travertine chambers, acoustic sound shielding (<28 dB), and NAD+ IV restoration.',
    price: '₹8,500',
    numericPrice: 8500,
    cta: 'Add Private Suite',
    dark: false,
  },
  {
    id: 'pkg-complete-3day',
    eyebrow: 'Flagship All-Inclusive · 72h Loop',
    title: 'The 3-Day Reset Protocol Bundle.',
    desc: 'Complete synergy: Day 01 35-biomarker draw + Day 02 Sanctuary IV suite + Day 03 30-day bespoke AM/PM sachets.',
    price: '₹14,999',
    numericPrice: 14999,
    cta: 'Add Full 3-Day Protocol',
    dark: true,
  },
];

export default function SanctuaryView({
  bagItems = [],
  onAddToBag,
  onBookVisit,
  onInspectArtifact,
}) {
  const isInBag = (id) => bagItems.some((b) => b.id === id);

  return (
    <div className="relative bg-[#fff8f5] text-[#1e1b19]">
      {/* 1. STOREFRONT PROMO BANNER HERO FOR BOAT CLUB ROAD SANCTUARY */}
      <section className="w-full py-10 lg:py-12 px-4 sm:px-8 lg:px-12 bg-[#faf2ee] border-b border-[#003527]/10">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden bg-[#002016] text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 p-8 sm:p-12 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fed488]/15 border border-[#fed488]/30 text-[10px] uppercase tracking-[0.22em] text-[#fed488] font-bold">
              <Sparkles className="w-3 h-3" />
              <span>Boat Club Road · R.A. Puram, Chennai</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.06]">
              A Temple of <span className="text-[#fed488]">Quiet Restitution.</span>
            </h1>

            <p className="text-xs sm:text-sm text-[#b0f0d6]/85 font-light leading-relaxed max-w-lg">
              Reserve single-occupancy acoustic travertine suites strictly limited to four guests
              per circadian rotation. Valet arrival by clinical appointment only.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  onAddToBag
                    ? onAddToBag(SUITE_PRODUCTS[0])
                    : onBookVisit('Reserve Courtyard Travertine Pod — ₹8,500')
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#fed488] hover:bg-white text-[#002016] text-xs font-extrabold transition-colors cursor-pointer"
              >
                <span>Reserve Private Suite · ₹8,500</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onAddToBag
                    ? onAddToBag({
                        id: 'bundle-3day-reset',
                        title: 'Complete 3-Day Reset Protocol',
                        price: '₹14,999',
                        numericPrice: 14999,
                      })
                    : onBookVisit('3-Day Reset Protocol — ₹14,999')
                }
                className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                3-Day Protocol · ₹14,999
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 h-64 lg:h-[380px] relative">
            <img
              src="/assets/sanctuary-atrium.jpg"
              alt="The Boat Club Road Sanctuary Atrium"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#002016] via-transparent to-transparent hidden lg:block" />
          </div>
        </div>
      </section>

      {/* 2. 4-COLUMN BOOKABLE TRAVERTINE SUITES STOREFRONT GRID */}
      <section className="w-full py-14 lg:py-20 px-4 sm:px-8 lg:px-12 bg-[#fff8f5]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#003527]/10 pb-5">
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#775a00] font-bold block mb-1">
                Single-Patient Exclusivity · ₹8,500 / Session
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#003527]">
                Book Your Private Travertine Suite
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#003527] bg-[#faf2ee] px-3.5 py-2 rounded-xl border border-[#003527]/10">
              13°01&apos;34.2&quot;N 80°15&apos;11.0&quot;E · Chennai
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUITE_PRODUCTS.map((suite) => (
              <ProductCard
                key={suite.id}
                item={suite}
                inBag={isInBag(suite.id)}
                onAddToBag={(it) =>
                  onAddToBag
                    ? onAddToBag(it)
                    : onBookVisit(`Inquiry for ${it.title} (${it.badge})`)
                }
                onInspect={() => onInspectArtifact && onInspectArtifact(suite.artifactRef, false)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. HEALTHY & HAPPY CONTRAST PACKAGES STOREFRONT */}
      <section className="w-full py-14 px-4 sm:px-8 lg:px-12 bg-[#faf2ee] border-t border-[#003527]/10">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#775a00] font-bold block mb-1">
              Select A Clinical Plan
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#003527]">
              Healthier Today. Happier Tomorrows.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PACKAGES.map((pkg) => {
              const selected = isInBag(pkg.id);
              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-7 flex flex-col justify-between gap-6 shadow-sm ${
                    pkg.dark
                      ? 'bg-[#002016] text-white border border-[#fed488]/20'
                      : 'bg-white text-[#003527] border border-[#003527]/12'
                  }`}
                >
                  <div className="space-y-3">
                    <span
                      className={`text-[10px] uppercase tracking-[0.2em] font-bold block ${
                        pkg.dark ? 'text-[#fed488]' : 'text-[#775a00]'
                      }`}
                    >
                      {pkg.eyebrow}
                    </span>
                    <h3 className="text-2xl font-bold leading-snug">{pkg.title}</h3>
                    <p
                      className={`text-xs font-light leading-relaxed ${
                        pkg.dark ? 'text-[#b0f0d6]/85' : 'text-[#404944]'
                      }`}
                    >
                      {pkg.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-current/10 flex items-center justify-between gap-3">
                    <span className="text-2xl font-extrabold tabular-nums">{pkg.price}</span>
                    <button
                      type="button"
                      onClick={() =>
                        onAddToBag
                          ? onAddToBag(pkg)
                          : onBookVisit(`${pkg.title} (${pkg.price})`)
                      }
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-emerald-500 text-white'
                          : 'bg-[#fed488] hover:bg-white text-[#002016]'
                      }`}
                    >
                      {selected ? 'Added ✓' : pkg.cta}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SanctuaryExplorer
        imageSrc="/assets/sanctuary-atrium.jpg"
        headline="Inspect Architectural Blueprint."
        onBookVisit={() => onBookVisit('Sanctuary Architectural Tour & Suite Booking')}
      />

      <AssuranceStrip />
    </div>
  );
}
