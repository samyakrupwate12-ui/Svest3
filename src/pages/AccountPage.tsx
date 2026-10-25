import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { fetchAccountDetails, startRazorpayCheckout, type UserAccessResponse, type AccountDetails } from '../services/billingService';
import PricingModal from '../components/billing/PricingModal';
import {
  CreditCard,
  Calendar,
  Shield,
  Clock,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Lock,
  ChevronRight,
  Sparkles,
  BookOpen
} from 'lucide-react';

interface BillingRecord {
  paymentId: string;
  orderId: string;
  planName: string;
  amountPaise: number;
  amountRupees: number;
  currency: string;
  status: string;
  method?: string;
  capturedAt: string;
}

interface GrantRecord {
  id: string;
  scope: string;
  startsAt: string;
  expiresAt: string;
  isRevoked: boolean;
  isActive: boolean;
}

export default function AccountPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [access, setAccess] = useState<UserAccessResponse | null>(null);
  const [grants, setGrants] = useState<GrantRecord[]>([]);
  const [billingHistory, setBillingHistory] = useState<BillingRecord[]>([]);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [selectedPlanForRenew, setSelectedPlanForRenew] = useState<'cat' | 'nism'>('cat');

  const loadData = async () => {
    setLoading(true);
    const data: AccountDetails | null = await fetchAccountDetails();
    if (data?.ok) {
      setAccess(data.access ?? null);
      setGrants((data as AccountDetails & { grants?: GrantRecord[] }).grants || []);
      setBillingHistory((data as AccountDetails & { billingHistory?: BillingRecord[] }).billingHistory || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const formatDate = (isoString?: string | null) => {
    if (!isoString) return '—';
    try {
      return new Date(isoString).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors">
      <title>My Account & Billing | SVEST</title>
      <Navbar title="My Account" backTo="/select" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Account & Subscriptions
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Signed in as <span className="font-semibold text-slate-700 dark:text-slate-300">{user?.email}</span>
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedPlanForRenew('cat');
              setIsPricingModalOpen(true);
            }}
            className="self-start sm:self-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-sm transition-all"
          >
            <Sparkles size={15} /> View All Plans
          </button>
        </div>

        {/* 1. Active Access & Entitlements */}
        <div className="mb-10">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Shield size={18} className="text-blue-600 dark:text-blue-400" />
            Active Products & Expiry Dates
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* CAT Access Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">CAT Track</span>
                  {access?.catPaid ? (
                    <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle size={12} /> Active
                    </span>
                  ) : access?.sprintTrial?.active ? (
                    <span className="text-[11px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Clock size={12} /> Trial Active
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                      Free Tier
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white">CAT Preparation</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Daily Sprint, Full Practice Bank & CAT PYQs
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                  <div className="flex justify-between text-slate-500 dark:text-slate-400">
                    <span>Paid Expiry:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {formatDate(access?.catExpiry)}
                    </span>
                  </div>
                  {access?.sprintTrial?.started && (
                    <div className="flex justify-between text-slate-500 dark:text-slate-400">
                      <span>Sprint Trial:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {access.sprintTrial.active
                          ? `${Math.ceil(access.sprintTrial.remainingSeconds / 3600)}h remaining`
                          : 'Expired'}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <button
                  onClick={() => {
                    setSelectedPlanForRenew('cat');
                    setIsPricingModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw size={13} /> {access?.catPaid ? 'Renew CAT Plan' : 'Upgrade to CAT Plan'}
                </button>
              </div>
            </div>

            {/* NISM Bundle Status Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">NISM All-Bundle</span>
                  {access?.nismBundleActive ? (
                    <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle size={12} /> Active
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                      Not Active
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white">All-Certification Bundle</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  All 15 mock tests across Series XV, V-A, and X-A
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                  <div className="flex justify-between text-slate-500 dark:text-slate-400">
                    <span>Bundle Expiry:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {formatDate(access?.nismBundleExpiry)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-500 dark:text-slate-400">
                    <span>Includes:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">3 Certifications</span>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <button
                  onClick={() => {
                    setSelectedPlanForRenew('nism');
                    setIsPricingModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw size={13} /> {access?.nismBundleActive ? 'Renew Bundle (₹349)' : 'Get Bundle (₹349)'}
                </button>
              </div>
            </div>

            {/* Individual NISM Certifications Status Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Single Certs</span>
                  <span className="text-[11px] text-slate-500 font-semibold">90 Days each</span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white">Individual NISM Certifications</h3>
                <div className="mt-3 space-y-2 text-xs">
                  {[
                    { key: 'nism-series-xv', name: 'Series XV (RA)' },
                    { key: 'nism-series-va', name: 'Series V-A (MF)' },
                    { key: 'nism-series-xa', name: 'Series X-A (IA)' }
                  ].map((c) => {
                    const cert = access?.nismGrants[c.key];
                    const active = access?.nismBundleActive || cert?.active;
                    return (
                      <div key={c.key} className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800/60 last:border-none">
                        <span className="font-medium text-slate-700 dark:text-slate-300">{c.name}</span>
                        {active ? (
                          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                            Active {cert?.viaBundle ? '(Bundle)' : `(until ${new Date(cert?.expiresAt || '').toLocaleDateString('en-IN')})`}
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400">Free Mock Only</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                <button
                  onClick={() => {
                    setSelectedPlanForRenew('nism');
                    setIsPricingModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw size={13} /> Manage Certifications
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Payment & Transaction History */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <CreditCard size={18} className="text-blue-600 dark:text-blue-400" />
            Payment History & Invoices
          </h2>

          {loading ? (
            <div className="p-8 text-center text-slate-400 text-sm">Loading billing records...</div>
          ) : billingHistory.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center shadow-sm">
              <Calendar size={32} className="mx-auto text-slate-300 dark:text-slate-600 mb-2" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No payment records found</p>
              <p className="text-xs text-slate-400 mt-1">Purchased plans and invoice receipts will appear here.</p>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Plan</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Payment ID</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {billingHistory.map((item) => (
                      <tr key={item.paymentId} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                          {formatDate(item.capturedAt)}
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                          {item.planName}
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                          ₹{item.amountRupees}
                        </td>
                        <td className="py-3 px-4 font-mono text-[11px] text-slate-500">
                          {item.paymentId}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                            <CheckCircle size={10} /> Captured
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        category={selectedPlanForRenew}
        onSuccess={loadData}
        userAccess={access}
      />
    </div>
  );
}
