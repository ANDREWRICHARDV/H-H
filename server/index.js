import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const INTAKE_FILE = path.join(DATA_DIR, 'reservations.json');

const app = express();
const PORT = Number(process.env.PORT) || 8765;

app.use(express.json({ limit: '1mb' }));

async function readReservations() {
  try {
    const raw = await fs.readFile(INTAKE_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function saveReservation(entry) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existing = await readReservations();
  const updated = [entry, ...existing].slice(0, 200);
  await fs.writeFile(INTAKE_FILE, JSON.stringify(updated, null, 2), 'utf-8');
  return entry;
}

const BIOMARKER_PANELS = [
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

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Healthy & Happy Life Sciences Clinical API',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/biomarkers', (_req, res) => {
  res.json({
    cohortCapacity: 12,
    totalTargets: 35,
    coldChainTempC: 4.0,
    panels: BIOMARKER_PANELS,
  });
});

app.get('/api/intake', async (_req, res) => {
  const reservations = await readReservations();
  res.json({ count: reservations.length, reservations });
});

app.post('/api/intake', async (req, res) => {
  const { focus, phleboSlot, sanctuarySlot, fullName, phone, email, notes } = req.body || {};

  if (!fullName || !phone) {
    return res.status(400).json({ error: 'Full name and contact phone are required.' });
  }

  const refCode = `HH-BCR-${Math.floor(1000 + Math.random() * 9000)}`;
  const entry = {
    id: refCode,
    focus: focus || 'Cellular Longevity & Epigenetics',
    phleboSlot: phleboSlot || '07:00 AM – 09:00 AM',
    sanctuarySlot: sanctuarySlot || 'Morning Suite (10:00 AM – 12:00 PM)',
    fullName: String(fullName).trim(),
    phone: String(phone).trim(),
    email: email ? String(email).trim() : '',
    notes: notes ? String(notes).trim() : '',
    createdAt: new Date().toISOString(),
  };

  await saveReservation(entry);
  return res.status(201).json({ ok: true, reservation: entry });
});

// Serve static production bundle when built, fallback to public assets
app.use('/assets', express.static(path.join(PUBLIC_DIR, 'assets')));
app.use(express.static(DIST_DIR));

app.get('*', async (_req, res) => {
  const indexHtml = path.join(DIST_DIR, 'index.html');
  try {
    await fs.access(indexHtml);
    return res.sendFile(indexHtml);
  } catch {
    return res.status(503).send('Production bundle not built yet. Run "npm run build" first.');
  }
});

app.listen(PORT, () => {
  console.log(`Healthy & Happy Life Sciences server running at http://localhost:${PORT}`);
});
