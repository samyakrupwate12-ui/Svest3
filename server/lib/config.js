import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

// Load .env.local so non-VITE_ vars (e.g. RAZORPAY_KEY_SECRET) are available
// server-side during Vite dev (Vite only exposes VITE_-prefixed vars).
const __dirname = dirname(fileURLToPath(import.meta.url));
function loadEnvFile(filename) {
  try {
    const content = readFileSync(resolve(__dirname, '../../' + filename), 'utf8');
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (val) {
        process.env[key] = val;
      }
    }
  } catch { /* file not found — skip */ }
}
loadEnvFile('.env.local');
loadEnvFile('.env');

// Server configuration and plan catalog
// Secrets are read ONLY on the server side and never exposed to the client.

export const PLANS = {
  'cat-30d': {
    id: 'cat-30d',
    name: 'CAT 30-Day Pass',
    category: 'cat',
    pricePaise: 19900,
    priceRupees: 199,
    durationDays: 30,
    targetScope: 'cat',
    features: [
      'Daily Sprint access for 30 days',
      'Unlimited CAT practice bank (VARC, DILR, QA)',
      'All 14 CAT Previous Year Question Papers (2020–2024)',
      'Detailed solutions & instant percentile analysis',
      'One-time payment. No automatic renewal.'
    ]
  },
  'cat-annual': {
    id: 'cat-annual',
    name: 'CAT Annual Pass',
    category: 'cat',
    pricePaise: 79900,
    priceRupees: 799,
    durationDays: 365,
    targetScope: 'cat',
    badge: 'Best Value',
    features: [
      'Full 365-day access to Daily Sprint',
      'Unlimited CAT practice bank (VARC, DILR, QA)',
      'All 14 CAT Previous Year Question Papers (2020–2024)',
      'Detailed solutions & instant percentile analysis',
      'One-time payment. No automatic renewal.'
    ]
  },
  'nism-series-xv-90d': {
    id: 'nism-series-xv-90d',
    name: 'NISM Series XV: Research Analyst',
    category: 'nism',
    certificationId: 'nism-series-xv',
    pricePaise: 14900,
    priceRupees: 149,
    durationDays: 90,
    targetScope: 'nism-series-xv',
    totalMocks: 5,
    freeMockId: 'nism-ra',
    mockIds: ['nism-ra', 'nism-ra-mock2', 'nism-ra-mock3', 'nism-ra-mock4', 'nism-ra-mock5'],
    features: [
      'Unlock all 5 Research Analyst Mock Tests',
      '1 Free Mock + 4 Premium Full-Length Mocks',
      'Real exam simulation with negative marking',
      'Detailed explanations for all questions',
      '90 days validity',
      'One-time payment. No automatic renewal.'
    ]
  },
  'nism-series-va-90d': {
    id: 'nism-series-va-90d',
    name: 'NISM Series V-A: Mutual Fund Distributor',
    category: 'nism',
    certificationId: 'nism-series-va',
    pricePaise: 14900,
    priceRupees: 149,
    durationDays: 90,
    targetScope: 'nism-series-va',
    totalMocks: 5,
    freeMockId: 'mf-mock-1',
    mockIds: ['mf-mock-1', 'mf-mock-2', 'mf-mock-3', 'mf-mock-4', 'mf-mock-5'],
    features: [
      'Unlock all 5 Mutual Fund Distributor Mock Tests',
      '1 Free Mock + 4 Premium Full-Length Mocks',
      'Real exam simulation with official passing score',
      'Detailed explanations for all questions',
      '90 days validity',
      'One-time payment. No automatic renewal.'
    ]
  },
  'nism-series-xa-90d': {
    id: 'nism-series-xa-90d',
    name: 'NISM Series X-A: Investment Adviser',
    category: 'nism',
    certificationId: 'nism-series-xa',
    pricePaise: 14900,
    priceRupees: 149,
    durationDays: 90,
    targetScope: 'nism-series-xa',
    totalMocks: 5,
    freeMockId: 'nism-ia',
    mockIds: ['nism-ia', 'nism-ia-mock2', 'nism-ia-mock3', 'nism-ia-mock4', 'nism-ia-mock5'],
    features: [
      'Unlock all 5 Investment Adviser Mock Tests',
      '1 Free Mock + 4 Premium Full-Length Mocks',
      'Real exam simulation & topic-wise analytics',
      'Detailed explanations for all questions',
      '90 days validity',
      'One-time payment. No automatic renewal.'
    ]
  },
  'nism-all-bundle-180d': {
    id: 'nism-all-bundle-180d',
    name: 'NISM All-Certification Bundle',
    category: 'nism',
    pricePaise: 34900,
    priceRupees: 349,
    durationDays: 180,
    targetScope: 'nism-all-bundle',
    badge: 'All Access',
    totalMocks: 15,
    features: [
      'Unlock all 3 NISM Certifications (XV, V-A, X-A)',
      'All 15 Mock Tests across all 3 certifications',
      'Real exam simulation with negative marking & timers',
      'Detailed answers and score breakdowns',
      '180 days validity',
      'One-time payment. No automatic renewal.'
    ]
  }
};

// Designated free mock IDs
export const FREE_ACCESS_CONFIG = {
  // CAT: 2 explicitly designated free PYQs
  catFreePyqIds: ['cat-2024-slot-1', 'cat-2024-slot-2'],
  // CAT Daily Sprint: 120-hour trial duration in milliseconds
  catSprintTrialDurationMs: 120 * 60 * 60 * 1000, // 432,000,000 ms
  // CAT Practice: 10 distinct questions per section
  catPracticeFreeAllowancePerSection: 10,
  // NISM: 1 designated free mock per certification
  nismFreeMockIds: {
    'nism-series-xv': 'nism-ra',
    'nism-series-va': 'mf-mock-1',
    'nism-series-xa': 'nism-ia'
  }
};

// Map each NISM mock ID to its parent certification
export const NISM_MOCK_TO_CERTIFICATION = {
  'nism-ra': 'nism-series-xv',
  'nism-ra-mock2': 'nism-series-xv',
  'nism-ra-mock3': 'nism-series-xv',
  'nism-ra-mock4': 'nism-series-xv',
  'nism-ra-mock5': 'nism-series-xv',

  'mf-mock-1': 'nism-series-va',
  'mf-mock-2': 'nism-series-va',
  'mf-mock-3': 'nism-series-va',
  'mf-mock-4': 'nism-series-va',
  'mf-mock-5': 'nism-series-va',

  'nism-ia': 'nism-series-xa',
  'nism-ia-mock2': 'nism-series-xa',
  'nism-ia-mock3': 'nism-series-xa',
  'nism-ia-mock4': 'nism-series-xa',
  'nism-ia-mock5': 'nism-series-xa',
};

export function getServerEnv() {
  return {
    razorpayKeyId: process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_svest_demo',
    razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || 'secret_test_svest_demo',
    razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || 'whsec_svest_demo',
    supabaseUrl: process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '',
    supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '',
    isTestMode: !process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID.startsWith('rzp_test')
  };
}
