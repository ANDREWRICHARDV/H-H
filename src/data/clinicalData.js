export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD7x5jZhMp7oPBNrNPxCz_C9NeMUsIVG9kES00EVpjX4ZpTRTHBHZf5vHC2rHA1O0wtFE_ubtc9gTG2Ls8DQAqL7-k7u8zFng3m-orTnVgeCf-ksk2GEGQOJWd-xbQTY08eR5mTBMfDyMXQZEraDRGG7jwTuBinhbonz4GX_4szNOTZhZ2RYulSv5STkDOijXhBQhKyq4ESvuWexGZPwSVrXLrSSyiAz-GRqE-ALA';

export const SANCTUARY_PRIMARY_PHOTO =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB9vmkxs9riIkVR5yJ3v-8pAc5_5nTjtTfOOOhjN0yicgAYR6L2CZqi05n2ffTtWwxJ0uKg9p2XWOcut3_vMfVynDqxb7L654I5DfFNJ9KLevcJzDczLPek762sZK-WNGHIpF2pP3X_jr-Mv2owg8TG1phN88bMv2Kwq3seDQcxY3ge-6Zo76vjnfVWazTOYSv-7p86zhO9uehlz3845cel_3kjhWGiA3dMYPUfyg';

export const SACHET_BOX_PHOTO =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBED7ZjwhBDsBddcjlnBBdglK8T07Ob2U1RG22zhrtLkdAzdTj0S-ogNWLJk85OvyGHac77qW_qP3q0W8p0Z3G1nS0y2F456xX6G0wQ0sX16S5o-v0kG2gA5gG45zI1A4-fL2g1G_w4E2g1F3wX1G-g0fG4-H4g5o-f1F1W4wQ';

export const NAV_LINKS = [
  { id: 'overview', label: 'Overview', subtitle: '01 · Botanical Portal' },
  { id: 'longevity', label: 'Precision Longevity', subtitle: '02 · Biomarkers & Formulations' },
  { id: 'spatial', label: 'Spatial Architecture', subtitle: '03 · 3D Continuum & Graphics' },
  { id: 'sanctuary', label: 'Sanctuary', subtitle: '04 · Boat Club Road Haven' },
];

export const PILLARS = [
  {
    id: 'quantify',
    code: '01 / TELEMETRY',
    title: 'Quantify.',
    badge: '35+ Biomarkers · Doorstep Phlebotomy',
    price: '₹4,999',
    priceUnit: 'Single Panel',
    cta: 'Explore Panels',
    targetView: 'longevity',
    image: '/assets/telemetry-kit.jpg',
    graphic: '/assets/graphic-telemetry-blueprint.svg',
    dark: true,
    summary:
      'Doorstep 4°C cryo-phlebotomy dispatched directly to Tier-1 NABL reference laboratories with zero intermediary staging.',
    bullets: [
      'ApoB, hs-CRP, Homocysteine & HbA1c',
      'Free Testosterone, Cortisol rhythm & DHEA-S',
      'Cellular senescence & NAD+ Redox balance',
    ],
  },
  {
    id: 'formulate',
    code: '02 / NUTRITION',
    title: 'Formulate.',
    badge: 'Precision AM/PM Sachets · Zero Additives',
    price: '₹3,450',
    priceUnit: '/ mo',
    cta: 'Inspect Formulations',
    targetView: 'longevity',
    image: '/assets/compounded-sachets.jpg',
    graphic: '/assets/graphic-molecular-formulation.svg',
    dark: false,
    summary:
      'Bespoke compounded daily AM/PM packs calibrated to Day 1 serum metrics. Pure bioactives with zero synthetic binders.',
    bullets: [
      'Pharmaceutical Nicotinamide Mononucleotide (99.8%)',
      'Ubiquinol CoQ10 & Trans-Resveratrol Bio-Complex',
      'Sensoril & KSM-66 Full-Spectrum Ashwagandha',
    ],
  },
  {
    id: 'restore',
    code: '03 / SANCTUARY',
    title: 'Restore.',
    badge: 'Boat Club Road · Private Suites',
    price: '₹8,500',
    priceUnit: 'Single Suite',
    cta: 'Reserve Visit',
    targetView: 'sanctuary',
    image: '/assets/travertine-suite.jpg',
    graphic: '/assets/graphic-acoustic-chamber.svg',
    dark: false,
    summary:
      'Single-occupancy acoustic travertine chambers combining cellular photobiomodulation, NAD+ micro-drips & physician debriefs.',
    bullets: [
      'Single-patient acoustic suites (<28 dB)',
      'Dual Red (660nm) & Near-Infrared (850nm) spectrum',
      'NAD+ IV micro-infusions & electrolyte restoration',
    ],
  },
];

export const PROTOCOL_DAYS = [
  {
    day: 'Day 01',
    tag: 'Diagnostic Telemetry',
    title: 'Doorstep Lab Draw',
    desc: 'Automated 4°C active cryo-transport phlebotomy capturing 35 fasting biomarkers dispatched straight to reference labs.',
    metaLeft: 'Window: 07:00 – 11:00 AM',
    metaRight: 'NABL Tier-1',
    accent: 'emerald',
  },
  {
    day: 'Day 02',
    tag: 'Sanctuary Restoration',
    title: 'Sanctuary IV Infusion',
    desc: '90-minute private travertine suite session at Boat Club Road featuring NAD+ replenishment, antioxidant drip & clinician debrief.',
    metaLeft: 'Private Travertine Suite',
    metaRight: 'Physician Supervised',
    accent: 'gold',
  },
  {
    day: 'Day 03',
    tag: 'Bespoke Dispensation',
    title: 'Custom 30-Day Delivery',
    desc: 'Individually sealed AM/PM daily sachets nitrogen-flushed and calibrated to Day 1 blood metrics inside a climate-verified box.',
    metaLeft: '30 Daily AM/PM Packs',
    metaRight: 'Zero Synthetic Fillers',
    accent: 'emerald',
  },
];

export const CLINICIANS = [
  {
    initials: 'AV',
    quote:
      '“The 3-Day Protocol eliminates the guesswork of preventative longevity by binding real-time serum telemetry directly to custom AM/PM botanicals within 72 hours.”',
    name: 'Dr. Arvind Vaidya, MD',
    role: 'Longevity & Clinical Telemetry · ex-AIIMS',
  },
  {
    initials: 'MN',
    quote:
      '“Sanctuary IV infusions administered in a controlled biophilic suite induce immediate mitochondrial unburdening prior to sustained oral therapeutic regimens.”',
    name: 'Dr. Meera Nambiar',
    role: 'Fellow, Cellular Immunology & Preventive Medicine',
  },
];

export const ARTIFACTS = [
  {
    id: 'kit',
    category: 'telemetry',
    badge: '01 / Cryo Telemetry',
    title: 'Precision Biomarker Telemetry Kit',
    subtitle: 'Active 4°C hermetic cold-chain transport preserving enzyme kinetics across 35 fasting targets.',
    image: '/assets/p1-artifact-vials.jpg',
    altImage: '/assets/p2-artifact-cryo.jpg',
    graphic: '/assets/graphic-telemetry-blueprint.svg',
    tags: ['ApoB', 'hs-CRP', 'HbA1c'],
    cta: 'Inspect Specifications',
    specs: [
      { label: 'Assay Breadth', value: '35 Fasting Biomarkers' },
      { label: 'Cold Chain Control', value: 'Active 4°C Monitored' },
      { label: 'Governance', value: 'NABL & ICMR Validated' },
      { label: 'Collection', value: 'Doorstep Phlebotomist' },
    ],
  },
  {
    id: 'sachets',
    category: 'formulations',
    badge: '02 / Nutrition',
    title: 'Compounded Daily AM/PM Sachets',
    subtitle: 'Biodegradable nitrogen-flushed multi-packs compounded to Day 1 blood metrics with zero magnesium stearate.',
    image: '/assets/p1-artifact-sachets.jpg',
    altImage: '/assets/p2-artifact-packs.jpg',
    graphic: '/assets/graphic-molecular-formulation.svg',
    tags: ['NMN 99.8%', 'CoQ10', 'Resveratrol'],
    cta: 'Inspect Compounds',
    specs: [
      { label: 'Primary Actives', value: 'NMN 99.8%, Ubiquinol CoQ10' },
      { label: 'Dispensation', value: 'AM / PM Synchronized' },
      { label: 'Certification', value: 'CDSCO GMP Certified' },
      { label: 'Excipients', value: 'Zero Synthetic Binders' },
    ],
  },
  {
    id: 'suite',
    category: 'sanctuary',
    badge: '03 / Sanctuary',
    title: 'Travertine Infusion Suites',
    subtitle: 'Single-guest travertine & fluted oak chambers with dual 660nm/850nm photobiomodulation and <28 dB acoustic shielding.',
    image: '/assets/p1-artifact-lounge.jpg',
    altImage: '/assets/p2-artifact-suite.jpg',
    graphic: '/assets/graphic-acoustic-chamber.svg',
    tags: ['<28 dB', '660nm Red', '850nm NIR'],
    cta: 'Inspect Sanctuary Suite',
    specs: [
      { label: 'Acoustic Isolation', value: '<28 dB Shielding' },
      { label: 'Photobiomodulation', value: 'Dual 660nm / 850nm' },
      { label: 'Suite Exclusivity', value: 'Single Patient Only' },
      { label: 'Infusion System', value: 'Micro-Drip Monitored IV' },
    ],
  },
];

export const SANCTUARY_HOTSPOTS = [
  {
    id: '01',
    title: 'Circadian Palm Atrium',
    desc: 'Sunlit biophilic courtyard synchronizing diurnal cortisol rhythms before clinical infusion.',
    x: '23%',
    y: '38%',
    tone: 'cream',
  },
  {
    id: '02',
    title: 'Zero-G Travertine Infusion Pod',
    desc: 'Heated travertine alcove equipped with NAD+ micro-drip telemetry and medical supervision.',
    x: '68%',
    y: '58%',
    tone: 'gold',
  },
  {
    id: '03',
    title: 'Dual Photobiomodulation & Acoustic Shield',
    desc: '660nm red & 850nm near-infrared panels inside <28 dB sound-attenuated fluted oak walls.',
    x: '52%',
    y: '34%',
    tone: 'emerald',
  },
];

export const FAQS = [
  {
    q: 'How does the doorstep biomarker collection maintain specimen integrity?',
    a: 'Our certified phlebotomists arrive equipped with automated 4°C active cryo-transport units. Specimens bypass intermediary staging depots and travel directly via climate-verified cold chain to our Tier-1 NABL reference partners, securing molecular fidelity across all 35 cellular markers.',
  },
  {
    q: 'Are the nutraceutical formulations personalized to my exact biomarkers?',
    a: 'Yes. We avoid generic multivitamin blends. Once Day 1 telemetry calculates metabolic and systemic oxidative coefficients, your 30-day AM/PM doses are bespoke compounded with pharmaceutical-grade botanical bio-actives (99.8% enzymatic NMN, Ubiquinol CoQ10, trans-resveratrol) and zero synthetic fillers.',
  },
  {
    q: 'Can I schedule a Sanctuary visit independently of the 3-Day Protocol?',
    a: 'Individual reservations for our travertine infusion suites, dual photobiomodulation therapy chambers, and clinician consultations are offered on Boat Club Road, strictly limited to four suites per circadian rotation.',
  },
  {
    q: 'What clinical credentials oversee the protocols?',
    a: 'Every diagnostic and infusion protocol is supervised by senior longevity physicians and cellular immunologists. All assay workflows conform to stringent ICMR clinical governance and CDSCO pharmaceutical safety thresholds.',
  },
];
