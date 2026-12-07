import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { ARTIFACTS } from '../data/clinicalData';
import ProductCard from '../components/ProductCard';
import AssuranceStrip from '../components/AssuranceStrip';
import BiomarkerRadar from '../components/BiomarkerRadar';
import FormulationComposer from '../components/FormulationComposer';

const PROMO_SLIDES = [
  {
    badge: 'Flagship Complete Protocol',
    title: 'The 3-Day Reset Bundle',
    subtitle:
      'Day 01 doorstep 35-biomarker cold-chain draw + Day 02 Sanctuary NAD+ IV suite + Day 03 30-day AM/PM custom sachets.',
    price: '₹14,999',
    numericPrice: 14999,
    tag: 'All-Inclusive Package',
    image: '/assets/telemetry-kit.jpg',
    id: 'bundle-3day-reset',
    categoryLabel: 'COMPLETE RESET',
  },
  {
    badge: '01 / TELEMETRY BESTSELLER',
    title: '35+ Fasting Biomarker Kit',
    subtitle:
      'Doorstep 4°C cryo-phlebotomy mapping ApoB, hs-CRP, HbA1c, NAD+ Redox, and Cortisol rhythm at Tier-1 NABL partners.',
    price: '₹4,999',
    numericPrice: 4999,
    tag: '24h Assay Turnaround',
    image: '/assets/p2-artifact-cryo.jpg',
    id: 'telemetry-baseline-kit',
    categoryLabel: 'DIAGNOSTIC PANEL',
  },
  {
    badge: '02 / NUTRITION SUBSCRIPTION',
    title: 'Custom AM / PM Botanical Box',
    subtitle:
      '30-day nitrogen-flushed sachets with 99.8% enzymatic NMN, Ubiquinol CoQ10, Trans-Resveratrol, and zero synthetic fillers.',
    price: '₹3,450',
    priceUnit: '/ mo',
    numericPrice: 3450,
    tag: '0% Magnesium Stearate',
    image: '/assets/compounded-sachets.jpg',
    id: 'sachet-monthly-box',
    categoryLabel: 'FORMULATION',
  },
];

const LONGEVITY_PRODUCTS = [
  {
    id: 'bundle-3day-reset',
    category: 'bundles',
    categoryLabel: 'COMPLETE RESET',
    badge: 'FLAGSHIP',
    rating: '5.0',
    title: 'Complete 3-Day Reset Protocol',
    subtitle: 'Day 01 Cryo Draw + Day 02 Sanctuary IV Suite + Day 03 30-Day Custom Sachets.',
    variantChip: '72h Closed Loop',
    price: '₹14,999',
    numericPrice: 14999,
    tagNote: 'All-Inclusive',
    image: '/assets/telemetry-kit.jpg',
    ctaLabel: 'Add Bundle to Bag',
    artifactRef: ARTIFACTS[0],
  },
  {
    id: 'telemetry-baseline-kit',
    category: 'telemetry',
    categoryLabel: '01 / TELEMETRY',
    badge: 'BESTSELLER',
    rating: '4.9',
    title: '35+ Biomarker Cold-Chain Kit',
    subtitle: 'Doorstep 4°C cryo-phlebotomy dispatched directly to Tier-1 NABL laboratories.',
    variantChip: 'ApoB · hs-CRP · NAD+',
    price: '₹4,999',
    numericPrice: 4999,
    tagNote: '24h Assay',
    image: '/assets/p2-artifact-cryo.jpg',
    ctaLabel: 'Add Telemetry Kit',
    artifactRef: ARTIFACTS[0],
  },
  {
    id: 'am-activation-sachets',
    category: 'formulations',
    categoryLabel: '02 / AM NUTRITION',
    badge: '99.8% NMN',
    rating: '4.9',
    title: 'AM Cellular Activation Sachet Pack',
    subtitle: '500mg Enzymatic NMN + 200mg Ubiquinol CoQ10 + 150mg Pterostilbene Quercetin.',
    variantChip: '30 Morning Packs',
    price: '₹3,450',
    priceUnit: '/ mo',
    numericPrice: 3450,
    tagNote: 'Zero Binders',
    image: '/assets/p1-artifact-sachets.jpg',
    ctaLabel: 'Add AM Regimen',
    artifactRef: ARTIFACTS[1],
  },
  {
    id: 'pm-autophagy-sachets',
    category: 'formulations',
    categoryLabel: '02 / PM NUTRITION',
    badge: 'CORTISOL RESET',
    rating: '4.9',
    title: 'PM Autophagy & Cortisol Reset Pack',
    subtitle: '250mg Trans-Resveratrol + 300mg KSM-66 Ashwagandha + 400mg Mg L-Threonate.',
    variantChip: '30 Evening Packs',
    price: '₹3,450',
    priceUnit: '/ mo',
    numericPrice: 3450,
    tagNote: 'CDSCO GMP',
    image: '/assets/p2-artifact-packs.jpg',
    ctaLabel: 'Add PM Regimen',
    artifactRef: ARTIFACTS[1],
  },
  {
    id: 'apob-vascular-panel',
    category: 'telemetry',
    categoryLabel: 'LIPID & VASCULAR',
    badge: '4°C LAB DRAW',
    rating: '4.8',
    title: 'ApoB & Glycated HbA1c Panel',
    subtitle: 'Direct atherogenic lipoprotein nephelometry + 90-day glycemic velocity assay.',
    variantChip: 'Doorstep Phlebotomy',
    price: '₹4,999',
    numericPrice: 4999,
    tagNote: 'NABL Tier-1',
    image: '/assets/p1-artifact-vials.jpg',
    ctaLabel: 'Order Lab Draw',
    artifactRef: ARTIFACTS[0],
  },
  {
    id: 'nad-redox-panel',
    category: 'telemetry',
    categoryLabel: 'MITOCHONDRIAL',
    badge: 'REDOX RATIO',
    rating: '4.9',
    title: 'NAD+ / NADH Mitochondrial Assay',
    subtitle: 'Intracellular sirtuin co-factor telemetry driving DNA repair & longevity kinetics.',
    variantChip: 'Cryo Hermetic',
    price: '₹4,999',
    numericPrice: 4999,
    tagNote: 'ICMR Validated',
    image: '/assets/p2-artifact-cryo.jpg',
    ctaLabel: 'Order Redox Kit',
    artifactRef: ARTIFACTS[0],
  },
  {
    id: 'dual-ampm-subscription',
    category: 'formulations',
    categoryLabel: 'DUAL CHRONO BOX',
    badge: 'CALIBRATED',
    rating: '5.0',
    title: 'Dual AM/PM Synchronized Box',
    subtitle: 'Morning ATP activation & nighttime parasympathetic cortisol reset calibrated to serum.',
    variantChip: 'Nitrogen-Flushed',
    price: '₹3,450',
    priceUnit: '/ mo',
    numericPrice: 3450,
    tagNote: '0% Fillers',
    image: '/assets/compounded-sachets.jpg',
    ctaLabel: 'Subscribe Monthly',
    artifactRef: ARTIFACTS[1],
  },
  {
    id: 'physician-telemetry-bundle',
    category: 'bundles',
    categoryLabel: 'CLINICIAN SIGN-OFF',
    badge: 'MD SUPERVISED',
    rating: '4.9',
    title: 'Physician Telemetry & Sanctuary Pass',
    subtitle: 'Dr. Arvind Vaidya, MD biomarker review paired with Boat Club Road private IV drip.',
    variantChip: '90-Min Debrief',
    price: '₹8,500',
    numericPrice: 8500,
    tagNote: 'Boat Club Rd',
    image: '/assets/p2-artifact-suite.jpg',
    ctaLabel: 'Book Sanctuary Pass',
    artifactRef: ARTIFACTS[2],
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Clinical Products' },
  { id: 'bundles', label: 'Reset Bundles' },
  { id: 'telemetry', label: 'Blood Telemetry Kits' },
  { id: 'formulations', label: 'AM / PM Sachets' },
];

const GOAL_BANNERS = [
  {
    title: 'Cellular Longevity',
    metric: '35+ Biomarkers',
    focusNote: 'Goal: Cellular Longevity & Epigenetics (35-Biomarker Baseline)',
    bg: 'bg-[#002016] text-white',
    accent: 'text-[#fed488]',
  },
  {
    title: 'Mitochondrial NAD+',
    metric: '99.8% NMN',
    focusNote: 'Goal: Mitochondrial & NAD+ Restoration (500mg NMN + CoQ10)',
    bg: 'bg-[#003527] text-white',
    accent: 'text-[#b0f0d6]',
  },
  {
    title: 'Metabolic & ApoB',
    metric: '4.0°C Assay',
    focusNote: 'Goal: Metabolic & Lipid Equilibrium (ApoB, HbA1c, hs-CRP)',
    bg: 'bg-white text-[#003527] border border-[#003527]/12',
    accent: 'text-[#775a00]',
  },
  {
    title: 'PM Cortisol Reset',
    metric: '400mg Threonate',
    focusNote: 'Goal: PM Autophagy & Cortisol Reset Formulation',
    bg: 'bg-[#fed488] text-[#002016]',
    accent: 'text-[#003527]',
  },
];

export default function LongevityView({
  bagItems = [],
  onAddToBag,
  onBookVisit,
  onInspectArtifact,
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [category, setCategory] = useState('all');

  const activeSlide = PROMO_SLIDES[slideIdx];
  const visibleProducts =
    category === 'all'
      ? LONGEVITY_PRODUCTS
      : LONGEVITY_PRODUCTS.filter((p) => p.category === category);

  const isInBag = (id) => bagItems.some((b) => b.id === id);

  return (
    <div className="relative bg-[#fff8f5] text-[#1e1b19]">
      {/* 1. STOREFRONT PROMO HERO BANNER SLIDER (Matches E-Commerce Screenshot Top Slider) */}
      <section className="w-full py-8 lg:py-10 px-4 sm:px-8 lg:px-12 bg-[#faf2ee] border-b border-[#003527]/10">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#002016] via-[#003527] to-[#024735] text-white shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[340px]">
              <div className="lg:col-span-7 p-8 sm:p-12 space-y-5 relative z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fed488]/15 border border-[#fed488]/30 text-[10px] uppercase tracking-[0.2em] text-[#fed488] font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>{activeSlide.badge}</span>
                </span>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.05]">
                  {activeSlide.title}
                </h1>

                <p className="text-xs sm:text-sm text-[#b0f0d6]/90 font-light max-w-xl leading-relaxed">
                  {activeSlide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onAddToBag
                        ? onAddToBag(activeSlide)
                        : onBookVisit(`Order ${activeSlide.title} (${activeSlide.price})`)
                    }
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#fed488] hover:bg-white text-[#002016] text-xs font-extrabold transition-colors cursor-pointer shadow-lg"
                  >
                    <span>
                      Add to Bag · {activeSlide.price}
                      {activeSlide.priceUnit || ''}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-1.5 rounded-lg bg-white/10 text-[11px] font-semibold text-[#fed488]">
                    {activeSlide.tag}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 h-60 lg:h-[360px] relative overflow-hidden">
                <img
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#003527] via-transparent to-transparent hidden lg:block" />
              </div>
            </div>

            {/* Carousel Controls */}
            <button
              type="button"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length)
              }
              aria-label="Previous offer"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-[#fed488] text-[#002016] flex items-center justify-center shadow-md cursor-pointer z-20"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % PROMO_SLIDES.length)}
              aria-label="Next offer"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-[#fed488] text-[#002016] flex items-center justify-center shadow-md cursor-pointer z-20"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. 4-COLUMN E-COMMERCE PRODUCT CATALOG SECTION */}
      <section className="w-full py-14 lg:py-20 px-4 sm:px-8 lg:px-12 bg-[#fff8f5]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#003527]/10 pb-5">
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#775a00] font-bold block mb-1">
                Direct Clinical Dispensary · 0% Fillers
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#003527]">
                Diagnostics &amp; Custom Formulations
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    category === cat.id
                      ? 'bg-[#003527] text-[#fed488] shadow-sm'
                      : 'bg-white border border-[#003527]/12 text-[#404944] hover:border-[#003527]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                item={product}
                inBag={isInBag(product.id)}
                onAddToBag={(it) => (onAddToBag ? onAddToBag(it) : onBookVisit(it.title))}
                onInspect={() => onInspectArtifact && onInspectArtifact(product.artifactRef, false)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. MID-PAGE 4-PANEL GOAL PROMO BANNER STRIP (Matches Reference Screenshot Row) */}
      <section className="w-full py-6 px-4 sm:px-8 lg:px-12 bg-[#faf2ee]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GOAL_BANNERS.map((goal) => (
            <button
              key={goal.title}
              type="button"
              onClick={() => onBookVisit(goal.focusNote)}
              className={`${goal.bg} rounded-2xl p-5 text-left flex items-center justify-between gap-3 hover:-translate-y-0.5 transition-transform cursor-pointer shadow-sm`}
            >
              <div>
                <span className={`text-[10px] uppercase tracking-wider font-bold block ${goal.accent}`}>
                  {goal.metric}
                </span>
                <span className="text-sm font-bold block mt-0.5">{goal.title}</span>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE FORMULA & TELEMETRY CUSTOMIZERS */}
      <FormulationComposer onBookVisit={onBookVisit} />
      <BiomarkerRadar onBookVisit={onBookVisit} />

      <AssuranceStrip />
    </div>
  );
}
