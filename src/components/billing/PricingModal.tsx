import { useState } from 'react';
import { X, Check, ShieldCheck, Zap, Sparkles, Loader2 } from 'lucide-react';
import { startRazorpayCheckout, type UserAccessResponse } from '../../services/billingService';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: 'cat' | 'nism';
  selectedCertification?: string;
  onSuccess?: () => void;
  userAccess?: UserAccessResponse | null;
}

export default function PricingModal({
  isOpen,
  onClose,
  category = 'cat',
  selectedCertification,
  onSuccess,
  userAccess
}: PricingModalProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'cat' | 'nism'>(category);
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCheckout = (planId: string) => {
    if (!user) {
      navigate('/login');
      return;
    }

    setErrorMessage(null);
    setSuccessMessage(null);
    setCheckoutLoading(planId);

    startRazorpayCheckout(planId, {
      onStart: () => setCheckoutLoading(planId),
      onSuccess: () => {
        setCheckoutLoading(null);
        setSuccessMessage('Payment successful! Your access is now active.');
        setTimeout(() => {
          onSuccess?.();
          onClose();
        }, 1500);
      },
      onError: (err) => {
        setCheckoutLoading(null);
        setErrorMessage(err);
      },
      onCancel: () => {
        setCheckoutLoading(null);
      }
    });
  };

  const isCatActive = userAccess?.catPaid;
  const isBundleActive = userAccess?.nismBundleActive;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white bg-slate-100 dark:bg-slate-800 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center max-w-xl mx-auto mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 mb-3">
            <Sparkles size={14} /> Official SVEST Preparation Plans
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Choose Your Access Plan
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            One-time payment. No automatic renewal. No hidden fees.
          </p>

          {/* Category Tabs */}
          <div className="flex justify-center gap-2 mt-5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl max-w-xs mx-auto">
            <button
              onClick={() => setActiveTab('cat')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'cat'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              CAT Plans
            </button>
            <button
              onClick={() => setActiveTab('nism')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'nism'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              NISM Plans
            </button>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-6 p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-xl text-rose-700 dark:text-rose-300 text-xs text-center font-medium">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-700 dark:text-emerald-300 text-xs text-center font-medium">
            {successMessage}
          </div>
        )}

        {activeTab === 'cat' ? (
          /* CAT PLANS */
          <div className="grid md:grid-cols-2 gap-6">
            {/* 30-Day Plan */}
            <div className="border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">CAT 30-Day Pass</h3>
                  <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold px-2.5 py-1 rounded-full">
                    30 Days
                  </span>
                </div>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-3xl font-extrabold text-slate-900 dark:text-white">₹199</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">/ one-time</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mb-4">
                  One-time payment. No automatic renewal.
                </p>
                <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>Daily Sprint questions with instant ranking</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>Full practice bank (VARC, DILR, QA) with zero limits</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>All 14 CAT PYQs (2020–2024 Slots) with solutions</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>Percentile predictor and sectional analytics</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleCheckout('cat-30d')}
                disabled={Boolean(checkoutLoading)}
                className="mt-6 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
              >
                {checkoutLoading === 'cat-30d' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Processing...
                  </>
                ) : isCatActive ? (
                  'Renew for ₹199'
                ) : (
                  'Buy 30-Day Pass'
                )}
              </button>
            </div>

            {/* Annual Plan */}
            <div className="border-2 border-blue-500 dark:border-blue-600 bg-blue-50/40 dark:bg-blue-950/20 rounded-2xl p-6 flex flex-col justify-between relative shadow-lg">
              <div className="absolute -top-3 right-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                Best Value
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">CAT Annual Pass</h3>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-semibold px-2.5 py-1 rounded-full">
                    365 Days
                  </span>
                </div>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-3xl font-extrabold text-slate-900 dark:text-white">₹799</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">/ 365 days</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mb-4">
                  One-time payment. No automatic renewal.
                </p>
                <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>Complete 1-year unlimited CAT preparation</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>Daily Sprint every day until exam day</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>Full practice question bank with explanations</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <span>All official CAT previous year papers</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleCheckout('cat-annual')}
                disabled={Boolean(checkoutLoading)}
                className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md disabled:opacity-50"
              >
                {checkoutLoading === 'cat-annual' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Processing...
                  </>
                ) : isCatActive ? (
                  'Extend by 365 Days (₹799)'
                ) : (
                  'Buy Annual Pass'
                )}
              </button>
            </div>
          </div>
        ) : (
          /* NISM PLANS */
          <div className="space-y-6">
            {/* All-NISM Bundle Card */}
            <div className="border-2 border-indigo-500 dark:border-indigo-600 bg-gradient-to-br from-indigo-50/60 to-purple-50/40 dark:from-indigo-950/30 dark:to-purple-950/20 rounded-2xl p-6 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-indigo-600 text-white mb-2">
                    <Zap size={12} /> All-Certification Bundle
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    NISM All-Certification Bundle
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    Unlocks all 15 mock tests across all 3 certifications (Research Analyst, Mutual Fund, Investment Adviser).
                  </p>
                  <p className="text-[11px] text-indigo-700 dark:text-indigo-400 font-semibold mt-1">
                    One-time payment. No automatic renewal. 180 days validity.
                  </p>
                </div>
                <div className="text-right flex sm:flex-col items-center sm:items-end justify-between sm:justify-center">
                  <div>
                    <span className="text-3xl font-extrabold text-slate-900 dark:text-white">₹349</span>
                    <span className="text-xs text-slate-500 block">180 days</span>
                  </div>
                  <button
                    onClick={() => handleCheckout('nism-all-bundle-180d')}
                    disabled={Boolean(checkoutLoading)}
                    className="mt-3 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50"
                  >
                    {checkoutLoading === 'nism-all-bundle-180d' ? (
                      <>
                        <Loader2 size={14} className="animate-spin" /> Processing...
                      </>
                    ) : isBundleActive ? (
                      'Renew Bundle (₹349)'
                    ) : (
                      'Buy All-NISM Bundle'
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Single Certification Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  id: 'nism-series-xv-90d',
                  scope: 'nism-series-xv',
                  name: 'Series XV: Research Analyst',
                  freeMock: 'Mock 1 is Free',
                  desc: 'All 5 full-length Research Analyst mocks (1 Free + 4 Premium) with negative marking.',
                },
                {
                  id: 'nism-series-va-90d',
                  scope: 'nism-series-va',
                  name: 'Series V-A: Mutual Fund',
                  freeMock: 'Mock 1 is Free',
                  desc: 'All 5 full-length Mutual Fund mocks (1 Free + 4 Premium) covering SEBI operations & NAV.',
                },
                {
                  id: 'nism-series-xa-90d',
                  scope: 'nism-series-xa',
                  name: 'Series X-A: Investment Adviser',
                  freeMock: 'Mock 1 is Free',
                  desc: 'All 5 full-length Investment Adviser mocks (1 Free + 4 Premium) with topic analysis.',
                }
              ].map((cert) => {
                const isActive = isBundleActive || userAccess?.nismGrants[cert.scope]?.active;

                return (
                  <div
                    key={cert.id}
                    className="border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-5 flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                          {cert.freeMock}
                        </span>
                        <span className="text-[11px] text-slate-500 font-semibold">90 Days</span>
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-2 mb-1">
                        {cert.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
                        {cert.desc}
                      </p>
                      <div className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
                        ₹149
                      </div>
                      <p className="text-[10px] text-slate-400">5 mocks total • One-time</p>
                    </div>

                    <button
                      onClick={() => handleCheckout(cert.id)}
                      disabled={Boolean(checkoutLoading)}
                      className="mt-4 w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      {checkoutLoading === cert.id ? (
                        <>
                          <Loader2 size={14} className="animate-spin" /> Processing...
                        </>
                      ) : isActive ? (
                        'Renew for ₹149'
                      ) : (
                        'Unlock (₹149)'
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-500" />
            <span>256-bit Secure Razorpay Checkout</span>
          </div>
          <div>All purchases are strictly one-time payments with manual renewal.</div>
        </div>
      </div>
    </div>
  );
}
